import React from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Briefcase,
  Mic,
  BarChart3,
  CheckCircle2,
  MessageSquare,
  Target,
  ShieldCheck,
  TrendingUp,
} from 'lucide-react';
import { Navbar } from '../components/Navbar';
import { Footer } from '../components/Footer';

const FEATURES = [
  {
    icon: Briefcase,
    title: 'Role-Specific Questions',
    description:
      'Interview questions tailored to the target role and experience level, from Junior to Senior.',
  },
  {
    icon: Mic,
    title: 'Real-Time Transcription',
    description:
      'Convert spoken answers into readable text as you speak, with seamless text fallback if microphone access is unavailable.',
  },
  {
    icon: BarChart3,
    title: 'Detailed Performance Analysis',
    description:
      'Evaluate technical accuracy, communication, confidence, and specific areas for improvement after every session.',
  },
];

const STEPS = [
  {
    step: '01',
    title: 'Choose your target role',
    description:
      'Select your job title, experience level, and the number of questions for your practice session.',
  },
  {
    step: '02',
    title: 'Answer interview questions',
    description:
      'Speak naturally in a focused interview room while your response is transcribed in real time.',
  },
  {
    step: '03',
    title: 'Receive detailed feedback',
    description:
      'Review your overall score, strengths, weaknesses, and structured sample answers for each question.',
  },
];

const EVALUATION_CRITERIA = [
  {
    icon: CheckCircle2,
    label: 'Technical knowledge',
    detail: 'Depth, accuracy, and practical grasp of role-specific concepts.',
  },
  {
    icon: MessageSquare,
    label: 'Communication clarity',
    detail: 'Structure, pacing, and how clearly ideas are articulated.',
  },
  {
    icon: Target,
    label: 'Answer relevance',
    detail: 'Directness and alignment with what the question actually asks.',
  },
  {
    icon: ShieldCheck,
    label: 'Confidence',
    detail: 'Decisiveness and composure reflected in your phrasing and delivery.',
  },
  {
    icon: TrendingUp,
    label: 'Areas for improvement',
    detail: 'Actionable gaps and concrete, revised answer structures to study.',
  },
];

