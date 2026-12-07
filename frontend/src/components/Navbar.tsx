import React from 'react';
import { Link } from 'react-router-dom';
import { LogOut } from 'lucide-react';
import { BrandLogo } from './BrandLogo';

interface NavbarProps {
  variant?: 'public' | 'app';
  userLabel?: string;
  onSignOut?: () => void;
  showLandingLinks?: boolean;
}

export const Navbar: React.FC<NavbarProps> = ({
  variant = 'public',
  userLabel,
  onSignOut,
  showLandingLinks = false,
}) => {
  return (
    <header className="sticky top-0 z-40 bg-[#FFFFFF] border-b border-[#CFCFCF]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
        <div className="flex items-center gap-8">
          <Link to={variant === 'app' ? '/dashboard' : '/'} className="focus:outline-none">
            <BrandLogo />
          </Link>

          {variant === 'public' && showLandingLinks && (
            <nav className="hidden md:flex items-center gap-6" aria-label="Primary">
              <a
                href="#features"
                className="text-sm font-medium text-[#7D7D7D] hover:text-[#252525] transition-colors"
              >
                Features
              </a>
              <a
                href="#how-it-works"
                className="text-sm font-medium text-[#7D7D7D] hover:text-[#252525] transition-colors"
              >
                How It Works
              </a>
              <a
                href="#evaluation"
                className="text-sm font-medium text-[#7D7D7D] hover:text-[#252525] transition-colors"
              >
                Evaluation
              </a>
            </nav>
          )}
        </div>

        {variant === 'public' ? (
          <div className="flex items-center gap-4">
            <Link
              to="/login"
              className="text-sm font-medium text-[#7D7D7D] hover:text-[#252525] px-2 py-1.5 transition-colors"
            >
              Log in
            </Link>
            <Link
              to="/signup"
              className="inline-flex items-center justify-center bg-[#252525] hover:bg-[#545454] text-white text-sm font-medium px-4 py-2 rounded-lg transition-colors"
            >
              Get Started
            </Link>
          </div>
        ) : (
          <div className="flex items-center gap-4">
            {userLabel && (
              <span className="hidden sm:inline-block text-sm font-medium text-[#7D7D7D] truncate max-w-[220px]">
                {userLabel}
              </span>
            )}
            {onSignOut && (
              <button
                onClick={onSignOut}
                className="inline-flex items-center gap-2 text-sm font-medium text-[#545454] hover:text-[#C65B52] border border-[#CFCFCF] bg-[#FFFFFF] hover:bg-[#F4F4F4] px-3 py-1.5 rounded-lg transition-colors cursor-pointer"
              >
                <LogOut className="h-4 w-4" />
                <span className="hidden sm:inline">Sign out</span>
              </button>
            )}
          </div>
        )}
      </div>
    </header>
  );
};
