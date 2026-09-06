import React, { useMemo, useState } from 'react';
import { Header } from './components/Header';
import { ViewSwitcher } from './components/ViewSwitcher';
import { WizardProgress } from './components/WizardProgress';
import { Step1IncomeExpenses } from './components/steps/Step1IncomeExpenses';
import { Step2ExistingDebt } from './components/steps/Step2ExistingDebt';
import { Step3LoanCredit } from './components/steps/Step3LoanCredit';
import { WizardNavButtons } from './components/WizardNavButtons';
import { LoadingAnalysis } from './components/LoadingAnalysis';
import { ResultsDashboard } from './components/ResultsDashboard';
import { StickyBottomBar } from './components/StickyBottomBar';
import { ToastNotification } from './components/ToastNotification';
import type { BorrowerInputs, CreditTier } from './utils/financialEngine';
import { evaluateBorrowerProfile } from './utils/financialEngine';

export const App: React.FC = () => {
  const [currentView, setCurrentView] = useState<'wizard' | 'loading' | 'results'>('wizard');
  const [currentStep, setCurrentStep] = useState<number>(1);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  // Dynamic user financial inputs
  const [inputs, setInputs] = useState<BorrowerInputs>({
    netMonthlyIncome: 120000,
    currentMonthlyEmis: 18000,
    mandatoryLivingExpenses: 45000,
    requestedLoanAmount: 1000000, // ₹10 Lakhs standard ask
    creditTier: '750+',
    tenureMonths: 48,
  });

  // Pure dynamic evaluation engine — ZERO hardcoded values
  const evalResult = useMemo(() => evaluateBorrowerProfile(inputs), [inputs]);

  const showToast = (message: string) => {
    setToastMessage(message);
    setTimeout(() => {
      setToastMessage(null);
    }, 3200);
  };

  const handleNextStep = () => {
    if (currentStep < 3) {
      setCurrentStep((prev) => prev + 1);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      // Trigger 2-second loading animation before showing results
      setCurrentView('loading');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handlePrevStep = () => {
    if (currentStep > 1) {
      setCurrentStep((prev) => prev - 1);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleLoadingComplete = () => {
    setCurrentView('results');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleViewChange = (view: 'wizard' | 'results') => {
    if (view === 'results' && currentView !== 'results') {
      setCurrentView('loading');
    } else {
      setCurrentView(view);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleCopyScript = () => {
    if (navigator.clipboard) {
      navigator.clipboard
        .writeText(evalResult.verbatimScript)
        .then(() => showToast('Negotiation script copied to clipboard!'))
        .catch(() => showToast('Script ready! Please copy text manually.'));
    } else {
      showToast('Script ready! Please copy text manually.');
    }
  };

  const handleExportPdf = () => {
    showToast('Preparing Pre-Sanction Dossier for print...');
    setTimeout(() => {
      window.print();
    }, 400);
  };

  const handleStickyAction = () => {
    if (currentView === 'wizard') {
      setCurrentView('loading');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      handleExportPdf();
    }
  };

  const handleResetProfile = () => {
    setInputs({
      netMonthlyIncome: 120000,
      currentMonthlyEmis: 18000,
      mandatoryLivingExpenses: 45000,
      requestedLoanAmount: 1000000,
      creditTier: '750+',
      tenureMonths: 48,
    });
    setCurrentStep(1);
    setCurrentView('wizard');
    showToast('Reset financial profile to defaults');
  };

  return (
    <div className="w-full max-w-[520px] min-h-screen flex flex-col relative bg-surface shadow-2xl mx-auto border-x border-surface-container/50">
      {/* Fixed Top Header with Responsive Mobile Navigation Menu */}
      <Header
        onNavigateStep={(step) => {
          setCurrentStep(step);
          setCurrentView('wizard');
        }}
        onViewChange={handleViewChange}
        onReset={handleResetProfile}
      />

      {/* Floating Live Toast Alert */}
      <ToastNotification message={toastMessage} />

      {/* Main Scrollable Viewport */}
      <main className="flex-1 flex flex-col w-full px-gutter-mobile pt-4 pb-32 bg-surface">
        {/* View Switcher Tabs (Hidden during loading animation) */}
        {currentView !== 'loading' && (
          <ViewSwitcher
            currentView={currentView === 'results' ? 'results' : 'wizard'}
            onViewChange={handleViewChange}
          />
        )}

        {/* 1. Questionnaire Wizard View */}
        {currentView === 'wizard' && (
          <div className="flex flex-col space-y-4">
            <WizardProgress currentStep={currentStep} totalSteps={3} />

            {currentStep === 1 && (
              <Step1IncomeExpenses
                income={inputs.netMonthlyIncome}
                expenses={inputs.mandatoryLivingExpenses}
                onIncomeChange={(val) =>
                  setInputs((prev) => ({ ...prev, netMonthlyIncome: val }))
                }
                onExpensesChange={(val) =>
                  setInputs((prev) => ({ ...prev, mandatoryLivingExpenses: val }))
                }
              />
            )}

            {currentStep === 2 && (
              <Step2ExistingDebt
                income={inputs.netMonthlyIncome}
                currentEmis={inputs.currentMonthlyEmis}
                onCurrentEmisChange={(val) =>
                  setInputs((prev) => ({ ...prev, currentMonthlyEmis: val }))
                }
              />
            )}

            {currentStep === 3 && (
              <Step3LoanCredit
                requestedLoan={inputs.requestedLoanAmount}
                creditTier={inputs.creditTier}
                onRequestedLoanChange={(val) =>
                  setInputs((prev) => ({ ...prev, requestedLoanAmount: val }))
                }
                onCreditTierChange={(tier: CreditTier) =>
                  setInputs((prev) => ({ ...prev, creditTier: tier }))
                }
              />
            )}

            <WizardNavButtons
              currentStep={currentStep}
              totalSteps={3}
              onPrev={handlePrevStep}
              onNext={handleNextStep}
            />
          </div>
        )}

        {/* 2. Loading State (2-Second High Trust Experience) */}
        {currentView === 'loading' && (
          <LoadingAnalysis onComplete={handleLoadingComplete} />
        )}

        {/* 3. Results Dashboard */}
        {currentView === 'results' && (
          <ResultsDashboard
            evalResult={evalResult}
            onRecalibrate={() => {
              setCurrentView('wizard');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            onCopyScript={handleCopyScript}
            onExportPdf={handleExportPdf}
          />
        )}
      </main>

      {/* Pinned Sticky Bottom Bar (Visible in wizard and results) */}
      {currentView !== 'loading' && (
        <StickyBottomBar
          evalResult={evalResult}
          isResultsView={currentView === 'results'}
          onActionClick={handleStickyAction}
        />
      )}
    </div>
  );
};

export default App;
