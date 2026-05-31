import React, { useEffect, useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { supabase } from '../lib/supabase';
import { Loader2, ArrowLeft, CheckCircle2, AlertCircle, Lightbulb, ChevronDown, ChevronUp } from 'lucide-react';
import confetti from 'canvas-confetti';

export const Results: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);
  const [interview, setInterview] = useState<any>(null);
  const [questions, setQuestions] = useState<any[]>([]);
  const [expandedQ, setExpandedQ] = useState<string | null>(null);
  const [animatedScore, setAnimatedScore] = useState(0);

  useEffect(() => {
    const fetchResults = async () => {
      try {
        const { data: interviewData, error: intError } = await supabase
          .from('interviews')
          .select('*')
          .eq('id', id)
          .single();

        if (intError) throw intError;
        setInterview(interviewData);

        const { data: questionsData, error: qError } = await supabase
          .from('questions')
          .select('*, answers(*)')
          .eq('interview_id', id)
          .order('order_index');

        if (qError) throw qError;
        setQuestions(questionsData || []);
        
        // Trigger confetti for high score!
        if (interviewData.overall_score >= 80) {
          setTimeout(() => {
            confetti({
              particleCount: 150,
              spread: 70,
              origin: { y: 0.6 },
              colors: ['#2563eb', '#8b5cf6', '#ec4899']
            });
          }, 500);
        }
      } catch (err) {
        console.error("Failed to load results:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchResults();
  }, [id]);

  // Animate score from 0
  useEffect(() => {
    if (interview?.overall_score && !loading) {
      let current = 0;
      const target = interview.overall_score;
      const step = Math.max(1, Math.floor(target / 40));
      const interval = setInterval(() => {
        current += step;
        if (current >= target) {
          setAnimatedScore(target);
          clearInterval(interval);
        } else {
          setAnimatedScore(current);
        }
      }, 20);
      return () => clearInterval(interval);
    }
  }, [interview, loading]);

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-cream to-olive/30 dark:from-brown-dark dark:to-black flex items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </div>
    );
  }

  if (!interview) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-cream to-olive/30 dark:from-brown-dark dark:to-black flex flex-col items-center justify-center">
        <h2 className="text-2xl font-bold dark:text-white mb-4">Interview not found</h2>
        <Link to="/dashboard" className="text-primary hover:underline">Return to Dashboard</Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-cream to-olive/30 dark:from-brown-dark dark:to-black relative overflow-hidden text-gray-900 dark:text-gray-100">
      {/* Decorative background elements */}
      <div className="absolute top-0 right-0 w-1/3 h-1/3 bg-brown-med/20 rounded-full blur-[100px] -z-10 animate-float" />
      <div className="absolute bottom-0 left-0 w-1/2 h-1/2 bg-olive/20 rounded-full blur-[120px] -z-10 animate-float-delayed" />
      
      <nav className="glass border-b border-white/20 dark:border-gray-700/50 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center h-16">
            <Link to="/dashboard" className="flex items-center gap-2 text-gray-600 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white transition-colors">
              <ArrowLeft className="h-5 w-5" />
              <span className="font-medium">Back to Dashboard</span>
            </Link>
          </div>
        </div>
      </nav>

      <main className="max-w-5xl mx-auto p-6 space-y-8">
        
        {/* Top Overview Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 animate-slide-up">
          <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-xl shadow-blue-500/5 border border-gray-100 dark:border-gray-700 flex flex-col items-center justify-center text-center transform transition-transform hover:scale-105">
            <h3 className="text-gray-500 dark:text-gray-400 text-sm font-bold uppercase tracking-widest mb-4">Overall Score</h3>
            <div className="relative">
              <svg className="w-36 h-36 transform -rotate-90">
                <circle cx="72" cy="72" r="64" className="text-gray-100 dark:text-gray-700 stroke-current" strokeWidth="14" fill="none" />
                <circle cx="72" cy="72" r="64" className="text-primary stroke-current" strokeWidth="14" fill="none" strokeDasharray="402" strokeDashoffset={402 - (402 * animatedScore) / 100} style={{ transition: 'stroke-dashoffset 0.1s linear' }} />
              </svg>
              <div className="absolute inset-0 flex items-center justify-center flex-col">
                <span className="text-5xl font-black text-gray-900 dark:text-white">{animatedScore}</span>
                <span className="text-xs font-bold text-gray-400 mt-1 uppercase tracking-wider">/ 100</span>
              </div>
            </div>
            <p className="mt-6 font-bold text-gray-700 dark:text-gray-200 bg-gray-100 dark:bg-gray-700/50 px-4 py-1.5 rounded-full">{interview.role} ({interview.experience_level})</p>
          </div>

          <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-lg border border-gray-100 dark:border-gray-700 md:col-span-2">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 h-full">
              <div className="flex flex-col">
                <h3 className="flex items-center gap-2 text-green-600 dark:text-green-400 font-semibold mb-4">
                  <CheckCircle2 className="h-5 w-5" /> Key Strengths
                </h3>
                <ul className="space-y-3 flex-1">
                  {(Array.isArray(interview.strengths) ? interview.strengths : []).map((s: string, i: number) => (
                    <li key={i} className="flex items-start gap-2 text-gray-700 dark:text-gray-300 text-sm">
                      <span className="mt-1 h-1.5 w-1.5 rounded-full bg-green-500 flex-shrink-0" />
                      {s}
                    </li>
                  ))}
                  {(!Array.isArray(interview.strengths) || interview.strengths.length === 0) && (
                    <p className="text-gray-400 italic text-sm">No specific strengths identified.</p>
                  )}
                </ul>
              </div>

              <div className="flex flex-col">
                <h3 className="flex items-center gap-2 text-red-500 dark:text-red-400 font-semibold mb-4">
                  <AlertCircle className="h-5 w-5" /> Areas to Improve
                </h3>
                <ul className="space-y-3 flex-1">
                  {(Array.isArray(interview.weaknesses) ? interview.weaknesses : []).map((w: string, i: number) => (
                    <li key={i} className="flex items-start gap-2 text-gray-700 dark:text-gray-300 text-sm">
                      <span className="mt-1 h-1.5 w-1.5 rounded-full bg-red-500 flex-shrink-0" />
                      {w}
                    </li>
                  ))}
                  {(!Array.isArray(interview.weaknesses) || interview.weaknesses.length === 0) && (
                    <p className="text-gray-400 italic text-sm">No specific weaknesses identified.</p>
                  )}
                </ul>
              </div>
            </div>
          </div>
        </div>

        {/* General Recommendations */}
        {Array.isArray(interview.recommendations) && interview.recommendations.length > 0 && (
          <div className="glass rounded-2xl p-6 border border-olive/30">
            <h3 className="flex items-center gap-2 text-olive dark:text-cream font-semibold mb-4">
              <Lightbulb className="h-5 w-5" /> General Recommendations
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {interview.recommendations.map((rec: string, i: number) => (
                <div key={i} className="bg-white/60 dark:bg-white/5 rounded-xl p-4 text-sm text-gray-800 dark:text-gray-200 shadow-sm border border-white/40 dark:border-white/10">
                  {rec}
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Detailed Question Feedback */}
        <div>
          <h2 className="text-xl font-bold dark:text-white mb-6">Detailed Answer Feedback</h2>
          <div className="space-y-4">
            {questions.map((q, index) => {
              const answer = q.answers && q.answers.length > 0 ? q.answers[0] : null;
              const isExpanded = expandedQ === q.id;

              return (
                <div key={q.id} className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-100 dark:border-gray-700 overflow-hidden transition-all duration-200">
                  <button 
                    onClick={() => setExpandedQ(isExpanded ? null : q.id)}
                    className="w-full px-6 py-5 flex items-start justify-between text-left hover:bg-gray-50 dark:hover:bg-gray-700/50 transition-colors"
                  >
                    <div className="pr-6">
                      <span className="text-xs font-bold text-gray-400 dark:text-gray-500 uppercase tracking-wider mb-1 block">Question {index + 1}</span>
                      <h3 className="text-gray-900 dark:text-white font-medium">{q.question_text}</h3>
                    </div>
                    {isExpanded ? <ChevronUp className="h-5 w-5 text-gray-400 flex-shrink-0 mt-1" /> : <ChevronDown className="h-5 w-5 text-gray-400 flex-shrink-0 mt-1" />}
                  </button>

                  {isExpanded && (
                    <div className="px-6 pb-6 pt-2 border-t border-gray-100 dark:border-gray-700">
                      
                      <div className="mb-6">
                        <h4 className="text-sm font-semibold text-gray-500 dark:text-gray-400 mb-2 uppercase tracking-wide">Your Answer</h4>
                        <div className="bg-gray-50 dark:bg-gray-900 rounded-lg p-4 text-gray-800 dark:text-gray-300 whitespace-pre-wrap font-serif text-[15px] leading-relaxed border border-gray-100 dark:border-gray-800">
                          {answer?.transcript || <span className="italic text-gray-400">No answer provided.</span>}
                        </div>
                      </div>

                      {answer?.feedback && (
                        <div className="mb-6">
                          <h4 className="text-sm font-semibold text-gray-500 dark:text-gray-400 mb-2 uppercase tracking-wide">AI Feedback</h4>
                          <div className="text-gray-800 dark:text-gray-300 leading-relaxed text-sm">
                            {answer.feedback}
                          </div>
                        </div>
                      )}

                      {answer?.improved_answer && (
                        <div>
                          <h4 className="text-sm font-semibold text-gray-500 dark:text-gray-400 mb-2 uppercase tracking-wide flex items-center gap-1.5 text-green-600 dark:text-green-500">
                            <CheckCircle2 className="h-4 w-4" /> Ideal Answer Structure
                          </h4>
                          <div className="bg-green-50 dark:bg-green-900/10 rounded-lg p-4 text-gray-800 dark:text-gray-300 whitespace-pre-wrap text-[15px] leading-relaxed border border-green-100 dark:border-green-900/30">
                            {answer.improved_answer}
                          </div>
                        </div>
                      )}

                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>

      </main>
    </div>
  );
};
