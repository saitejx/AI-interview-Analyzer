import React, { useEffect, useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { supabase } from '../lib/supabase';
import { Mic, MicOff, Loader2, ArrowRight, CheckCircle, ArrowLeft } from 'lucide-react';
import { useSpeechRecognition } from '../hooks/useSpeechRecognition';
import { BrandLogo } from '../components/BrandLogo';

export const InterviewRoom: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);
  const [interview, setInterview] = useState<any>(null);
  const [questions, setQuestions] = useState<any[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  const {
    isRecording,
    transcript,
    error: speechError,
    startRecording,
    stopRecording,
    resetTranscript,
    setTranscript,
  } = useSpeechRecognition();

  useEffect(() => {
    const fetchInterviewData = async () => {
      try {
        const { data: interviewData, error: interviewError } = await supabase
          .from('interviews')
          .select('*')
          .eq('id', id)
          .single();

        if (interviewError) throw interviewError;

        const { data: questionsData, error: questionsError } = await supabase
          .from('questions')
          .select('*')
          .eq('interview_id', id)
          .order('order_index', { ascending: true });

        if (questionsError) throw questionsError;

        setInterview(interviewData);
        setQuestions(questionsData);
      } catch (err) {
        console.error('Error fetching interview:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchInterviewData();
  }, [id]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#F4F4F4]">
        <div className="flex flex-col items-center gap-3">
          <Loader2 className="h-7 w-7 animate-spin text-[#252525]" />
          <p className="text-sm text-[#7D7D7D]">Loading interview room...</p>
        </div>
      </div>
    );
  }

  if (!interview || questions.length === 0) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-[#F4F4F4] gap-4 px-4">
        <p className="text-sm font-medium text-[#C65B52]">
          Interview not found or has no questions.
        </p>
        <Link
          to="/dashboard"
          className="inline-flex items-center gap-1.5 text-sm font-medium text-[#252525] hover:text-[#545454]"
        >
          <ArrowLeft className="h-4 w-4" />
          Return to Dashboard
        </Link>
      </div>
    );
  }

  const handleNextQuestion = () => {
    const currentQId = questions[currentIndex].id;
    setAnswers((prev) => ({ ...prev, [currentQId]: transcript }));

    stopRecording();
    resetTranscript();

    if (currentIndex < questions.length - 1) {
      setCurrentIndex((prev) => prev + 1);
    }
  };

  const handleFinishInterview = async () => {
    setIsSubmitting(true);
    const currentQId = questions[currentIndex].id;
    const finalAnswers: Record<string, string> = { ...answers, [currentQId]: transcript };

    try {
      for (const q of questions) {
        const answerText = finalAnswers[q.id] || '';
        await supabase.from('answers').insert({
          question_id: q.id,
          transcript: answerText,
          word_count: answerText.split(' ').filter((w: string) => w.length > 0).length,
        });
      }

      const { data: { session } } = await supabase.auth.getSession();

      const response = await fetch(`http://localhost:5001/api/evaluate/${id}/evaluate`, {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${session?.access_token}`,
        },
      });

      if (!response.ok) {
        const errData = await response.json().catch(() => ({}));
        throw new Error(errData.error || 'Failed to evaluate interview');
      }

      navigate(`/results/${id}`);
    } catch (err: any) {
      console.error('Submission failed:', err);
      alert(`Error submitting interview: ${err.message}`);
      setIsSubmitting(false);
    }
  };

  const isLastQuestion = currentIndex === questions.length - 1;
  const progressPercent = ((currentIndex + 1) / questions.length) * 100;

  return (
    <div className="min-h-screen bg-[#F4F4F4] text-[#252525] flex flex-col">
      <header className="bg-[#FFFFFF] border-b border-[#CFCFCF] sticky top-0 z-40">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3 min-w-0">
            <Link to="/dashboard" className="hidden sm:inline-flex">
              <BrandLogo size="sm" />
            </Link>
            <span className="hidden sm:inline text-[#CFCFCF]">/</span>
            <h1 className="font-heading text-sm sm:text-base font-semibold text-[#252525] truncate">
              {interview.role} ({interview.experience_level})
            </h1>
          </div>

          <div className="px-3 py-1 rounded-md bg-[#EBEBEB] border border-[#CFCFCF] text-xs font-semibold text-[#252525] shrink-0">
            Question {currentIndex + 1} of {questions.length}
          </div>
        </div>
      </header>

      <main className="flex-1 max-w-4xl w-full mx-auto px-4 sm:px-6 py-6 sm:py-8 flex flex-col">
        <div className="bg-[#FFFFFF] border border-[#CFCFCF] rounded-xl shadow-sm flex-1 flex flex-col overflow-hidden">
          {/* Progress bar */}
          <div className="h-1.5 bg-[#EBEBEB] w-full">
            <div
              className="h-full bg-[#252525] transition-all duration-500 ease-out"
              style={{ width: `${progressPercent}%` }}
            />
          </div>

          <div className="p-6 sm:p-8 flex flex-col flex-1">
            <div className="mb-6">
              <span className="text-xs font-semibold uppercase tracking-wider text-[#252525] mb-2 block">
                Question {currentIndex + 1}
              </span>
              <h2 className="font-heading text-xl sm:text-2xl font-bold text-[#252525] leading-snug">
                {questions[currentIndex].question_text}
              </h2>
            </div>

            <div className="flex-1 flex flex-col bg-[#F4F4F4] border border-[#CFCFCF] rounded-lg p-5 mb-6 min-h-[240px] relative">
              {speechError ? (
                <div className="h-full flex flex-col flex-1">
                  <div className="text-[#C65B52] text-xs sm:text-sm mb-3 p-3 bg-[#C65B52]/10 rounded-lg border border-[#C65B52]/30">
                    Microphone access failed ({speechError}). Type your answer below instead:
                  </div>
                  <textarea
                    value={transcript}
                    onChange={(e) => setTranscript(e.target.value)}
                    placeholder="Type your answer here..."
                    className="w-full flex-1 min-h-[160px] p-3.5 rounded-lg border border-[#CFCFCF] bg-[#FFFFFF] text-sm sm:text-base text-[#252525] placeholder-[#7D7D7D]/60 focus:outline-none focus:ring-2 focus:ring-[#252525]/20 focus:border-[#252525] resize-none"
                  />
                </div>
              ) : (
                <>
                  {!transcript && !isRecording && (
                    <div className="flex-1 flex flex-col items-center justify-center text-center text-[#7D7D7D] py-8">
                      <div className="h-12 w-12 rounded-lg bg-[#FFFFFF] border border-[#CFCFCF] flex items-center justify-center mb-3 text-[#252525]">
                        <Mic className="h-5 w-5" />
                      </div>
                      <p className="text-sm font-medium text-[#252525]">
                        Ready to record your response
                      </p>
                      <p className="text-xs text-[#7D7D7D] mt-1">
                        Click Start Recording below and speak clearly into your microphone.
                      </p>
                    </div>
                  )}

                  {isRecording && !transcript && (
                    <div className="flex-1 flex flex-col items-center justify-center text-[#252525] py-8">
                      <div className="flex items-center gap-1.5 mb-3 h-10">
                        <div className="audio-bar h-8" />
                        <div className="audio-bar h-8" />
                        <div className="audio-bar h-8" />
                        <div className="audio-bar h-8" />
                        <div className="audio-bar h-8" />
                      </div>
                      <p className="text-xs font-semibold uppercase tracking-wider">
                        Listening...
                      </p>
                    </div>
                  )}

                  {transcript && (
                    <div className="flex-1">
                      {isRecording && (
                        <div className="inline-flex items-center gap-2 mb-3 px-2.5 py-1 rounded-md bg-[#EBEBEB] border border-[#CFCFCF]">
                          <span className="h-2 w-2 rounded-full bg-[#252525]" />
                          <span className="text-xs font-semibold text-[#252525]">
                            Transcribing
                          </span>
                        </div>
                      )}
                      <p className="text-base text-[#252525] leading-relaxed whitespace-pre-wrap">
                        {transcript}
                      </p>
                    </div>
                  )}
                </>
              )}
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-[#CFCFCF]">
              <div>
                {!speechError &&
                  (!isRecording ? (
                    <button
                      onClick={startRecording}
                      className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#C65B52] hover:bg-[#B24E45] text-white rounded-lg text-sm font-medium transition-colors cursor-pointer"
                    >
                      <Mic className="h-4 w-4" />
                      Start Recording
                    </button>
                  ) : (
                    <button
                      onClick={stopRecording}
                      className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#252525] hover:bg-[#545454] text-white rounded-lg text-sm font-medium transition-colors cursor-pointer"
                    >
                      <MicOff className="h-4 w-4" />
                      Stop Recording
                    </button>
                  ))}
              </div>

              {!isRecording && (
                <div>
                  {!isLastQuestion ? (
                    <button
                      onClick={handleNextQuestion}
                      className={`inline-flex items-center gap-2 px-5 py-2.5 text-white rounded-lg text-sm font-medium transition-colors cursor-pointer ${
                        transcript.trim().length > 0
                          ? 'bg-[#252525] hover:bg-[#545454]'
                          : 'bg-[#7D7D7D] hover:bg-[#545454]'
                      }`}
                    >
                      {transcript.trim().length > 0 ? 'Next Question' : 'Skip Question'}
                      <ArrowRight className="h-4 w-4" />
                    </button>
                  ) : (
                    <button
                      onClick={handleFinishInterview}
                      disabled={isSubmitting}
                      className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#252525] hover:bg-[#545454] text-white rounded-lg text-sm font-medium transition-colors disabled:opacity-60 cursor-pointer"
                    >
                      {isSubmitting ? (
                        <Loader2 className="h-4 w-4 animate-spin" />
                      ) : (
                        <CheckCircle className="h-4 w-4" />
                      )}
                      {isSubmitting ? 'Evaluating...' : 'Finish & Evaluate'}
                    </button>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};
