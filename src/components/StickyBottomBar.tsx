import React from 'react';
import type { EvaluationResult } from '../utils/financialEngine';
import { formatINR } from '../utils/financialEngine';
import { Printer, ArrowRight } from 'lucide-react';

interface StickyBottomBarProps {
  evalResult: EvaluationResult;
  isResultsView: boolean;
  onActionClick: () => void;
}

export const StickyBottomBar: React.FC<StickyBottomBarProps> = ({
  evalResult,
  isResultsView,
  onActionClick,
}) => {
  const { requestedLoanEmi, verdict } = evalResult;

  let badgeBg = 'bg-emerald-100 text-emerald-800';
  let badgeLabel = 'Safe Cushion';

  if (verdict === 'DO_NOT_BORROW') {
    badgeBg = 'bg-rose-100 text-rose-800';
    badgeLabel = 'Over-leveraged';
  } else if (verdict === 'BORROW_LESS') {
    badgeBg = 'bg-amber-100 text-amber-800';
    badgeLabel = 'Stretched';
  }

  return (
    <div className="fixed bottom-0 left-0 right-0 max-w-[520px] mx-auto z-40 px-gutter-mobile py-3 bg-surface/95 backdrop-blur-md border-t border-surface-container shadow-2xl no-print pb-safe">
      <div className="flex items-center justify-between gap-3">
        <div>
          <span className="text-[10px] uppercase tracking-wider font-bold text-on-surface-variant block">
            Requested Loan EMI:
          </span>
          <div className="flex items-center gap-1.5 mt-0.5">
            <span className="font-mono font-bold text-primary-container text-base">
              ₹{formatINR(requestedLoanEmi)}
            </span>
            <span className="text-[11px] text-on-surface-variant font-medium">/mo</span>
            <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${badgeBg}`}>
              {badgeLabel}
            </span>
          </div>
        </div>

        <button
          type="button"
          onClick={onActionClick}
          className="min-h-[44px] px-4 py-2 rounded-xl bg-primary-container hover:bg-primary-container/90 active:scale-[0.99] text-white font-semibold text-xs shadow-md transition-all flex items-center gap-1.5 cursor-pointer shrink-0"
        >
          {isResultsView ? (
            <>
              <Printer className="w-3.5 h-3.5" />
              <span>Export PDF</span>
            </>
          ) : (
            <>
              <span>Evaluate</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </>
          )}
        </button>
      </div>
    </div>
  );
};
