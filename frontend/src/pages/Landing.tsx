import React from 'react';
import { Link } from 'react-router-dom';
import { Bot, Mic, BarChart3, ArrowRight } from 'lucide-react';

export const Landing: React.FC = () => {
  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 flex flex-col">
      <nav className="border-b border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16 items-center">
            <Link to="/" className="flex items-center gap-2">
              <Bot className="h-7 w-7 text-primary" />
              <span className="font-bold text-xl dark:text-white">Interview Analyzer</span>
            </Link>
            <div className="flex items-center gap-4">
              <Link
                to="/login"
                className="text-gray-600 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white font-medium"
              >
                Log in
              </Link>
              <Link
                to="/signup"
                className="bg-primary text-white px-4 py-2 rounded-md font-medium hover:bg-brown-dark transition-colors"
              >
                Get Started
              </Link>
            </div>
          </div>
        </div>
      </nav>

      <main className="flex-1">
        <section className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 pb-16 text-center">
          <h1 className="text-4xl font-extrabold tracking-tight text-gray-900 dark:text-white sm:text-6xl mb-6">
            Structured mock interviews with instant answer scoring
          </h1>
          <p className="mt-4 text-lg text-gray-600 dark:text-gray-300 max-w-2xl mx-auto mb-10 leading-relaxed">
            Choose a target role and experience level, record your spoken answers in real time, and review a breakdown of technical accuracy, communication clarity, and suggested improvements.
          </p>
          <div className="flex justify-center gap-4">
            <Link
              to="/signup"
              className="inline-flex items-center gap-2 bg-primary text-white px-6 py-3.5 rounded-md font-semibold text-base hover:bg-brown-dark transition-colors shadow-sm"
            >
              Start a Practice Session
              <ArrowRight className="h-5 w-5" />
            </Link>
            <Link
              to="/login"
              className="inline-flex items-center gap-2 border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-800 dark:text-gray-200 px-6 py-3.5 rounded-md font-semibold text-base hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors"
            >
              Sign In
            </Link>
          </div>
        </section>

        <section className="bg-cream dark:bg-[#111827] py-20 border-t border-gray-200 dark:border-gray-800">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid md:grid-cols-3 gap-10">
              <div className="bg-white/70 dark:bg-gray-800/70 border border-gray-200 dark:border-gray-700 rounded-lg p-8">
                <div className="h-12 w-12 bg-brown-med/10 dark:bg-brown-med/20 rounded-lg flex items-center justify-center mb-5 text-primary border border-brown-med/20">
                  <Bot className="h-6 w-6" />
                </div>
                <h2 className="text-xl font-bold mb-3 dark:text-white">Role-Specific Questions</h2>
                <p className="text-gray-600 dark:text-gray-400 text-base leading-relaxed">
                  Questions are generated for the exact job title and seniority level you enter before each session.
                </p>
              </div>
              <div className="bg-white/70 dark:bg-gray-800/70 border border-gray-200 dark:border-gray-700 rounded-lg p-8">
                <div className="h-12 w-12 bg-olive/10 dark:bg-olive/20 rounded-lg flex items-center justify-center mb-5 text-olive border border-olive/20">
                  <Mic className="h-6 w-6" />
                </div>
                <h2 className="text-xl font-bold mb-3 dark:text-white">Real-Time Transcription</h2>
                <p className="text-gray-600 dark:text-gray-400 text-base leading-relaxed">
                  Speak your answers using your microphone with live browser transcription, or type responses if mic access is unavailable.
                </p>
              </div>
              <div className="bg-white/70 dark:bg-gray-800/70 border border-gray-200 dark:border-gray-700 rounded-lg p-8">
                <div className="h-12 w-12 bg-brown-dark/10 dark:bg-brown-dark/20 rounded-lg flex items-center justify-center mb-5 text-brown-dark dark:text-cream border border-brown-dark/20">
                  <BarChart3 className="h-6 w-6" />
                </div>
                <h2 className="text-xl font-bold mb-3 dark:text-white">Question-by-Question Review</h2>
                <p className="text-gray-600 dark:text-gray-400 text-base leading-relaxed">
                  See scores for technical knowledge, communication, and confidence alongside strengths, gaps, and a revised sample answer.
                </p>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row justify-between items-center gap-4 text-sm text-gray-500 dark:text-gray-400">
          <span>Interview Analyzer</span>
          <div className="flex items-center gap-6">
            <Link to="/privacy" className="hover:text-gray-900 dark:hover:text-white transition-colors">
              Privacy Policy
            </Link>
            <Link to="/terms" className="hover:text-gray-900 dark:hover:text-white transition-colors">
              Terms and Conditions
            </Link>
          </div>
        </div>
      </footer>
    </div>
  );
};
