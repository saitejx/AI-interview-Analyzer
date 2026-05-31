import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import { LogOut, Briefcase, ChevronRight, Loader2, Trash2 } from 'lucide-react';
import { supabase } from '../lib/supabase';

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
    if (!window.confirm("Are you sure you want to delete this interview?")) return;

    try {
      const { error } = await supabase.from('interviews').delete().eq('id', id);
      if (error) throw error;
      setInterviews((prev) => prev.filter((int) => int.id !== id));
    } catch (err) {
      console.error("Failed to delete interview:", err);
      alert("Failed to delete interview.");
    }
  };

  const handleGenerate = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsGenerating(true);
    setError(null);
    
    try {
      // 1. Get the current user's JWT session to send to the backend
      const { data: { session } } = await supabase.auth.getSession();
      
      if (!session) {
        throw new Error("You must be logged in to generate an interview.");
      }

      // 2. Call the backend API
      const response = await fetch('http://localhost:5001/api/interviews/generate', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${session.access_token}`
        },
        body: JSON.stringify({ role, experience_level: experience, num_questions: numQuestions })
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || 'Failed to generate interview');
      }

      const data = await response.json();
      
      // 3. Navigate to the interview room with the new ID
      navigate(`/interview/${data.interviewId}`);
      
    } catch (err: any) {
      setError(err.message);
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-cream to-olive/30 dark:from-brown-dark dark:to-black relative overflow-hidden text-gray-900 dark:text-gray-100">
      {/* Decorative background elements */}
      <div className="absolute top-0 right-0 w-1/3 h-1/3 bg-brown-med/20 rounded-full blur-[100px] -z-10 animate-float" />
      <div className="absolute bottom-0 left-0 w-1/2 h-1/2 bg-olive/20 rounded-full blur-[120px] -z-10 animate-float-delayed" />

      <nav className="glass border-b border-white/20 dark:border-gray-700/50 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16 items-center">
            <h1 className="text-xl font-bold dark:text-white flex items-center gap-2">
              <Briefcase className="h-6 w-6 text-primary" />
              Interview Dashboard
            </h1>
            <div className="flex items-center gap-4">
              <span className="text-sm text-gray-700 dark:text-gray-200 hidden sm:block font-medium">
                {user?.user_metadata?.full_name || user?.email}
              </span>
              <button
                onClick={signOut}
                className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-300 hover:text-red-600 dark:hover:text-red-400 transition-colors bg-white/50 dark:bg-gray-800/50 px-3 py-1.5 rounded-full shadow-sm hover:shadow"
              >
                <LogOut className="h-4 w-4" />
                <span className="hidden sm:inline">Sign out</span>
              </button>
            </div>
          </div>
        </div>
      </nav>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 relative z-10">
        <div className="grid md:grid-cols-2 gap-8">
          {/* Create New Interview Section */}
          <div className="glass rounded-2xl shadow-xl p-8 animate-slide-up">
            <h2 className="text-2xl font-bold mb-2 dark:text-white">Start New Interview</h2>
            <p className="text-gray-600 dark:text-gray-300 mb-6 text-sm">
              Configure your mock interview and let AI generate realistic questions for you.
            </p>
            
            {error && (
              <div className="bg-red-50/80 backdrop-blur-md dark:bg-red-900/40 text-red-600 dark:text-red-400 p-3 rounded-lg mb-6 text-sm border border-red-200/50 dark:border-red-800/50">
                {error}
              </div>
            )}

            <form onSubmit={handleGenerate} className="space-y-6">
              <div>
                <label className="block text-sm font-semibold text-gray-700 dark:text-gray-200 mb-1.5">
                  Target Role
                </label>
                <select
                  value={role}
                  onChange={(e) => setRole(e.target.value)}
                  className="w-full px-4 py-2.5 border border-gray-200 dark:border-white/10 rounded-xl shadow-sm bg-white/80 dark:bg-white/5 backdrop-blur-md text-gray-900 dark:text-white focus:ring-2 focus:ring-primary focus:border-primary transition-all outline-none"
                >
                  <option value="Software Engineer" className="bg-white dark:bg-brown-dark text-gray-900 dark:text-white">Software Engineer</option>
                  <option value="Frontend Developer" className="bg-white dark:bg-brown-dark text-gray-900 dark:text-white">Frontend Developer</option>
                  <option value="Backend Developer" className="bg-white dark:bg-brown-dark text-gray-900 dark:text-white">Backend Developer</option>
                  <option value="Full Stack Developer" className="bg-white dark:bg-brown-dark text-gray-900 dark:text-white">Full Stack Developer</option>
                  <option value="Data Scientist" className="bg-white dark:bg-brown-dark text-gray-900 dark:text-white">Data Scientist</option>
                  <option value="Data Analyst" className="bg-white dark:bg-brown-dark text-gray-900 dark:text-white">Data Analyst</option>
                  <option value="Machine Learning Engineer" className="bg-white dark:bg-brown-dark text-gray-900 dark:text-white">Machine Learning Engineer</option>
                  <option value="Product Manager" className="bg-white dark:bg-brown-dark text-gray-900 dark:text-white">Product Manager</option>
                  <option value="DevOps Engineer" className="bg-white dark:bg-brown-dark text-gray-900 dark:text-white">DevOps Engineer</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 dark:text-gray-200 mb-1.5">
                  Experience Level
                </label>
                <div className="grid grid-cols-3 gap-3">
                  {['Junior', 'Mid-Level', 'Senior'].map((level) => (
                    <button
                      key={level}
                      type="button"
                      onClick={() => setExperience(level)}
                      className={`py-2.5 px-3 text-sm font-semibold rounded-xl border backdrop-blur-sm transition-all hover:scale-105 active:scale-95 ${
                        experience === level 
                          ? 'bg-primary/90 border-primary text-white shadow-lg shadow-primary/30' 
                          : 'bg-white/50 dark:bg-white/5 border-gray-200 dark:border-white/10 text-gray-700 dark:text-gray-300 hover:bg-white/80 dark:hover:bg-white/10'
                      }`}
                    >
                      {level}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 dark:text-gray-200 mb-1.5">
                  Number of Questions ({numQuestions})
                </label>
                <input
                  type="range"
                  min="1"
                  max="5"
                  value={numQuestions}
                  onChange={(e) => setNumQuestions(parseInt(e.target.value))}
                  className="w-full h-2.5 bg-white/60 dark:bg-gray-700/60 rounded-lg appearance-none cursor-pointer accent-primary border border-white/40 dark:border-gray-600/50 shadow-inner"
                />
                <div className="flex justify-between text-xs font-medium text-gray-500 dark:text-gray-400 mt-2">
                  <span>1 (Quick)</span>
                  <span>5 (Thorough)</span>
                </div>
              </div>

              <button
                type="submit"
                disabled={isGenerating}
                className="w-full flex items-center justify-center gap-2 py-3.5 px-4 rounded-xl shadow-lg shadow-primary/20 text-sm font-bold text-white bg-primary hover:bg-blue-600 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary transition-all hover:shadow-xl hover:-translate-y-0.5 disabled:opacity-70 disabled:hover:translate-y-0"
              >
                {isGenerating ? (
                  <>
                    <Loader2 className="h-5 w-5 animate-spin" />
                    Generating Questions...
                  </>
                ) : (
                  <>
                    Start Interview
                    <ChevronRight className="h-5 w-5" />
                  </>
                )}
              </button>
            </form>
          </div>

          {/* History Section */}
          <div className="glass rounded-2xl shadow-xl p-8 flex flex-col animate-slide-up" style={{ animationDelay: '0.1s' }}>
             <h2 className="text-2xl font-bold mb-2 dark:text-white">Recent Interviews</h2>
             <p className="text-gray-600 dark:text-gray-300 mb-6 text-sm">
                Your past performance and feedback.
             </p>
             
             {interviews.length === 0 ? (
               <div className="flex-1 flex flex-col items-center justify-center py-12 text-center bg-white/30 dark:bg-brown-dark/30 backdrop-blur-sm border-2 border-dashed border-white/50 dark:border-white/10 rounded-xl">
                  <div className="h-16 w-16 bg-brown-med/20 dark:bg-brown-med/30 rounded-full flex items-center justify-center mb-4">
                    <Briefcase className="h-8 w-8 text-primary/70" />
                  </div>
                  <h3 className="text-lg font-bold text-gray-900 dark:text-white">No interviews yet</h3>
                  <p className="mt-1 text-sm font-medium text-gray-500 dark:text-gray-400">
                    Generate your first mock interview to get started.
                  </p>
               </div>
             ) : (
               <div className="flex-1 overflow-y-auto pr-2 space-y-3">
                 {interviews.map((int: any) => (
                   <div 
                     key={int.id} 
                     onClick={() => navigate(int.status === 'completed' ? `/results/${int.id}` : `/interview/${int.id}`)}
                     className="bg-white/60 dark:bg-white/5 border border-gray-200 dark:border-white/10 rounded-xl p-4 cursor-pointer hover:bg-white/90 dark:hover:bg-white/10 transition-all hover:shadow-md hover:-translate-y-0.5 flex items-center justify-between group"
                   >
                     <div>
                       <h3 className="font-bold text-gray-900 dark:text-white group-hover:text-primary transition-colors">{int.role}</h3>
                       <div className="flex items-center gap-3 text-xs font-medium text-gray-500 dark:text-gray-400 mt-1.5">
                         <span className="bg-gray-100 dark:bg-white/10 px-2.5 py-0.5 rounded-full text-gray-700 dark:text-gray-300">{int.experience_level}</span>
                         <span>{new Date(int.created_at).toLocaleDateString()}</span>
                       </div>
                     </div>
                     <div className="flex items-center gap-3">
                       {int.status === 'completed' ? (
                         <div className="flex flex-col items-end mr-2">
                           <span className="text-base font-black text-primary">{int.overall_score || 0}<span className="text-xs text-gray-400 font-bold">/100</span></span>
                           <span className="text-[9px] uppercase font-bold tracking-wider text-gray-500">Score</span>
                         </div>
                       ) : (
                         <span className="text-xs px-2.5 py-1 bg-yellow-100 text-yellow-800 dark:bg-yellow-900/50 dark:text-yellow-400 rounded-full font-bold shadow-sm mr-2">
                           Incomplete
                         </span>
                       )}
                       
                       <button
                         onClick={(e) => handleDelete(e, int.id)}
                         className="h-8 w-8 rounded-full bg-red-100/50 dark:bg-red-900/30 flex items-center justify-center hover:bg-red-200 dark:hover:bg-red-800/50 transition-colors z-10"
                         title="Delete Interview"
                       >
                         <Trash2 className="h-4 w-4 text-red-600 dark:text-red-400" />
                       </button>

                       <div className="h-8 w-8 rounded-full bg-gray-100/50 dark:bg-white/5 flex items-center justify-center group-hover:bg-primary/10 transition-colors">
                         <ChevronRight className="h-4 w-4 text-gray-400 group-hover:text-primary transition-colors" />
                       </div>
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
