import React from 'react';
import { Link } from 'react-router-dom';
import { BrandLogo } from './BrandLogo';

export const Footer: React.FC = () => {
  return (
    <footer className="border-t border-[#CFCFCF] bg-[#FFFFFF]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <BrandLogo size="sm" />
          <span className="text-xs text-[#7D7D7D]">
            Structured mock interviews and answer evaluation.
          </span>
        </div>
        <div className="flex items-center gap-6 text-sm text-[#7D7D7D]">
          <Link to="/privacy" className="hover:text-[#252525] transition-colors">
            Privacy Policy
          </Link>
          <Link to="/terms" className="hover:text-[#252525] transition-colors">
            Terms and Conditions
          </Link>
        </div>
      </div>
    </footer>
  );
};