export const Landing: React.FC = () => {
  return (
    <div className="min-h-screen bg-[#F4F4F4] text-[#252525] flex flex-col">
      <Navbar variant="public" showLandingLinks />

      <main className="flex-1">
        {/* Hero Section */}
        <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-14 pb-20 lg:pt-20 lg:pb-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
            <div className="lg:col-span-6">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-[#EBEBEB] border border-[#CFCFCF] text-xs font-semibold text-[#252525] mb-6">
                Structured Mock Interview Workspace
              </div>

              <h1 className="font-heading text-[38px] leading-[1.1] sm:text-[52px] lg:text-[56px] font-bold tracking-tight text-[#252525] mb-5">
                Practice smarter. Interview better.
              </h1>

              <p className="text-base sm:text-lg text-[#7D7D7D] leading-relaxed max-w-xl mb-8">
                Run realistic, role-specific mock interviews with live voice transcription and receive structured scoring on technical accuracy, communication clarity, and confidence.
              </p>

              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
                <Link
                  to="/signup"
                  className="inline-flex items-center justify-center gap-2 bg-[#252525] hover:bg-[#545454] text-white font-medium text-sm sm:text-base px-5 py-3 rounded-lg transition-colors"
                >
                  Start a Mock Interview
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <a
                  href="#features"
                  className="inline-flex items-center justify-center bg-[#FFFFFF] hover:bg-[#EBEBEB] text-[#252525] border border-[#CFCFCF] font-medium text-sm sm:text-base px-5 py-3 rounded-lg transition-colors"
                >
                  Explore Features
                </a>
              </div>
            </div>

            {/* Product Interface Preview */}
            <div className="lg:col-span-6">
              <div className="bg-[#FFFFFF] border border-[#CFCFCF] rounded-xl shadow-sm overflow-hidden">
                {/* Preview Header */}
                <div className="px-5 py-3.5 border-b border-[#CFCFCF] bg-[#F4F4F4]/60 flex items-center justify-between gap-3">
                  <div className="flex items-center gap-2.5 min-w-0">
                    <span className="text-xs font-semibold px-2.5 py-1 rounded-md bg-[#EBEBEB] text-[#252525] border border-[#CFCFCF] shrink-0">
                      Senior Frontend Engineer
                    </span>
                    <span className="text-xs text-[#7D7D7D] truncate">Mock Session</span>
                  </div>
                  <span className="text-xs font-medium text-[#7D7D7D] shrink-0">
                    Question 2 of 5
                  </span>
                </div>

                {/* Progress Bar */}
                <div className="h-1 bg-[#EBEBEB] w-full">
                  <div className="h-full bg-[#252525] w-2/5" />
                </div>

                {/* Active Question & Live Transcript */}
                <div className="p-5 sm:p-6 space-y-5">
                  <div>
                    <p className="text-[12px] font-semibold uppercase tracking-wider text-[#7D7D7D] mb-1.5">
                      Question 2
                    </p>
                    <p className="font-heading text-base sm:text-lg font-semibold text-[#252525] leading-snug">
                      How do you diagnose and prevent memory leaks in a long-running React application?
                    </p>
                  </div>

                  {/* Recording Status + Live Transcript */}
                  <div className="bg-[#F4F4F4] border border-[#CFCFCF] rounded-lg p-4 space-y-3">
                    <div className="flex items-center justify-between">
                      <div className="inline-flex items-center gap-2">
                        <span className="h-2 w-2 rounded-full bg-[#252525]" />
                        <span className="text-xs font-semibold text-[#252525]">
                          Recording &amp; Transcribing
                        </span>
                      </div>
                      <span className="text-xs font-mono text-[#7D7D7D]">01:14</span>
                    </div>
                    <p className="text-sm text-[#252525] leading-relaxed">
                      "I start by checking Chrome DevTools heap snapshots across repeated mount and unmount cycles. Common culprits are uncleaned event listeners, stale closures in timers, and unsubscribed WebSocket connections inside useEffect..."
                    </p>
                  </div>

                  {/* Evaluation Summary Strip */}
                  <div className="border-t border-[#CFCFCF] pt-4 flex flex-wrap items-center justify-between gap-4">
                    <div className="flex items-center gap-2.5">
                      <span className="text-xs font-medium text-[#7D7D7D]">Session Score</span>
                      <span className="font-heading text-lg font-bold text-[#252525]">
                        86<span className="text-xs font-normal text-[#7D7D7D]">/100</span>
                      </span>
                    </div>
                    <div className="flex items-center gap-4 text-xs">
                      <div>
                        <span className="text-[#7D7D7D]">Technical </span>
                        <span className="font-semibold text-[#252525]">88</span>
                      </div>
                      <div>
                        <span className="text-[#7D7D7D]">Clarity </span>
                        <span className="font-semibold text-[#252525]">84</span>
                      </div>
                      <div>
                        <span className="text-[#7D7D7D]">Confidence </span>
                        <span className="font-semibold text-[#252525]">86</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Feature Section */}
        <section id="features" className="border-t border-[#CFCFCF] bg-[#FFFFFF] py-16 sm:py-20">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-2xl mb-12">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#252525] mb-2">
                Core Capabilities
              </p>
              <h2 className="font-heading text-[28px] sm:text-[34px] font-bold tracking-tight text-[#252525] mb-3">
                Focused tools for serious preparation
              </h2>
              <p className="text-sm sm:text-base text-[#7D7D7D] leading-relaxed">
                Every part of the workflow is built to mirror real interview conditions and give you concrete feedback you can act on.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {FEATURES.map((feature) => {
                const Icon = feature.icon;
                return (
                  <div
                    key={feature.title}
                    className="bg-[#F4F4F4]/50 border border-[#CFCFCF] hover:border-[#252525]/40 rounded-xl p-6 transition-colors"
                  >
                    <div className="h-10 w-10 rounded-lg bg-[#EBEBEB] border border-[#CFCFCF] flex items-center justify-center text-[#252525] mb-5">
                      <Icon className="h-5 w-5" />
                    </div>
                    <h3 className="font-heading text-[18px] font-semibold text-[#252525] mb-2">
                      {feature.title}
                    </h3>
                    <p className="text-sm text-[#7D7D7D] leading-relaxed">
                      {feature.description}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* How It Works */}
        <section id="how-it-works" className="border-t border-[#CFCFCF] bg-[#F4F4F4] py-16 sm:py-20">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-2xl mb-12">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#252525] mb-2">
                Workflow
              </p>
              <h2 className="font-heading text-[28px] sm:text-[34px] font-bold tracking-tight text-[#252525]">
                How it works
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {STEPS.map((item) => (
                <div
                  key={item.step}
                  className="bg-[#FFFFFF] border border-[#CFCFCF] rounded-xl p-6 flex flex-col"
                >
                  <span className="font-mono text-xs font-semibold text-[#252525] bg-[#EBEBEB] border border-[#CFCFCF] rounded-md px-2.5 py-1 self-start mb-5">
                    Step {item.step}
                  </span>
                  <h3 className="font-heading text-[18px] font-semibold text-[#252525] mb-2">
                    {item.title}
                  </h3>
                  <p className="text-sm text-[#7D7D7D] leading-relaxed">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* What Gets Evaluated */}
        <section id="evaluation" className="border-t border-[#CFCFCF] bg-[#FFFFFF] py-16 sm:py-20">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
              <div className="lg:col-span-5">
                <p className="text-xs font-semibold uppercase tracking-wider text-[#252525] mb-2">
                  Evaluation Rubric
                </p>
                <h2 className="font-heading text-[28px] sm:text-[34px] font-bold tracking-tight text-[#252525] mb-4">
                  What gets evaluated
                </h2>
                <p className="text-sm sm:text-base text-[#7D7D7D] leading-relaxed">
                  Each completed session is scored across five dimensions so you can pinpoint whether to work on technical depth, clarity, or structure.
                </p>
              </div>

              <div className="lg:col-span-7 bg-[#F4F4F4]/50 border border-[#CFCFCF] rounded-xl divide-y divide-[#CFCFCF]">
                {EVALUATION_CRITERIA.map((criterion) => {
                  const Icon = criterion.icon;
                  return (
                    <div key={criterion.label} className="p-4 sm:p-5 flex items-start gap-4">
                      <div className="h-9 w-9 rounded-lg bg-[#FFFFFF] border border-[#CFCFCF] flex items-center justify-center text-[#252525] shrink-0 mt-0.5">
                        <Icon className="h-4 w-4" />
                      </div>
                      <div>
                        <h3 className="font-heading text-[16px] font-semibold text-[#252525]">
                          {criterion.label}
                        </h3>
                        <p className="text-sm text-[#7D7D7D] mt-0.5 leading-relaxed">
                          {criterion.detail}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </section>

        {/* Final CTA */}
        <section className="border-t border-[#CFCFCF] bg-[#F4F4F4] py-16 sm:py-20">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="bg-[#FFFFFF] border border-[#CFCFCF] rounded-xl p-8 sm:p-10 flex flex-col md:flex-row md:items-center md:justify-between gap-6">
              <div className="max-w-xl">
                <h2 className="font-heading text-[26px] sm:text-[32px] font-bold tracking-tight text-[#252525] mb-2">
                  Prepare for your next interview with structured feedback.
                </h2>
                <p className="text-sm sm:text-base text-[#7D7D7D]">
                  Create an account and run your first role-specific mock interview in minutes.
                </p>
              </div>
              <div className="shrink-0">
                <Link
                  to="/signup"
                  className="inline-flex items-center justify-center gap-2 bg-[#252525] hover:bg-[#545454] text-white font-medium text-sm sm:text-base px-6 py-3 rounded-lg transition-colors w-full md:w-auto"
                >
                  Start a Mock Interview
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};
