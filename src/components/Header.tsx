import React from 'react';
import { ShieldCheck, Lock } from 'lucide-react';

export const Header: React.FC = () => {
  return (
    <header className="sticky top-0 w-full z-50 bg-surface/90 backdrop-blur-xl border-b border-surface-container/60 shadow-sm pt-safe">
      <div className="h-16 px-gutter-mobile flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-primary-container/10 border border-primary-container/20 flex items-center justify-center text-primary-container shadow-inner">
            <ShieldCheck className="w-5 h-5 text-primary-container" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="font-sans text-base font-bold text-on-surface leading-tight">
                Borrower Copilot
              </h1>
              <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800 text-[11px] font-semibold tracking-wide">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-600 animate-pulse" />
                RBI Compliant
              </span>
            </div>
            <p className="text-[11px] text-on-surface-variant flex items-center gap-1 font-medium">
              <Lock className="w-3 h-3 text-primary-container" />
              100% Private • No Login • Zero Data Stored
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <div className="px-2.5 py-1 rounded-lg bg-surface-container border border-surface-container-high text-[11px] font-semibold text-primary-container">
            v2.4 Sovereign
          </div>
        </div>
      </div>
    </header>
  );
};
