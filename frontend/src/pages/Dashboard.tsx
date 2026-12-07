import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import { Briefcase, ChevronRight, Loader2, Trash2, AlertCircle } from 'lucide-react';
import { supabase } from '../lib/supabase';
import { Navbar } from '../components/Navbar';

export const Dashboard: React.FC = () => {
  const { user, signOut } = useAuth();
  const navigate = useNavigate();

  const [role, setRole] = useState('Software Engineer');
  const [experience, setExperience] = useState('Junior');
  const [numQuestions, setNumQuestions] = useState(3);
  const [isGenerating, setIsGenerating] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const [interviews, setInterviews] = useState<any[]>([]);

  useEffect(() => {
    const fetchInterviews = async () => {
      const { data: { user } } = await supabase.auth.getUser();
      if (user) {
        const { data } = await supabase
          .from('interviews')
          .select('*')
          .eq('user_id', user.id)
          .order('created_at', { ascending: false });
        if (data) setInterviews(data);
      }
    };

    fetchInterviews();
  }, [user]);

  const handleDelete = async (e: React.MouseEvent, id: string) => {
    e.stopPropagation();
    if (!window.confirm('Are you sure you want to delete this interview?')) return;

    try {
      const { error } = await supabase.from('interviews').delete().eq('id', id);
      if (error) throw error;
      setInterviews((prev) => prev.filter((int) => int.id !== id));
    } catch (err) {
      console.error('Failed to delete interview:', err);
      alert('Failed to delete interview.');
    }
  };

  const handleGenerate = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsGenerating(true);
    setError(null);

    try {
      const { data: { session } } = await supabase.auth.getSession();

      if (!session) {
        throw new Error('You must be logged in to generate an interview.');
      }

      const response = await fetch('http://localhost:5001/api/interviews/generate', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${session.access_token}`,
        },
        body: JSON.stringify({ role, experience_level: experience, num_questions: numQuestions }),
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || 'Failed to generate interview');
      }

      const data = await response.json();
      navigate(`/interview/${data.interviewId}`);
    } catch (err: any) {
      setError(err.message);
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#F4F4F4] text-[#252525] flex flex-col">
      <Navbar
        variant="app"
        userLabel={user?.user_metadata?.full_name || user?.email}
        onSignOut={signOut}
      />

      <main className="flex-1 max-w-6xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10">
        <div className="mb-8">
          <h1 className="font-heading text-2xl sm:text-3xl font-bold tracking-tight text-[#252525]">
            Interview Workspace
          </h1>
          <p className="mt-1 text-sm text-[#7D7D7D]">
            Configure a new mock interview or review feedback from completed sessions.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Create New Interview Section */}
          <div className="lg:col-span-5 bg-[#FFFFFF] border border-[#CFCFCF] rounded-xl p-6 shadow-sm">
            <h2 className="font-heading text-lg font-semibold text-[#252525] mb-1">
              Start New Interview
            </h2>
            <p className="text-sm text-[#7D7D7D] mb-6">
              Select your target role and seniority to generate tailored questions.
            </p>

            {error && (
              <div className="mb-5 p-3.5 rounded-lg bg-[#C65B52]/10 border border-[#C65B52]/30 flex items-start gap-2.5 text-[#C65B52]">
                <AlertCircle className="h-4 w-4 mt-0.5 shrink-0" />
                <p className="text-sm font-medium">{error}</p>
              </div>
            )}

            <form onSubmit={handleGenerate} className="space-y-5">
              <div>
                <label className="block text-xs font-semibold text-[#252525] mb-1.5">
                  Target Role
                </label>
                <select
                  value={role}
                  onChange={(e) => setRole(e.target.value)}
                  className="w-full px-3.5 py-2.5 text-sm border border-[#CFCFCF] rounded-lg bg-[#FFFFFF] text-[#252525] focus:outline-none focus:ring-2 focus:ring-[#252525]/20 focus:border-[#252525] transition-colors"
                >
                  <option value="Software Engineer">Software Engineer</option>
                  <option value="Frontend Developer">Frontend Developer</option>
                  <option value="Backend Developer">Backend Developer</option>
                  <option value="Full Stack Developer">Full Stack Developer</option>
                  <option value="Data Scientist">Data Scientist</option>
                  <option value="Data Analyst">Data Analyst</option>
                  <option value="Machine Learning Engineer">Machine Learning Engineer</option>
                  <option value="Product Manager">Product Manager</option>
                  <option value="DevOps Engineer">DevOps Engineer</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#252525] mb-1.5">
                  Experience Level
                </label>
                <div className="grid grid-cols-3 gap-2.5">
                  {['Junior', 'Mid-Level', 'Senior'].map((level) => (
                    <button
                      key={level}
                      type="button"
                      onClick={() => setExperience(level)}
                      className={`py-2 px-3 text-xs sm:text-sm font-medium rounded-lg border transition-colors cursor-pointer ${
                        experience === level
                          ? 'bg-[#252525] border-[#252525] text-white'
                          : 'bg-[#FFFFFF] border-[#CFCFCF] text-[#7D7D7D] hover:bg-[#EBEBEB] hover:text-[#252525]'
                      }`}
                    >
                      {level}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <div className="flex items-center justify-between mb-1.5">
                  <label className="text-xs font-semibold text-[#252525]">
                    Number of Questions
                  </label>
                  <span className="text-xs font-semibold text-[#252525] bg-[#EBEBEB] px-2 py-0.5 rounded-md border border-[#CFCFCF]">
                    {numQuestions}
                  </span>
                </div>
                <input
                  type="range"
                  min="1"
                  max="5"
                  value={numQuestions}
                  onChange={(e) => setNumQuestions(parseInt(e.target.value, 10))}
                  className="w-full h-2 bg-[#EBEBEB] rounded-lg appearance-none cursor-pointer accent-[#252525]"
                />
                <div className="flex justify-between text-xs text-[#7D7D7D] mt-1.5">
                  <span>1 (Quick)</span>
                  <span>5 (Thorough)</span>
                </div>
              </div>

              <button
                type="submit"
                disabled={isGenerating}
                className="w-full flex items-center justify-center gap-2 py-2.5 px-4 rounded-lg text-sm font-medium text-white bg-[#252525] hover:bg-[#545454] focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-[#252525] transition-colors disabled:opacity-60 cursor-pointer"
              >
                {isGenerating ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" />
                    Generating Questions...
                  </>
                ) : (
                  <>
                    Start Interview
                    <ChevronRight className="h-4 w-4" />
                  </>
                )}
              </button>
            </form>
          </div>

          {/* History Section */}
          <div className="lg:col-span-7 bg-[#FFFFFF] border border-[#CFCFCF] rounded-xl p-6 shadow-sm flex flex-col">
            <div className="flex items-center justify-between mb-1">
              <h2 className="font-heading text-lg font-semibold text-[#252525]">
                Recent Interviews
              </h2>
              {interviews.length > 0 && (
                <span className="text-xs font-medium text-[#7D7D7D]">
                  {interviews.length} {interviews.length === 1 ? 'session' : 'sessions'}
                </span>
              )}
            </div>
            <p className="text-sm text-[#7D7D7D] mb-6">
              Select a session to view results or resume an incomplete interview.
            </p>

            {interviews.length === 0 ? (
              <div className="flex flex-col items-center justify-center py-14 px-4 text-center bg-[#F4F4F4]/60 border border-dashed border-[#CFCFCF] rounded-lg">
                <div className="h-11 w-11 rounded-lg bg-[#EBEBEB] border border-[#CFCFCF] flex items-center justify-center mb-3 text-[#252525]">
                  <Briefcase className="h-5 w-5" />
                </div>
                <h3 className="font-heading text-base font-semibold text-[#252525]">
                  No interviews yet
                </h3>
                <p className="mt-1 text-sm text-[#7D7D7D] max-w-xs">
                  Configure your target role on the left to generate your first mock interview.
                </p>
              </div>
            ) : (
              <div className="divide-y divide-[#CFCFCF] border border-[#CFCFCF] rounded-lg overflow-hidden">
                {interviews.map((int: any) => (
                  <div
                    key={int.id}
                    onClick={() =>
                      navigate(int.status === 'completed' ? `/results/${int.id}` : `/interview/${int.id}`)
                    }
                    className="bg-[#FFFFFF] hover:bg-[#F4F4F4]/70 px-4 py-3.5 cursor-pointer transition-colors flex items-center justify-between gap-4 group"
                  >
                    <div className="min-w-0">
                      <h3 className="font-heading text-sm sm:text-base font-semibold text-[#252525] group-hover:text-[#252525] transition-colors truncate">
                        {int.role}
                      </h3>
                      <div className="flex items-center gap-2.5 text-xs text-[#7D7D7D] mt-1">
                        <span className="bg-[#EBEBEB] text-[#252525] border border-[#CFCFCF] px-2 py-0.5 rounded-md font-medium">
                          {int.experience_level}
                        </span>
                        <span>{new Date(int.created_at).toLocaleDateString()}</span>
                      </div>
                    </div>

                    <div className="flex items-center gap-3 shrink-0">
                      {int.status === 'completed' ? (
                        <div className="text-right mr-1">
                          <span className="font-heading text-base font-bold text-[#252525]">
                            {int.overall_score || 0}
                          </span>
                          <span className="text-xs text-[#7D7D7D]">/100</span>
                        </div>
                      ) : (
                        <span className="text-xs px-2.5 py-1 bg-[#D9A441]/15 text-[#9A6F1B] border border-[#D9A441]/30 rounded-md font-medium mr-1">
                          Incomplete
                        </span>
                      )}

                      <button
                        onClick={(e) => handleDelete(e, int.id)}
                        className="h-8 w-8 rounded-lg border border-transparent hover:border-[#C65B52]/30 hover:bg-[#C65B52]/10 flex items-center justify-center text-[#7D7D7D] hover:text-[#C65B52] transition-colors cursor-pointer"
                        title="Delete Interview"
                        aria-label="Delete Interview"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>

                      <ChevronRight className="h-4 w-4 text-[#7D7D7D] group-hover:text-[#252525] transition-colors" />
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </main>
    </div>
  );
};
