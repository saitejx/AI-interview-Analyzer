import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { supabase } from '../lib/supabase';
import {
  Loader2,
  ArrowLeft,
  CheckCircle2,
  AlertCircle,
  Lightbulb,
  ChevronDown,
  ChevronUp,
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { BrandLogo } from '../components/BrandLogo';

export const Results: React.FC = () => {
  const { id } = useParams<{ id: string }>();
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

        const { data: qData, error: qError } = await supabase
          .from('questions')
          .select(`
            *,
            answers (*)
          `)
          .eq('interview_id', id)
          .order('order_index', { ascending: true });

        if (qError) throw qError;

        setInterview(interviewData);
        setQuestions(qData);

        if (qData && qData.length > 0) {
          setExpandedQ(qData[0].id);
        }

        const targetScore = interviewData.overall_score || 0;
        let current = 0;
        const step = Math.max(1, Math.ceil(targetScore / 30));
        const timer = setInterval(() => {
          current += step;
          if (current >= targetScore) {
            setAnimatedScore(targetScore);
            clearInterval(timer);
          } else {
            setAnimatedScore(current);
          }
        }, 20);

        if (targetScore >= 75) {
          confetti({
            particleCount: 70,
            spread: 60,
            origin: { y: 0.6 },
            colors: ['#252525', '#D9A441', '#EBEBEB'],
          });
        }
      } catch (err) {
        console.error('Failed to load results:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchResults();
  }, [id]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#F4F4F4]">
        <div className="flex flex-col items-center gap-3">
          <Loader2 className="h-7 w-7 animate-spin text-[#252525]" />
          <p className="text-sm text-[#7D7D7D]">Loading evaluation results...</p>
        </div>
      </div>
    );
  }

  if (!interview) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-[#F4F4F4] gap-4 px-4">
        <p className="text-sm font-medium text-[#C65B52]">Interview results not found.</p>
        <Link
          to="/dashboard"
          className="inline-flex items-center gap-1.5 text-sm font-medium text-[#252525] hover:text-[#545454]"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Dashboard
        </Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#F4F4F4] text-[#252525] flex flex-col">
      <header className="bg-[#FFFFFF] border-b border-[#CFCFCF] sticky top-0 z-40">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
          <Link
            to="/dashboard"
            className="inline-flex items-center gap-2 text-sm font-medium text-[#7D7D7D] hover:text-[#252525] transition-colors"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to Dashboard
          </Link>
          <BrandLogo size="sm" />
        </div>
      </header>

      <main className="flex-1 max-w-5xl w-full mx-auto px-4 sm:px-6 py-8 space-y-6">
        {/* Top Overview Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-[#FFFFFF] border border-[#CFCFCF] rounded-xl p-6 shadow-sm flex flex-col items-center justify-center text-center">
            <h2 className="text-xs font-semibold uppercase tracking-wider text-[#7D7D7D] mb-4">
              Overall Score
            </h2>
            <div className="relative">
              <svg className="w-36 h-36 transform -rotate-90">
                <circle
                  cx="72"
                  cy="72"
                  r="64"
                  className="text-[#EBEBEB] stroke-current"
                  strokeWidth="12"
                  fill="none"
                />
                <circle
                  cx="72"
                  cy="72"
                  r="64"
                  className="text-[#252525] stroke-current"
                  strokeWidth="12"
                  strokeLinecap="round"
                  fill="none"
                  strokeDasharray="402"
                  strokeDashoffset={402 - (402 * animatedScore) / 100}
                  style={{ transition: 'stroke-dashoffset 0.1s linear' }}
                />
              </svg>
              <div className="absolute inset-0 flex items-center justify-center flex-col">
                <span className="font-heading text-4xl font-bold text-[#252525]">
                  {animatedScore}
                </span>
                <span className="text-xs font-medium text-[#7D7D7D] mt-0.5">/ 100</span>
              </div>
            </div>
            <p className="mt-5 text-xs font-semibold text-[#252525] bg-[#EBEBEB] border border-[#CFCFCF] px-3 py-1 rounded-md">
              {interview.role} ({interview.experience_level})
            </p>
          </div>

          <div className="bg-[#FFFFFF] border border-[#CFCFCF] rounded-xl p-6 shadow-sm md:col-span-2">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 h-full">
              <div className="flex flex-col">
                <h3 className="font-heading flex items-center gap-2 text-[#252525] font-semibold text-base mb-4">
                  <CheckCircle2 className="h-4 w-4" />
                  Key Strengths
                </h3>
                <ul className="space-y-2.5 flex-1">
                  {(Array.isArray(interview.strengths) ? interview.strengths : []).map(
                    (s: string, i: number) => (
                      <li
                        key={i}
                        className="flex items-start gap-2.5 text-[#252525] text-sm leading-relaxed"
                      >
                        <span className="mt-2 h-1.5 w-1.5 rounded-full bg-[#252525] shrink-0" />
                        <span>{s}</span>
                      </li>
                    )
                  )}
                  {(!Array.isArray(interview.strengths) || interview.strengths.length === 0) && (
                    <p className="text-[#7D7D7D] text-sm">No specific strengths identified.</p>
                  )}
                </ul>
              </div>

              <div className="flex flex-col">
                <h3 className="font-heading flex items-center gap-2 text-[#C65B52] font-semibold text-base mb-4">
                  <AlertCircle className="h-4 w-4" />
                  Areas to Improve
                </h3>
                <ul className="space-y-2.5 flex-1">
                  {(Array.isArray(interview.weaknesses) ? interview.weaknesses : []).map(
                    (w: string, i: number) => (
                      <li
                        key={i}
                        className="flex items-start gap-2.5 text-[#252525] text-sm leading-relaxed"
                      >
                        <span className="mt-2 h-1.5 w-1.5 rounded-full bg-[#C65B52] shrink-0" />
                        <span>{w}</span>
                      </li>
                    )
                  )}
                  {(!Array.isArray(interview.weaknesses) || interview.weaknesses.length === 0) && (
                    <p className="text-[#7D7D7D] text-sm">No specific weaknesses identified.</p>
                  )}
                </ul>
              </div>
            </div>
          </div>
        </div>

        {/* General Recommendations */}
        {Array.isArray(interview.recommendations) && interview.recommendations.length > 0 && (
          <div className="bg-[#FFFFFF] border border-[#CFCFCF] rounded-xl p-6 shadow-sm">
            <h3 className="font-heading flex items-center gap-2 text-base font-semibold text-[#252525] mb-4">
              <Lightbulb className="h-4 w-4 text-[#D9A441]" />
              Recommendations
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {interview.recommendations.map((rec: string, i: number) => (
                <div
                  key={i}
                  className="bg-[#F4F4F4] border border-[#CFCFCF] rounded-lg p-4 text-sm text-[#252525] leading-relaxed"
                >
                  {rec}
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Detailed Question Feedback */}
        <div>
          <h2 className="font-heading text-xl font-bold text-[#252525] mb-4">
            Detailed Answer Feedback
          </h2>
          <div className="space-y-3">
            {questions.map((q, index) => {
              const answer = q.answers && q.answers.length > 0 ? q.answers[0] : null;
              const isExpanded = expandedQ === q.id;

              return (
                <div
                  key={q.id}
                  className="bg-[#FFFFFF] border border-[#CFCFCF] rounded-xl overflow-hidden shadow-sm"
                >
                  <button
                    onClick={() => setExpandedQ(isExpanded ? null : q.id)}
                    className="w-full px-5 sm:px-6 py-4 flex items-start justify-between text-left hover:bg-[#F4F4F4]/60 transition-colors cursor-pointer"
                  >
                    <div className="pr-6">
                      <span className="text-xs font-semibold text-[#252525] uppercase tracking-wider mb-1 block">
                        Question {index + 1}
                      </span>
                      <h3 className="font-heading text-base font-semibold text-[#252525]">
                        {q.question_text}
                      </h3>
                    </div>
                    {isExpanded ? (
                      <ChevronUp className="h-5 w-5 text-[#7D7D7D] shrink-0 mt-1" />
                    ) : (
                      <ChevronDown className="h-5 w-5 text-[#7D7D7D] shrink-0 mt-1" />
                    )}
                  </button>

                  {isExpanded && (
                    <div className="px-5 sm:px-6 pb-6 pt-4 border-t border-[#CFCFCF] space-y-5">
                      <div>
                        <h4 className="text-xs font-semibold text-[#7D7D7D] mb-2 uppercase tracking-wider">
                          Your Answer
                        </h4>
                        <div className="bg-[#F4F4F4] border border-[#CFCFCF] rounded-lg p-4 text-sm text-[#252525] whitespace-pre-wrap leading-relaxed">
                          {answer?.transcript || (
                            <span className="italic text-[#7D7D7D]">No answer provided.</span>
                          )}
                        </div>
                      </div>

                      {answer?.feedback && (
                        <div>
                          <h4 className="text-xs font-semibold text-[#7D7D7D] mb-2 uppercase tracking-wider">
                            Evaluation Feedback
                          </h4>
                          <div className="text-sm text-[#252525] leading-relaxed">
                            {answer.feedback}
                          </div>
                        </div>
                      )}

                      {answer?.improved_answer && (
                        <div>
                          <h4 className="text-xs font-semibold text-[#252525] mb-2 uppercase tracking-wider flex items-center gap-1.5">
                            <CheckCircle2 className="h-4 w-4" />
                            Ideal Answer Structure
                          </h4>
                          <div className="bg-[#EBEBEB]/70 border border-[#CFCFCF] rounded-lg p-4 text-sm text-[#252525] whitespace-pre-wrap leading-relaxed">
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
