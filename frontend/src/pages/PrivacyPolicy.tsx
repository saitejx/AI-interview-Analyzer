import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { Navbar } from '../components/Navbar';
import { Footer } from '../components/Footer';

export const PrivacyPolicy: React.FC = () => {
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
            Privacy Policy
          </h1>
          <p className="text-xs text-[#7D7D7D] mb-8">Last updated: December 7, 2026</p>

          <div className="space-y-7 text-[#7D7D7D] leading-relaxed text-sm sm:text-[15px]">
            <section>
              <h2 className="font-heading text-[17px] font-semibold text-[#252525] mb-2">
                1. Information We Collect
              </h2>
              <p>
                When you create an account, we collect your name, email address, and authentication credentials managed through Supabase. During mock interview sessions, we collect the target role, experience level, generated questions, your transcribed or typed answers, and the resulting evaluation scores and feedback.
              </p>
            </section>

            <section>
              <h2 className="font-heading text-[17px] font-semibold text-[#252525] mb-2">
                2. Voice and Microphone Data
              </h2>
              <p>
                Voice input is transcribed in real time using your browser's Web Speech API. We do not store raw audio recordings on our servers; only the resulting text transcript of your answer is submitted for evaluation and saved to your interview history.
              </p>
            </section>

            <section>
              <h2 className="font-heading text-[17px] font-semibold text-[#252525] mb-2">
                3. How We Use Your Data
              </h2>
              <p>
                Your interview prompts and answer transcripts are sent to our backend evaluation service to generate technical, communication, and confidence scores along with improvement suggestions. We use your account information solely to authenticate you and display your past interview sessions on your dashboard.
              </p>
            </section>

            <section>
              <h2 className="font-heading text-[17px] font-semibold text-[#252525] mb-2">
                4. Data Retention and Deletion
              </h2>
              <p>
                Your interview records remain in your account until you delete them. You can delete any individual interview session directly from your dashboard at any time, which removes its questions, transcripts, and evaluation results from our database.
              </p>
            </section>

            <section>
              <h2 className="font-heading text-[17px] font-semibold text-[#252525] mb-2">
                5. Third-Party Services
              </h2>
              <p>
                We rely on Supabase for user authentication and database storage, and third-party language model inference providers to generate interview questions and evaluate responses. These providers process your session text only as needed to return results.
              </p>
            </section>

            <section>
              <h2 className="font-heading text-[17px] font-semibold text-[#252525] mb-2">
                6. Contact
              </h2>
              <p>
                If you have questions about this Privacy Policy or want to request full account deletion, please contact the site administrator through your account support channel.
              </p>
            </section>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};
