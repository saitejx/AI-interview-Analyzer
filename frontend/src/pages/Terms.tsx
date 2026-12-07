import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, Bot } from 'lucide-react';

export const Terms: React.FC = () => {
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
        <h1 className="text-3xl font-bold tracking-tight mb-2">Terms and Conditions</h1>
        <p className="text-sm text-gray-500 dark:text-gray-400 mb-8">Last updated: December 7, 2026</p>

        <div className="space-y-8 text-gray-700 dark:text-gray-300 leading-relaxed text-sm sm:text-base">
          <section>
            <h2 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">1. Acceptance of Terms</h2>
            <p>
              By accessing or using Interview Analyzer, you agree to be bound by these Terms and Conditions. If you do not agree to these terms, do not use the service.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">2. Purpose of the Service</h2>
            <p>
              Interview Analyzer provides simulated mock interviews, speech-to-text transcription, and automated answer evaluations for practice and educational purposes only. Scores, critiques, and suggested answers are automated estimates and do not guarantee hiring outcomes or represent the standards of any specific employer.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">3. User Accounts</h2>
            <p>
              You are responsible for maintaining the confidentiality of your account credentials and for all activity under your account. You agree to provide accurate registration information and notify us of any unauthorized access.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">4. Acceptable Use</h2>
            <p>
              You agree not to misuse the platform, attempt to bypass authentication or rate limits, submit unlawful or harmful content, or use automated scripts to scrape or overload the service.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">5. Intellectual Property</h2>
            <p>
              You retain ownership of the interview answers you speak or write. You grant us a limited license to process your transcripts solely to deliver question generation, evaluation, and session history features.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">6. Disclaimer of Warranties</h2>
            <p>
              The service is provided on an "as is" and "as available" basis without warranties of any kind, express or implied, including accuracy of automated evaluations or uninterrupted availability of speech recognition in all browsers.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">7. Changes to Terms</h2>
            <p>
              We may update these Terms and Conditions from time to time. Continued use of the service after changes are posted constitutes acceptance of the revised terms.
            </p>
          </section>
        </div>
      </main>

      <footer className="border-t border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 py-6">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row justify-between items-center gap-4 text-sm text-gray-500 dark:text-gray-400">
          <span>Interview Analyzer</span>
          <div className="flex items-center gap-6">
            <Link to="/privacy" className="hover:text-gray-900 dark:hover:text-white">Privacy Policy</Link>
            <Link to="/terms" className="text-gray-900 dark:text-white font-medium">Terms and Conditions</Link>
          </div>
        </div>
      </footer>
    </div>
  );
};
