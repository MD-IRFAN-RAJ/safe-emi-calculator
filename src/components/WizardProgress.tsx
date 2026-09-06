import React from 'react';

interface WizardProgressProps {
  currentStep: number;
  totalSteps: number;
}

export const WizardProgress: React.FC<WizardProgressProps> = ({
  currentStep,
  totalSteps,
}) => {
  const steps = [
    { num: 1, title: 'Household Cashflow' },
    { num: 2, title: 'Current Debt' },
    { num: 3, title: 'Facility & Credit Tier' },
  ];

  return (
    <div className="p-4 bg-surface-container-lowest rounded-2xl border border-surface-container-high/60 shadow-sm space-y-3">
      <div className="flex justify-between items-center text-xs">
        <span className="font-bold text-primary-container tracking-wide uppercase">
          Step {currentStep} of {totalSteps}: {steps[currentStep - 1]?.title}
        </span>
        <span className="text-on-surface-variant font-medium">Progress</span>
      </div>

      {/* Segmented Step Bar */}
      <div className="w-full grid grid-cols-3 gap-2 h-1.5 rounded-full overflow-hidden bg-surface-container">
        {steps.map((s) => {
          const isDone = currentStep > s.num;
          const isCurrent = currentStep === s.num;
          return (
            <div
              key={s.num}
              className={`h-full rounded-full transition-all duration-300 ${
                isDone || isCurrent ? 'bg-primary-container' : 'bg-surface-container'
              }`}
            />
          );
        })}
      </div>
    </div>
  );
};
