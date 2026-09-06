import React from 'react';
import { SlidersHorizontal, CheckCircle2 } from 'lucide-react';

interface ViewSwitcherProps {
  currentView: 'wizard' | 'results';
  onViewChange: (view: 'wizard' | 'results') => void;
}

export const ViewSwitcher: React.FC<ViewSwitcherProps> = ({
  currentView,
  onViewChange,
}) => {
  return (
    <div className="w-full bg-surface-container-low rounded-xl p-1 flex items-center mb-4 border border-surface-container/80 no-print">
      <button
        type="button"
        onClick={() => onViewChange('wizard')}
        className={`flex-1 min-h-[40px] px-2 sm:px-3 rounded-lg text-[11px] sm:text-xs font-bold transition-all flex items-center justify-center gap-1.5 cursor-pointer whitespace-nowrap ${
          currentView === 'wizard'
            ? 'bg-surface-container-lowest text-on-surface shadow-xs border border-surface-container-high/60'
            : 'text-on-surface-variant hover:text-on-surface'
        }`}
      >
        <SlidersHorizontal className="w-3.5 h-3.5 text-primary-container shrink-0" />
        <span className="truncate">1. Questionnaire</span>
      </button>

      <button
        type="button"
        onClick={() => onViewChange('results')}
        className={`flex-1 min-h-[40px] px-2 sm:px-3 rounded-lg text-[11px] sm:text-xs font-bold transition-all flex items-center justify-center gap-1.5 cursor-pointer whitespace-nowrap ${
          currentView === 'results'
            ? 'bg-surface-container-lowest text-on-surface shadow-xs border border-surface-container-high/60'
            : 'text-on-surface-variant hover:text-on-surface'
        }`}
      >
        <CheckCircle2 className="w-3.5 h-3.5 text-primary-container shrink-0" />
        <span className="truncate">2. Verdict &amp; Dossier</span>
      </button>
    </div>
  );
};
