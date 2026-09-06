import React from 'react';
import { ArrowLeft, ArrowRight, Sparkles } from 'lucide-react';

interface WizardNavButtonsProps {
  currentStep: number;
  totalSteps: number;
  onPrev: () => void;
  onNext: () => void;
}

export const WizardNavButtons: React.FC<WizardNavButtonsProps> = ({
  currentStep,
  totalSteps,
  onPrev,
  onNext,
}) => {
  const isLastStep = currentStep === totalSteps;

  return (
    <div className="flex items-center gap-3 pt-3">
      {currentStep > 1 && (
        <button
          type="button"
          onClick={onPrev}
          className="min-h-[48px] px-4 py-3 rounded-xl bg-surface-container border border-surface-container-high hover:bg-surface-container-high text-on-surface font-semibold text-xs transition-all flex items-center gap-1.5 cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back</span>
        </button>
      )}

      <button
        type="button"
        onClick={onNext}
        className="flex-1 min-h-[48px] px-5 py-3 rounded-xl bg-primary-container hover:bg-primary-container/90 active:scale-[0.99] text-white font-semibold text-xs shadow-md transition-all flex items-center justify-center gap-2 cursor-pointer"
      >
        <span>
          {currentStep === 1
            ? 'Continue to Debt Obligations'
            : currentStep === 2
            ? 'Continue to Loan & Credit'
            : 'Evaluate Financial Profile'}
        </span>
        {isLastStep ? (
          <Sparkles className="w-4 h-4 text-primary-fixed" />
        ) : (
          <ArrowRight className="w-4 h-4" />
        )}
      </button>
    </div>
  );
};
