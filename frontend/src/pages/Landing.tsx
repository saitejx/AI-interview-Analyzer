import React from 'react';
import { Link } from 'react-router-dom';
import { Bot, Mic, BarChart3, ArrowRight } from 'lucide-react';

export const Landing: React.FC = () => {
  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <nav className="border-b border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16 items-center">
            <div className="flex items-center gap-2">
              <Bot className="h-8 w-8 text-primary" />
              <span className="font-bold text-xl dark:text-white">AI Interviewer</span>
            </div>
            <div className="flex items-center gap-4">
              <Link to="/login" className="text-gray-600 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white font-medium">
                Log in
              </Link>
              <Link to="/signup" className="bg-primary text-white px-4 py-2 rounded-md font-medium hover:bg-brown-dark transition-colors">
                Get Started
              </Link>
            </div>
          </div>
        </div>
      </nav>

      <main>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 pb-20 text-center animate-slide-up">
          <h1 className="text-5xl font-extrabold tracking-tight text-gray-900 dark:text-white sm:text-7xl mb-6">
            Master your next interview with <span className="text-gradient">AI</span>
          </h1>
          <p className="mt-6 text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto mb-10 leading-relaxed">
            Practice realistic interviews tailored to your role. Get instant, actionable feedback on your technical skills, communication, and confidence.
          </p>
          <div className="flex justify-center gap-4">
            <Link to="/signup" className="flex items-center gap-2 bg-primary text-white px-8 py-4 rounded-full font-bold text-lg hover:bg-brown-dark transition-all shadow-lg hover:shadow-2xl hover:-translate-y-1">
              Start Practicing Now
              <ArrowRight className="h-5 w-5" />
            </Link>
          </div>
        </div>

        <div className="bg-cream dark:bg-[#111827] py-24 relative overflow-hidden">
          {/* Decorative background blobs */}
          <div className="absolute top-0 left-1/4 w-96 h-96 bg-brown-med/20 rounded-full blur-3xl -z-10 animate-float" />
          <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-olive/20 rounded-full blur-3xl -z-10 animate-float-delayed" />
          
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <div className="grid md:grid-cols-3 gap-12">
              <div className="text-center animate-slide-up" style={{ animationDelay: '0.1s' }}>
                <div className="mx-auto h-20 w-20 bg-brown-med/10 dark:bg-brown-med/20 rounded-2xl flex items-center justify-center mb-6 text-primary shadow-sm border border-brown-med/20 animate-float">
                  <Bot className="h-10 w-10" />
                </div>
                <h3 className="text-2xl font-bold mb-4 dark:text-white">Smart Questions</h3>
                <p className="text-gray-600 dark:text-gray-400 text-lg leading-relaxed">Dynamically generated questions based on your specific role and experience level.</p>
              </div>
              <div className="text-center animate-slide-up" style={{ animationDelay: '0.2s' }}>
                <div className="mx-auto h-20 w-20 bg-olive/10 dark:bg-olive/20 rounded-2xl flex items-center justify-center mb-6 text-olive shadow-sm border border-olive/20 animate-float-delayed">
                  <Mic className="h-10 w-10" />
                </div>
                <h3 className="text-2xl font-bold mb-4 dark:text-white">Voice Analysis</h3>
                <p className="text-gray-600 dark:text-gray-400 text-lg leading-relaxed">Answer naturally with your voice. We analyze speaking pace, filler words, and confidence.</p>
              </div>
              <div className="text-center animate-slide-up" style={{ animationDelay: '0.3s' }}>
                <div className="mx-auto h-20 w-20 bg-brown-dark/10 dark:bg-brown-dark/20 rounded-2xl flex items-center justify-center mb-6 text-brown-dark shadow-sm border border-brown-dark/20 animate-float">
                  <BarChart3 className="h-10 w-10" />
                </div>
                <h3 className="text-2xl font-bold mb-4 dark:text-white">Detailed Feedback</h3>
                <p className="text-gray-600 dark:text-gray-400 text-lg leading-relaxed">Get a comprehensive scorecard and suggested improved answers to level up your skills.</p>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};
