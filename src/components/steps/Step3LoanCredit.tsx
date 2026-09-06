import React from 'react';
import type { CreditTier } from '../../utils/financialEngine';
import { formatINR, parseFormattedINR } from '../../utils/financialEngine';
import { Landmark, Check, Award, ShieldCheck, AlertTriangle, HelpCircle } from 'lucide-react';

interface Step3LoanCreditProps {
  requestedLoan: number;
  creditTier: CreditTier;
  onRequestedLoanChange: (val: number) => void;
  onCreditTierChange: (tier: CreditTier) => void;
}

interface TierCardInfo {
  id: CreditTier;
  title: string;
  badge: string;
  rateRange: string;
  feeText: string;
  icon: React.ReactNode;
  bgActive: string;
  borderActive: string;
}

export const Step3LoanCredit: React.FC<Step3LoanCreditProps> = ({
  requestedLoan,
  creditTier,
  onRequestedLoanChange,
  onCreditTierChange,
}) => {
  const loanPresets = [
    { label: '₹2 Lakhs', val: 200000 },
    { label: '₹5 Lakhs', val: 500000 },
    { label: '₹10 Lakhs', val: 1000000 },
    { label: '₹25 Lakhs', val: 2500000 },
  ];

  const tierCards: TierCardInfo[] = [
    {
      id: '750+',
      title: '750+ (Prime Corporate)',
      badge: 'Lowest Spread',
      rateRange: '10.5% – 12.0% p.a.',
      feeText: '1.0% fee benchmark',
      icon: <Award className="w-5 h-5 text-emerald-600" />,
      bgActive: 'bg-emerald-50/70',
      borderActive: 'border-emerald-600',
    },
    {
      id: '700-749',
      title: '700–749 (Good Standing)',
      badge: 'Standard EBLR',
      rateRange: '12.5% – 14.5% p.a.',
      feeText: '1.5% fee benchmark',
      icon: <ShieldCheck className="w-5 h-5 text-blue-600" />,
      bgActive: 'bg-blue-50/70',
      borderActive: 'border-blue-600',
    },
    {
      id: 'sub-700',
      title: 'Sub-700 (High Risk)',
      badge: 'Risk Premium',
      rateRange: '16.0% – 20.0% p.a.',
      feeText: '2.5% fee benchmark',
      icon: <AlertTriangle className="w-5 h-5 text-rose-600" />,
      bgActive: 'bg-rose-50/70',
      borderActive: 'border-rose-600',
    },
    {
      id: 'unknown',
      title: 'Unknown / Unrated',
      badge: 'Market Median',
      rateRange: '13.5% – 15.5% p.a.',
      feeText: '2.0% conservative baseline',
      icon: <HelpCircle className="w-5 h-5 text-purple-600" />,
      bgActive: 'bg-purple-50/70',
      borderActive: 'border-purple-600',
    },
  ];

  return (
    <div className="flex flex-col space-y-5">
      <div>
        <h2 className="text-xl font-bold text-on-surface">Target Facility &amp; Credit Tier</h2>
        <p className="text-xs text-on-surface-variant mt-1">
          Specify your requested loan facility and current bureau score band.
        </p>
      </div>

      {/* Requested Principal */}
      <div className="p-4 bg-surface-container-lowest rounded-2xl border border-surface-container-high/60 shadow-sm space-y-3">
        <div className="flex items-baseline justify-between">
          <label htmlFor="loanInput" className="text-xs font-semibold text-on-surface flex items-center gap-1.5">
            <Landmark className="w-3.5 h-3.5 text-primary-container" />
            Requested Loan Amount
          </label>
          <div className="flex items-center text-primary-container font-bold text-base">
            <span className="text-xs mr-0.5">₹</span>
            <input
              id="loanInput"
              type="text"
              value={formatINR(requestedLoan)}
              onChange={(e) => onRequestedLoanChange(parseFormattedINR(e.target.value))}
              className="w-32 text-right bg-transparent border-0 outline-none font-bold text-primary-container p-0 focus:ring-0"
            />
          </div>
        </div>

        <input
          type="range"
          min="50000"
          max="5000000"
          step="50000"
          value={requestedLoan}
          onChange={(e) => onRequestedLoanChange(parseInt(e.target.value, 10))}
          className="w-full accent-primary-container h-2 bg-surface-container rounded-lg cursor-pointer"
        />

        <div className="flex items-center justify-between text-[11px] text-on-surface-variant">
          <span>₹50,000</span>
          <span>Standard 48-Month Amortization</span>
          <span>₹50,00,000</span>
        </div>

        {/* Presets */}
        <div className="flex gap-2 pt-1 overflow-x-auto pb-1">
          {loanPresets.map((p) => {
            const isActive = requestedLoan === p.val;
            return (
              <button
                key={p.val}
                type="button"
                onClick={() => onRequestedLoanChange(p.val)}
                className={`px-3 py-1 rounded-full text-xs font-medium transition-all cursor-pointer shrink-0 ${
                  isActive
                    ? 'bg-primary-container text-white shadow-sm'
                    : 'bg-surface-container-low text-on-surface-variant hover:bg-surface-container'
                }`}
              >
                {p.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Credit Tier Large Tappeable Cards */}
      <div className="space-y-2">
        <label className="text-xs font-semibold text-on-surface">
          Select Your Credit Bureau Tier:
        </label>

        <div className="grid grid-cols-1 gap-2.5">
          {tierCards.map((tier) => {
            const isSelected = creditTier === tier.id;

            return (
              <div
                key={tier.id}
                onClick={() => onCreditTierChange(tier.id)}
                className={`cursor-pointer p-3.5 rounded-2xl border-2 transition-all flex items-center justify-between shadow-sm ${
                  isSelected
                    ? `${tier.bgActive} ${tier.borderActive} shadow-md scale-[1.01]`
                    : 'bg-surface-container-lowest border-surface-container hover:border-surface-container-high'
                }`}
              >
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-white border border-surface-container flex items-center justify-center shrink-0 shadow-xs">
                    {tier.icon}
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <h3 className="text-xs font-bold text-on-surface">{tier.title}</h3>
                      <span className="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-surface-container text-on-surface-variant">
                        {tier.badge}
                      </span>
                    </div>
                    <div className="flex items-center gap-3 mt-0.5 text-[11px] text-on-surface-variant">
                      <span className="font-semibold text-primary-container">{tier.rateRange}</span>
                      <span>•</span>
                      <span>{tier.feeText}</span>
                    </div>
                  </div>
                </div>

                <div
                  className={`w-6 h-6 rounded-full flex items-center justify-center shrink-0 border transition-all ${
                    isSelected
                      ? 'bg-primary-container border-primary-container text-white'
                      : 'border-outline-variant/50 text-transparent'
                  }`}
                >
                  <Check className="w-3.5 h-3.5" />
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
