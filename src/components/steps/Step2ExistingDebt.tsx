import React from 'react';
import { formatINR, parseFormattedINR } from '../../utils/financialEngine';
import { CreditCard, AlertCircle, CheckCircle2 } from 'lucide-react';

interface Step2ExistingDebtProps {
  income: number;
  currentEmis: number;
  onCurrentEmisChange: (val: number) => void;
}

export const Step2ExistingDebt: React.FC<Step2ExistingDebtProps> = ({
  income,
  currentEmis,
  onCurrentEmisChange,
}) => {
  const currentFoir = income > 0 ? ((currentEmis / income) * 100).toFixed(1) : '0';
  const foirNum = parseFloat(currentFoir);

  const presets = [
    { label: '₹0 Debt Free', val: 0 },
    { label: '₹15,000', val: 15000 },
    { label: '₹30,000', val: 30000 },
    { label: '₹50,000', val: 50000 },
  ];

  return (
    <div className="flex flex-col space-y-5">
      <div>
        <h2 className="text-xl font-bold text-on-surface">Existing Debt Obligations</h2>
        <p className="text-xs text-on-surface-variant mt-1">
          Lenders aggregate all ongoing institutional loans and minimum card obligations.
        </p>
      </div>

      {/* Current EMIs Card */}
      <div className="p-4 bg-surface-container-lowest rounded-2xl border border-surface-container-high/60 shadow-sm space-y-3">
        <div className="flex items-baseline justify-between">
          <label htmlFor="emiInput" className="text-xs font-semibold text-on-surface flex items-center gap-1.5">
            <CreditCard className="w-3.5 h-3.5 text-primary-container" />
            Current Monthly EMIs &amp; Dues
          </label>
          <div className="flex items-center text-on-surface font-bold text-base">
            <span className="text-xs mr-0.5">₹</span>
            <input
              id="emiInput"
              type="text"
              value={formatINR(currentEmis)}
              onChange={(e) => onCurrentEmisChange(parseFormattedINR(e.target.value))}
              className="w-24 text-right bg-transparent border-0 outline-none font-bold text-on-surface p-0 focus:ring-0"
            />
          </div>
        </div>

        <input
          type="range"
          min="0"
          max="150000"
          step="1000"
          value={currentEmis}
          onChange={(e) => onCurrentEmisChange(parseInt(e.target.value, 10))}
          className="w-full accent-primary-container h-2 bg-surface-container rounded-lg cursor-pointer"
        />

        <div className="flex items-center justify-between text-[11px] text-on-surface-variant">
          <span>₹0</span>
          <span>Car loans, Education, Consumer EMIs</span>
          <span>₹1,50,000+</span>
        </div>

        {/* Presets */}
        <div className="flex gap-2 pt-1">
          {presets.map((p) => {
            const isActive = currentEmis === p.val;
            return (
              <button
                key={p.val}
                type="button"
                onClick={() => onCurrentEmisChange(p.val)}
                className={`px-3 py-1 rounded-full text-xs font-medium transition-all cursor-pointer ${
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

      {/* Dynamic Baseline FOIR Telemetry */}
      <div className="p-4 rounded-2xl bg-surface-container-low border border-surface-container-high/40 space-y-2">
        <div className="flex items-center justify-between">
          <span className="text-xs font-semibold text-on-surface">
            Current Fixed Obligation Ratio (FOIR):
          </span>
          <span
            className={`text-xs font-bold px-2 py-0.5 rounded-full ${
              foirNum <= 35
                ? 'bg-emerald-100 text-emerald-800'
                : foirNum <= 50
                ? 'bg-amber-100 text-amber-800'
                : 'bg-rose-100 text-rose-800'
            }`}
          >
            {currentFoir}%
          </span>
        </div>

        <div className="w-full h-2 bg-surface-container rounded-full overflow-hidden">
          <div
            className={`h-full rounded-full transition-all duration-300 ${
              foirNum <= 35
                ? 'bg-emerald-600'
                : foirNum <= 50
                ? 'bg-amber-600'
                : 'bg-rose-600'
            }`}
            style={{ width: `${Math.min(100, foirNum)}%` }}
          />
        </div>

        <p className="text-[11px] text-on-surface-variant leading-relaxed">
          {foirNum <= 35 ? (
            <span className="flex items-center gap-1 text-emerald-800 font-medium">
              <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />
              Low debt load. You have significant room for credit origination.
            </span>
          ) : foirNum <= 50 ? (
            <span className="flex items-center gap-1 text-amber-800 font-medium">
              <AlertCircle className="w-3.5 h-3.5 shrink-0" />
              Moderate debt. Banks allow up to 50%–60% before hard rejection.
            </span>
          ) : (
            <span className="flex items-center gap-1 text-rose-800 font-medium">
              <AlertCircle className="w-3.5 h-3.5 shrink-0" />
              High leverage. Existing debt already consumes over 50% of monthly income.
            </span>
          )}
        </p>
      </div>
    </div>
  );
};
