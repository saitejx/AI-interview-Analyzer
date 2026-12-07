import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { Navbar } from '../components/Navbar';
import { Footer } from '../components/Footer';

export const Terms: React.FC = () => {
  return (
    <div className="min-h-screen bg-[#F4F4F4] text-[#252525] flex flex-col">
      <Navbar variant="public" />

      <main className="flex-1 max-w-3xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <Link
          to="/"
          className="inline-flex items-center gap-1.5 text-sm font-medium text-[#7D7D7D] hover:text-[#252525] mb-6 transition-colors"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Home
        </Link>

        <div className="bg-[#FFFFFF] border border-[#CFCFCF] rounded-xl p-6 sm:p-10">
          <h1 className="font-heading text-3xl font-bold tracking-tight text-[#252525] mb-2">
            Terms and Conditions
          </h1>
          <p className="text-xs text-[#7D7D7D] mb-8">Last updated: December 7, 2026</p>

          <div className="space-y-7 text-[#7D7D7D] leading-relaxed text-sm sm:text-[15px]">
            <section>
              <h2 className="font-heading text-[17px] font-semibold text-[#252525] mb-2">
                1. Acceptance of Terms
              </h2>
              <p>
                By accessing or using Interview Analyzer, you agree to be bound by these Terms and Conditions. If you do not agree to these terms, do not use the service.
              </p>
            </section>

            <section>
              <h2 className="font-heading text-[17px] font-semibold text-[#252525] mb-2">
                2. Purpose of the Service
              </h2>
              <p>
                Interview Analyzer provides simulated mock interviews, speech-to-text transcription, and automated answer evaluations for practice and educational purposes only. Scores, critiques, and suggested answers are automated estimates and do not guarantee hiring outcomes or represent the standards of any specific employer.
              </p>
            </section>

            <section>
              <h2 className="font-heading text-[17px] font-semibold text-[#252525] mb-2">
                3. User Accounts
              </h2>
              <p>
                You are responsible for maintaining the confidentiality of your account credentials and for all activity under your account. You agree to provide accurate registration information and notify us of any unauthorized access.
              </p>
            </section>

            <section>
              <h2 className="font-heading text-[17px] font-semibold text-[#252525] mb-2">
                4. Acceptable Use
              </h2>
              <p>
                You agree not to misuse the platform, attempt to bypass authentication or rate limits, submit unlawful or harmful content, or use automated scripts to scrape or overload the service.
              </p>
            </section>

            <section>
              <h2 className="font-heading text-[17px] font-semibold text-[#252525] mb-2">
                5. Intellectual Property
              </h2>
              <p>
                You retain ownership of the interview answers you speak or write. You grant us a limited license to process your transcripts solely to deliver question generation, evaluation, and session history features.
              </p>
            </section>

            <section>
              <h2 className="font-heading text-[17px] font-semibold text-[#252525] mb-2">
                6. Disclaimer of Warranties
              </h2>
              <p>
                The service is provided on an "as is" and "as available" basis without warranties of any kind, express or implied, including accuracy of automated evaluations or uninterrupted availability of speech recognition in all browsers.
              </p>
            </section>

            <section>
              <h2 className="font-heading text-[17px] font-semibold text-[#252525] mb-2">
                7. Changes to Terms
              </h2>
              <p>
                We may update these Terms and Conditions from time to time. Continued use of the service after changes are posted constitutes acceptance of the revised terms.
              </p>
            </section>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};
