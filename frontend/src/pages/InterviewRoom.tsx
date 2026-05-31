import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { supabase } from '../lib/supabase';
import { Mic, MicOff, Loader2, ArrowRight, CheckCircle } from 'lucide-react';
import { useSpeechRecognition } from '../hooks/useSpeechRecognition';

export const InterviewRoom: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);
  const [interview, setInterview] = useState<any>(null);
  const [questions, setQuestions] = useState<any[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  const { isRecording, transcript, error: speechError, startRecording, stopRecording, resetTranscript, setTranscript } = useSpeechRecognition();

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
        console.error("Error fetching interview:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchInterviewData();
  }, [id]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50 dark:bg-gray-900">
        <div className="flex flex-col items-center gap-4">
          <Loader2 className="h-8 w-8 animate-spin text-primary" />
          <p className="text-gray-500 dark:text-gray-400">Loading interview room...</p>
        </div>
      </div>
    );
  }

  if (!interview || questions.length === 0) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50 dark:bg-gray-900">
        <p className="text-red-500">Interview not found or has no questions.</p>
      </div>
    );
  }

  const handleNextQuestion = () => {
    // Save current transcript to answers map
    const currentQId = questions[currentIndex].id;
    setAnswers(prev => ({ ...prev, [currentQId]: transcript }));
    
    stopRecording();
    resetTranscript();

    if (currentIndex < questions.length - 1) {
      setCurrentIndex(prev => prev + 1);
    }
  };

  const handleFinishInterview = async () => {
    setIsSubmitting(true);
    const currentQId = questions[currentIndex].id;
    
    // final state of answers to save
    const finalAnswers = { ...answers, [currentQId]: transcript };

    try {
      // 1. Insert into answers table
      for (const q of questions) {
        const answerText = finalAnswers[q.id] || "";
        await supabase
          .from('answers')
          .insert({ 
            question_id: q.id, 
            transcript: answerText,
            word_count: answerText.split(' ').filter(w => w.length > 0).length
          });
      }

      // 2. Call the AI Evaluation Engine
      const { data: { session } } = await supabase.auth.getSession();
      
      const response = await fetch(`http://localhost:5001/api/evaluate/${id}/evaluate`, {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${session?.access_token}`
        }
      });

      if (!response.ok) {
        throw new Error('Failed to evaluate interview');
      }
        
      // In Phase 5/6, navigate to Results page. For now, go back to dashboard.
      navigate(`/results/${id}`);
    } catch (err) {
      console.error("Error submitting interview:", err);
    } finally {
      setIsSubmitting(false);
    }
  };

  const isLastQuestion = currentIndex === questions.length - 1;

  return (
    <div className="min-h-screen bg-gradient-to-br from-cream to-olive/30 dark:from-brown-dark dark:to-black relative overflow-hidden flex flex-col">
      {/* Decorative background */}
      <div className="absolute top-0 right-1/4 w-96 h-96 bg-primary/20 rounded-full blur-3xl -z-10 animate-float" />
      
      <header className="glass border-b border-white/10 p-4 flex justify-between items-center sticky top-0 z-50">
        <h1 className="text-xl font-bold text-white flex items-center gap-2 drop-shadow-md">
          {interview.role} Interview
        </h1>
        <div className="bg-black/30 backdrop-blur-md px-4 py-1.5 rounded-full text-sm font-bold text-cream border border-white/10 shadow-inner">
          Question {currentIndex + 1} of {questions.length}
        </div>
      </header>

      <main className="flex-1 max-w-4xl w-full mx-auto p-4 sm:p-6 lg:p-8 flex flex-col relative z-10 animate-slide-up">
        
        <div className="glass rounded-2xl shadow-2xl flex-1 flex flex-col overflow-hidden border border-white/20 relative">
          {/* Progress bar */}
          <div className="absolute top-0 left-0 h-1.5 bg-black/20 w-full">
            <div 
              className="h-full bg-gradient-to-r from-blue-400 to-primary transition-all duration-700 ease-out shadow-[0_0_10px_rgba(37,99,235,0.5)]"
              style={{ width: `${((currentIndex + 1) / questions.length) * 100}%` }}
            />
          </div>

          <div className="p-8 flex flex-col flex-1 h-full pt-12">
            <div className="mb-8 animate-slide-up">
              <span className="text-xs font-black text-blue-400 uppercase tracking-widest mb-3 block">Question {currentIndex + 1}</span>
              <h2 className="text-2xl sm:text-3xl font-bold text-white leading-tight drop-shadow-sm">
                {questions[currentIndex].question_text}
              </h2>
            </div>

            <div className="flex-1 flex flex-col relative animate-slide-up" style={{ animationDelay: '0.1s' }}>
              <div className="flex-1 bg-black/20 backdrop-blur-md rounded-xl p-6 border border-white/10 overflow-y-auto mb-6 relative shadow-inner">
                {speechError ? (
                  <div className="h-full flex flex-col">
                    <div className="text-red-300 text-sm mb-4 p-3 bg-red-900/30 rounded border border-red-500/30">
                      Microphone access failed ({speechError}). Please type your answer below instead:
                    </div>
                    <textarea
                      value={transcript}
                      onChange={(e) => setTranscript(e.target.value)}
                      placeholder="Type your answer here..."
                      className="w-full flex-1 p-4 rounded-lg border border-white/10 bg-black/40 text-white focus:ring-2 focus:ring-primary focus:border-primary resize-none placeholder-gray-500 outline-none transition-all"
                    />
                  </div>
                ) : (
                  <>
                    {!transcript && !isRecording && (
                      <div className="absolute inset-0 flex flex-col items-center justify-center text-gray-400">
                        <div className="h-20 w-20 bg-white/5 rounded-full flex items-center justify-center mb-4 border border-white/5 shadow-lg">
                          <Mic className="h-8 w-8 opacity-50" />
                        </div>
                        <p className="font-medium tracking-wide">Click start recording to answer</p>
                      </div>
                    )}

                    {isRecording && !transcript && (
                      <div className="absolute inset-0 flex flex-col items-center justify-center text-blue-400">
                        <div className="flex items-center gap-1 mb-4 h-12">
                          <div className="audio-bar h-10"></div>
                          <div className="audio-bar h-10"></div>
                          <div className="audio-bar h-10"></div>
                          <div className="audio-bar h-10"></div>
                          <div className="audio-bar h-10"></div>
                        </div>
                        <p className="font-bold tracking-widest uppercase text-sm animate-pulse">Listening...</p>
                      </div>
                    )}
                    
                    <p className="text-xl text-gray-100 leading-relaxed whitespace-pre-wrap font-serif">
                      {transcript}
                    </p>
                  </>
                )}
              </div>
            </div>

            <div className="flex items-center justify-between mt-auto">
              <div>
                {!speechError && (
                  !isRecording ? (
                    <button 
                      onClick={startRecording}
                      className="flex items-center gap-2 px-6 py-3 bg-red-500 text-white rounded-full font-bold shadow hover:bg-red-600 transition-all active:scale-95"
                    >
                      <Mic className="h-5 w-5" />
                      Start Recording
                    </button>
                  ) : (
                    <button 
                      onClick={stopRecording}
                      className="flex items-center gap-2 px-6 py-3 bg-gray-800 dark:bg-gray-700 text-white rounded-full font-bold shadow hover:bg-gray-900 dark:hover:bg-gray-600 transition-all active:scale-95 animate-pulse"
                    >
                      <MicOff className="h-5 w-5" />
                      Stop Recording
                    </button>
                  )
                )}
              </div>

              {!isRecording && (
                <div>
                  {!isLastQuestion ? (
                    <button 
                      onClick={handleNextQuestion}
                      className={`flex items-center gap-2 px-6 py-3 text-white rounded-full font-bold shadow-lg transition-all hover:scale-105 active:scale-95 ${transcript.trim().length > 0 ? 'bg-primary hover:bg-blue-700' : 'bg-gray-400 hover:bg-gray-500'}`}
                    >
                      {transcript.trim().length > 0 ? 'Next Question' : 'Skip Question'}
                      <ArrowRight className="h-5 w-5" />
                    </button>
                  ) : (
                    <button 
                      onClick={handleFinishInterview}
                      disabled={isSubmitting}
                      className="flex items-center gap-2 px-6 py-3 bg-green-500 text-white rounded-full font-bold shadow-lg hover:shadow-xl hover:bg-green-600 transition-all hover:scale-105 active:scale-95 disabled:opacity-70 disabled:hover:scale-100"
                    >
                      {isSubmitting ? <Loader2 className="h-5 w-5 animate-spin" /> : <CheckCircle className="h-5 w-5" />}
                      Finish & Evaluate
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
