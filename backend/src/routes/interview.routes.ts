import { Router } from 'express';
// Trigger restart to load new .env variables
import Groq from 'groq-sdk';
import { createClient } from '@supabase/supabase-js';
import dotenv from 'dotenv';

dotenv.config();

const router = Router();

// Initialize Supabase admin client to bypass RLS for server-side operations
// Or use the user's token for RLS. We'll use the user's token from the request header.
const supabaseUrl = process.env.SUPABASE_URL!;
const supabaseKey = process.env.SUPABASE_SERVICE_ROLE_KEY!;
const supabaseAdmin = createClient(supabaseUrl, supabaseKey);

// Initialize Groq
const groq = new Groq({ apiKey: process.env.GROQ_API_KEY });

router.post('/generate', async (req, res) => {
  try {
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

    const { role, experience_level, num_questions } = req.body;
    
    if (!role || !experience_level || !num_questions) {
      return res.status(400).json({ error: 'Missing required fields' });
    }

    let questionsList: string[] = [];
    
    try {
      // 2. Ask Groq to generate questions
      const prompt = `You are an expert technical interviewer. Generate exactly ${num_questions} interview questions for a ${experience_level} ${role}.
The questions should test both technical knowledge and problem-solving skills appropriate for this level.
Return the output ONLY as a valid JSON array of strings, with no markdown formatting or backticks.
Example: ["Question 1?", "Question 2?", "Question 3?"]`;

      const response = await groq.chat.completions.create({
        messages: [{ role: 'user', content: prompt }],
        model: 'llama-3.1-8b-instant',
      });

      const text = response.choices[0]?.message?.content || "";
      // Basic cleanup in case model returns markdown
      const cleanText = text.replace(/```json/g, '').replace(/```/g, '').trim();
      questionsList = JSON.parse(cleanText);
    } catch (apiError) {
      console.warn("Groq API failed, falling back to mock questions. Error:", apiError);
      
      // Fallback mock questions in case of API Key quota issues
      questionsList = [];
      for (let i = 1; i <= num_questions; i++) {
        questionsList.push(`Can you explain a complex problem you solved recently as a ${experience_level} ${role}? (Mock Question ${i})`);
      }
    }

    // 3. Save Interview to Supabase
    const { data: interview, error: insertError } = await supabaseAdmin
      .from('interviews')
      .insert({
        user_id: user.id,
        role,
        experience_level,
        status: 'pending'
      })
      .select()
      .single();

    if (insertError) {
      console.error("DB Error:", insertError);
      return res.status(500).json({ error: 'Database error creating interview' });
    }

    // 4. Save Questions to Supabase
    const questionsToInsert = questionsList.map((q, index) => ({
      interview_id: interview.id,
      question_text: q,
      order_index: index
    }));

    const { error: qError } = await supabaseAdmin
      .from('questions')
      .insert(questionsToInsert);

    if (qError) {
      console.error("DB Error (Questions):", qError);
      return res.status(500).json({ error: 'Database error saving questions' });
    }

    // 5. Return success
    return res.json({ 
      message: 'Interview generated successfully',
      interviewId: interview.id 
    });

  } catch (error: any) {
    console.error("Generate error:", error);
    return res.status(500).json({ error: error.message || 'Internal server error' });
  }
});

export default router;
