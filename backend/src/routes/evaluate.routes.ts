import { Router } from 'express';
import Groq from 'groq-sdk';
import { createClient } from '@supabase/supabase-js';
import dotenv from 'dotenv';

dotenv.config();

const router = Router();

const supabaseUrl = process.env.SUPABASE_URL!;
const supabaseKey = process.env.SUPABASE_SERVICE_ROLE_KEY!;
const supabaseAdmin = createClient(supabaseUrl, supabaseKey);

const groq = new Groq({ apiKey: process.env.GROQ_API_KEY });

router.post('/:id/evaluate', async (req, res) => {
  try {
    const interviewId = req.params.id;

    // 1. Authenticate user from header
    const authHeader = req.headers.authorization;
    if (!authHeader) {
      return res.status(401).json({ error: 'Missing authorization header' });
    }
    const token = authHeader.replace('Bearer ', '');
    const { data: { user }, error: authError } = await supabaseAdmin.auth.getUser(token);
    
    if (authError || !user) {
      return res.status(401).json({ error: 'Unauthorized' });
    }

    // 2. Fetch the interview and all questions/answers
    const { data: interview, error: intError } = await supabaseAdmin
      .from('interviews')
      .select('*')
      .eq('id', interviewId)
      .single();

    if (intError) throw new Error('Interview not found');

    const { data: questions, error: qError } = await supabaseAdmin
      .from('questions')
      .select('*, answers(*)')
      .eq('interview_id', interviewId)
      .order('order_index');

    if (qError) throw new Error('Could not fetch questions and answers');

    // 3. Format the data for the AI
    let evaluationPrompt = `You are an expert technical interviewer evaluating a candidate for a ${interview.experience_level} ${interview.role} position.\n\n`;
    
    evaluationPrompt += `Here are the candidate's answers:\n`;
    
    questions.forEach((q, index) => {
      const answer = q.answers && q.answers.length > 0 ? q.answers[0].transcript : "No answer provided.";
      evaluationPrompt += `\nQuestion ${index + 1}: ${q.question_text}\n`;
      evaluationPrompt += `Candidate's Answer: "${answer}"\n`;
    });

    evaluationPrompt += `\nBased on these answers, provide a comprehensive evaluation. 
You must respond ONLY with a raw JSON object containing the following keys (no markdown formatting, no backticks, just the JSON):
{
  "overall_score": <a number from 1 to 100>,
  "strengths": ["string", "string"],
  "weaknesses": ["string", "string"],
  "recommendations": ["string", "string"],
  "question_feedback": [
    {
      "feedback": "Specific feedback for question 1",
      "improved_answer": "How the candidate could have answered question 1 better"
    },
    ... (one object for each question, in order)
  ]
}`;

    // 4. Call Groq for Evaluation
    const response = await groq.chat.completions.create({
      messages: [{ role: 'user', content: evaluationPrompt }],
      model: 'llama-3.1-8b-instant',
    });

    const text = response.choices[0]?.message?.content || "{}";
    const cleanText = text.replace(/```json/g, '').replace(/```/g, '').trim();
    const evaluation = JSON.parse(cleanText);

    // 5. Update the Database
    
    // Update Interview with overall stats
    await supabaseAdmin
      .from('interviews')
      .update({
        overall_score: evaluation.overall_score,
        strengths: evaluation.strengths,
        weaknesses: evaluation.weaknesses,
        recommendations: evaluation.recommendations,
        status: 'completed'
      })
      .eq('id', interviewId);

    // Update each answer with individual feedback
    for (let i = 0; i < questions.length; i++) {
      const q = questions[i];
      if (q.answers && q.answers.length > 0) {
        const answerId = q.answers[0].id;
        const feedbackObj = evaluation.question_feedback[i];
        
        if (feedbackObj) {
          await supabaseAdmin
            .from('answers')
            .update({
              feedback: feedbackObj.feedback,
              improved_answer: feedbackObj.improved_answer
            })
            .eq('id', answerId);
        }
      }
    }

    return res.json({ message: 'Evaluation complete', evaluation });

  } catch (error: any) {
    console.error("Evaluation error:", error);
    return res.status(500).json({ error: error.message || 'Internal server error' });
  }
});

export default router;
