import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, Bot } from 'lucide-react';

export const PrivacyPolicy: React.FC = () => {
  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 text-gray-900 dark:text-gray-100 flex flex-col">
      <nav className="border-b border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16 items-center">
            <Link to="/" className="flex items-center gap-2">
              <Bot className="h-7 w-7 text-primary" />
              <span className="font-bold text-lg dark:text-white">Interview Analyzer</span>
            </Link>
            <Link
              to="/"
              className="flex items-center gap-1.5 text-sm font-medium text-gray-600 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white"
            >
              <ArrowLeft className="h-4 w-4" />
              Back to Home
            </Link>
          </div>
        </div>
      </nav>

      <main className="flex-1 max-w-4xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <h1 className="text-3xl font-bold tracking-tight mb-2">Privacy Policy</h1>
        <p className="text-sm text-gray-500 dark:text-gray-400 mb-8">Last updated: December 7, 2026</p>

        <div className="space-y-8 text-gray-700 dark:text-gray-300 leading-relaxed text-sm sm:text-base">
          <section>
            <h2 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">1. Information We Collect</h2>
            <p>
              When you create an account, we collect your name, email address, and authentication credentials managed through Supabase. During mock interview sessions, we collect the target role, experience level, generated questions, your transcribed or typed answers, and the resulting evaluation scores and feedback.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">2. Voice and Microphone Data</h2>
            <p>
              Voice input is transcribed in real time using your browser's Web Speech API. We do not store raw audio recordings on our servers; only the resulting text transcript of your answer is submitted for evaluation and saved to your interview history.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">3. How We Use Your Data</h2>
            <p>
              Your interview prompts and answer transcripts are sent to our backend evaluation service to generate technical, communication, and confidence scores along with improvement suggestions. We use your account information solely to authenticate you and display your past interview sessions on your dashboard.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">4. Data Retention and Deletion</h2>
            <p>
              Your interview records remain in your account until you delete them. You can delete any individual interview session directly from your dashboard at any time, which removes its questions, transcripts, and evaluation results from our database.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">5. Third-Party Services</h2>
            <p>
              We rely on Supabase for user authentication and database storage, and third-party language model inference providers to generate interview questions and evaluate responses. These providers process your session text only as needed to return results.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">6. Contact</h2>
            <p>
              If you have questions about this Privacy Policy or want to request full account deletion, please contact the site administrator through your account support channel.
            </p>
          </section>
        </div>
      </main>

      <footer className="border-t border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 py-6">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row justify-between items-center gap-4 text-sm text-gray-500 dark:text-gray-400">
          <span>Interview Analyzer</span>
          <div className="flex items-center gap-6">
            <Link to="/privacy" className="text-gray-900 dark:text-white font-medium">Privacy Policy</Link>
            <Link to="/terms" className="hover:text-gray-900 dark:hover:text-white">Terms and Conditions</Link>
          </div>
        </div>
      </footer>
    </div>
  );
};
