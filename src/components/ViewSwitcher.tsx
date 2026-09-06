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
    <div className="w-full bg-surface-container-low rounded-xl p-1 flex mb-4 border border-surface-container no-print">
      <button
        type="button"
        onClick={() => onViewChange('wizard')}
        className={`flex-1 py-2 px-3 rounded-lg text-xs font-semibold transition-all flex items-center justify-center gap-1.5 cursor-pointer ${
          currentView === 'wizard'
            ? 'bg-surface-container-lowest text-on-surface shadow-sm'
            : 'text-on-surface-variant hover:text-on-surface'
        }`}
      >
        <SlidersHorizontal className="w-3.5 h-3.5 text-primary-container" />
        <span>1. Questionnaire</span>
      </button>

      <button
        type="button"
        onClick={() => onViewChange('results')}
        className={`flex-1 py-2 px-3 rounded-lg text-xs font-semibold transition-all flex items-center justify-center gap-1.5 cursor-pointer ${
          currentView === 'results'
            ? 'bg-surface-container-lowest text-on-surface shadow-sm'
            : 'text-on-surface-variant hover:text-on-surface'
        }`}
      >
        <CheckCircle2 className="w-3.5 h-3.5 text-primary-container" />
        <span>2. Verdict &amp; Dossier</span>
      </button>
    </div>
  );
};
