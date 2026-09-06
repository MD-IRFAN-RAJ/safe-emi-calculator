import React, { useEffect, useState } from 'react';
import { Loader2, ShieldCheck, CheckCircle2 } from 'lucide-react';

interface LoadingAnalysisProps {
  onComplete: () => void;
}

const statusMessages = [
  'Auditing debt capacity under RBI FOIR ceilings...',
  'Stress-testing household budget against -15% income shock...',
  'Calculating All-in APR with amortized fee schedules...',
  'Compiling Pre-Sanction Negotiation Memorandum...',
];

export const LoadingAnalysis: React.FC<LoadingAnalysisProps> = ({ onComplete }) => {
  const [currentStatusIndex, setCurrentStatusIndex] = useState(0);

  useEffect(() => {
    const statusInterval = setInterval(() => {
      setCurrentStatusIndex((prev) => (prev < statusMessages.length - 1 ? prev + 1 : prev));
    }, 450);

    const totalTimer = setTimeout(() => {
      onComplete();
    }, 2000);

    return () => {
      clearInterval(statusInterval);
      clearTimeout(totalTimer);
    };
  }, [onComplete]);

  return (
    <div className="flex flex-col items-center justify-center min-h-[420px] px-6 py-12 text-center">
      <div className="relative mb-6">
        <div className="w-20 h-20 rounded-2xl bg-primary-container/10 border-2 border-primary-container/30 flex items-center justify-center text-primary-container shadow-xl">
          <ShieldCheck className="w-10 h-10 text-primary-container animate-pulse" />
        </div>
        <div className="absolute -bottom-2 -right-2 w-8 h-8 rounded-full bg-surface-container-lowest border border-surface-container shadow-md flex items-center justify-center text-primary-container">
          <Loader2 className="w-4 h-4 animate-spin text-primary-container" />
        </div>
      </div>

      <h2 className="text-xl font-bold text-on-surface mb-2">
        Analyzing Financial Profile...
      </h2>
      <p className="text-xs text-on-surface-variant max-w-[320px] mb-8">
        Evaluating sovereign debt parameters without cloud storage or third-party tracking.
      </p>

      {/* Progress step indicators */}
      <div className="w-full max-w-[340px] space-y-2.5 text-left">
        {statusMessages.map((msg, index) => {
          const isDone = index < currentStatusIndex;
          const isCurrent = index === currentStatusIndex;

          return (
            <div
              key={msg}
              className={`flex items-center gap-3 p-2.5 rounded-xl border text-xs transition-all duration-300 ${
                isCurrent
                  ? 'bg-surface-container-lowest border-primary-container/40 text-on-surface shadow-sm'
                  : isDone
                  ? 'bg-emerald-50/60 border-emerald-200/60 text-emerald-800'
                  : 'bg-transparent border-transparent text-on-surface-variant/40'
              }`}
            >
              {isDone ? (
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
              ) : isCurrent ? (
                <Loader2 className="w-4 h-4 text-primary-container animate-spin shrink-0" />
              ) : (
                <div className="w-4 h-4 rounded-full border border-dashed border-outline-variant/60 shrink-0" />
              )}
              <span className={`truncate ${isCurrent ? 'font-semibold' : ''}`}>{msg}</span>
            </div>
          );
        })}
      </div>
    </div>
  );
};
