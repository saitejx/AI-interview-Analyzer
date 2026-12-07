import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { supabase } from '../lib/supabase';
import { Mail, Lock, User, AlertCircle } from 'lucide-react';
import { BrandLogo } from '../components/BrandLogo';

export const Signup: React.FC = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [fullName, setFullName] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const navigate = useNavigate();

  const handleSignup = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    const { error } = await supabase.auth.signUp({
      email,
      password,
      options: {
        data: {
          full_name: fullName,
        },
      },
    });

    if (error) {
      setError(error.message);
      setLoading(false);
    } else {
      navigate('/dashboard');
    }
  };

  return (
    <div className="min-h-screen bg-[#F4F4F4] text-[#252525] flex flex-col justify-center px-4 py-12">
      <div className="max-w-md w-full mx-auto">
        <div className="mb-8 text-center">
          <Link to="/" className="inline-flex">
            <BrandLogo />
          </Link>
        </div>

        <div className="bg-[#FFFFFF] border border-[#CFCFCF] rounded-xl p-6 sm:p-8 shadow-sm">
          <div className="mb-6">
            <h1 className="font-heading text-2xl font-bold text-[#252525]">Create an account</h1>
            <p className="mt-1 text-sm text-[#7D7D7D]">
              Start practicing for your next interview.
            </p>
          </div>

          {error && (
            <div className="mb-5 p-3.5 rounded-lg bg-[#C65B52]/10 border border-[#C65B52]/30 flex items-start gap-2.5 text-[#C65B52]">
              <AlertCircle className="h-4 w-4 mt-0.5 shrink-0" />
              <p className="text-sm font-medium">{error}</p>
            </div>
          )}

          <form className="space-y-4" onSubmit={handleSignup}>
            <div>
              <label className="block text-xs font-semibold text-[#252525] mb-1.5">
                Full Name
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <User className="h-4 w-4 text-[#7D7D7D]" />
                </div>
                <input
                  type="text"
                  required
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  className="w-full pl-9 pr-3 py-2.5 text-sm border border-[#CFCFCF] rounded-lg bg-[#FFFFFF] text-[#252525] placeholder-[#7D7D7D]/60 focus:outline-none focus:ring-2 focus:ring-[#252525]/20 focus:border-[#252525] transition-colors"
                  placeholder="Alex Morgan"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#252525] mb-1.5">
                Email address
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <Mail className="h-4 w-4 text-[#7D7D7D]" />
                </div>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full pl-9 pr-3 py-2.5 text-sm border border-[#CFCFCF] rounded-lg bg-[#FFFFFF] text-[#252525] placeholder-[#7D7D7D]/60 focus:outline-none focus:ring-2 focus:ring-[#252525]/20 focus:border-[#252525] transition-colors"
                  placeholder="you@example.com"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#252525] mb-1.5">
                Password
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <Lock className="h-4 w-4 text-[#7D7D7D]" />
                </div>
                <input
                  type="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full pl-9 pr-3 py-2.5 text-sm border border-[#CFCFCF] rounded-lg bg-[#FFFFFF] text-[#252525] placeholder-[#7D7D7D]/60 focus:outline-none focus:ring-2 focus:ring-[#252525]/20 focus:border-[#252525] transition-colors"
                  placeholder="Minimum 6 characters"
                  minLength={6}
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full py-2.5 px-4 rounded-lg text-sm font-medium text-white bg-[#252525] hover:bg-[#545454] focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-[#252525] transition-colors disabled:opacity-60 cursor-pointer"
            >
              {loading ? 'Creating account...' : 'Create account'}
            </button>
          </form>

          <p className="mt-6 text-center text-sm text-[#7D7D7D]">
            Already have an account?{' '}
            <Link to="/login" className="font-medium text-[#252525] hover:text-[#545454]">
              Sign in
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
};
