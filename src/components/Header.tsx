import React, { useState } from 'react';
import {
  ShieldCheck,
  Lock,
  Menu,
  X,
  FileSpreadsheet,
  RotateCcw,
  Sliders,
  CreditCard,
  Landmark,
} from 'lucide-react';

interface HeaderProps {
  onNavigateStep?: (step: number) => void;
  onViewChange?: (view: 'wizard' | 'results') => void;
  onReset?: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  onNavigateStep,
  onViewChange,
  onReset,
}) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const handleStepClick = (step: number) => {
    setIsMenuOpen(false);
    if (onViewChange) onViewChange('wizard');
    if (onNavigateStep) onNavigateStep(step);
  };

  const handleResultsClick = () => {
    setIsMenuOpen(false);
    if (onViewChange) onViewChange('results');
  };

  const handleResetClick = () => {
    setIsMenuOpen(false);
    if (onReset) onReset();
  };

  return (
    <header className="sticky top-0 w-full z-50 bg-surface/95 backdrop-blur-xl border-b border-surface-container/80 shadow-xs pt-safe no-print transition-all">
      <div className="min-h-[58px] sm:min-h-[64px] px-3 sm:px-4 py-2 flex items-center justify-between gap-2">
        {/* Left Branding Group */}
        <div className="flex items-center gap-2.5 min-w-0">
          <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-primary-container/10 border border-primary-container/20 flex items-center justify-center text-primary-container shadow-inner shrink-0">
            <ShieldCheck className="w-5 h-5 text-primary-container" />
          </div>

          <div className="min-w-0">
            <div className="flex items-center gap-1.5 flex-wrap">
              <span className="font-sans text-sm sm:text-base font-extrabold text-on-surface tracking-tight truncate">
                Borrower Copilot
              </span>
              <span className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded-full bg-emerald-100 text-emerald-800 text-[10px] font-bold tracking-wide uppercase shrink-0">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-600 animate-pulse" />
                RBI Compliant
              </span>
            </div>
            <p className="text-[10px] sm:text-[11px] text-on-surface-variant flex items-center gap-1 font-medium truncate mt-0.5">
              <Lock className="w-2.5 h-2.5 text-primary-container shrink-0" />
              <span>100% Private</span>
              <span className="text-outline-variant">•</span>
              <span className="hidden xs:inline">Zero Data Stored</span>
              <span className="xs:hidden">No Storage</span>
            </p>
          </div>
        </div>

        {/* Right Action & Menu Group */}
        <div className="flex items-center gap-1.5 shrink-0">
          <span className="hidden sm:inline-flex px-2 py-0.5 rounded-md bg-surface-container border border-surface-container-high text-[10px] font-semibold text-primary-container">
            v2.4 Sovereign
          </span>

          {/* Mobile Menu Toggle Button */}
          <button
            type="button"
            onClick={() => setIsMenuOpen((prev) => !prev)}
            aria-label="Toggle Navigation Menu"
            className="w-9 h-9 rounded-xl bg-surface-container hover:bg-surface-container-high active:scale-95 border border-surface-container-high/80 flex items-center justify-center text-on-surface transition-all cursor-pointer shadow-xs"
          >
            {isMenuOpen ? (
              <X className="w-4 h-4 text-on-surface" />
            ) : (
              <Menu className="w-4 h-4 text-on-surface" />
            )}
          </button>
        </div>
      </div>

      {/* Responsive Dropdown Menu Drawer */}
      {isMenuOpen && (
        <div className="w-full bg-surface border-b border-surface-container shadow-xl px-4 py-3 animate-fade-in divide-y divide-surface-container">
          <div className="pb-2.5 space-y-1">
            <span className="text-[10px] uppercase font-bold text-on-surface-variant tracking-wider px-2 block mb-1">
              Quick Navigation
            </span>

            <button
              type="button"
              onClick={() => handleStepClick(1)}
              className="w-full flex items-center gap-2.5 px-3 py-2 rounded-xl text-xs font-semibold text-on-surface hover:bg-surface-container-low transition-colors text-left cursor-pointer"
            >
              <Sliders className="w-3.5 h-3.5 text-primary-container" />
              <span>Step 1: Household Cashflow</span>
            </button>

            <button
              type="button"
              onClick={() => handleStepClick(2)}
              className="w-full flex items-center gap-2.5 px-3 py-2 rounded-xl text-xs font-semibold text-on-surface hover:bg-surface-container-low transition-colors text-left cursor-pointer"
            >
              <CreditCard className="w-3.5 h-3.5 text-primary-container" />
              <span>Step 2: Existing Debt Obligations</span>
            </button>

            <button
              type="button"
              onClick={() => handleStepClick(3)}
              className="w-full flex items-center gap-2.5 px-3 py-2 rounded-xl text-xs font-semibold text-on-surface hover:bg-surface-container-low transition-colors text-left cursor-pointer"
            >
              <Landmark className="w-3.5 h-3.5 text-primary-container" />
              <span>Step 3: Target Facility &amp; Credit Tier</span>
            </button>

            <button
              type="button"
              onClick={handleResultsClick}
              className="w-full flex items-center gap-2.5 px-3 py-2 rounded-xl text-xs font-bold text-emerald-900 bg-emerald-50/60 hover:bg-emerald-100/70 border border-emerald-200/60 transition-colors text-left cursor-pointer"
            >
              <FileSpreadsheet className="w-3.5 h-3.5 text-emerald-700" />
              <span>View Audit Verdict &amp; Negotiation Dossier</span>
            </button>
          </div>

          <div className="pt-2.5 pb-1 flex items-center justify-between text-xs px-2">
            <button
              type="button"
              onClick={handleResetClick}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-rose-700 hover:text-rose-800 transition-colors cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Reset Profile Inputs</span>
            </button>

            <span className="text-[10px] text-on-surface-variant font-mono">
              Client-Side Audit
            </span>
          </div>
        </div>
      )}
    </header>
  );
};
