import React from 'react';
import { formatINR, parseFormattedINR } from '../../utils/financialEngine';
import { IndianRupee, ShieldAlert, Sparkles } from 'lucide-react';

interface Step1IncomeExpensesProps {
  income: number;
  expenses: number;
  onIncomeChange: (val: number) => void;
  onExpensesChange: (val: number) => void;
}

export const Step1IncomeExpenses: React.FC<Step1IncomeExpensesProps> = ({
  income,
  expenses,
  onIncomeChange,
  onExpensesChange,
}) => {
  const incomePresets = [
    { label: '₹45k', val: 45000 },
    { label: '₹80k', val: 80000 },
    { label: '₹1.20L', val: 120000 },
    { label: '₹2.50L', val: 250000 },
  ];

  const expensePresets = [
    { label: '₹20k', val: 20000 },
    { label: '₹35k', val: 35000 },
    { label: '₹55k', val: 55000 },
    { label: '₹80k', val: 80000 },
  ];

  return (
    <div className="flex flex-col space-y-5">
      <div>
        <h2 className="text-xl font-bold text-on-surface">Household Cashflow</h2>
        <p className="text-xs text-on-surface-variant mt-1">
          Provide your verified take-home earnings and non-negotiable living essentials.
        </p>
      </div>

      {/* 1. Net Monthly In-Hand */}
      <div className="p-4 bg-surface-container-lowest rounded-2xl border border-surface-container-high/60 shadow-sm space-y-3">
        <div className="flex items-baseline justify-between">
          <label htmlFor="incomeInput" className="text-xs font-semibold text-on-surface flex items-center gap-1.5">
            <IndianRupee className="w-3.5 h-3.5 text-primary-container" />
            Net Monthly Take-Home Income
          </label>
          <div className="flex items-center text-primary-container font-bold text-base">
            <span className="text-xs mr-0.5">₹</span>
            <input
              id="incomeInput"
              type="text"
              value={formatINR(income)}
              onChange={(e) => onIncomeChange(parseFormattedINR(e.target.value))}
              className="w-28 text-right bg-transparent border-0 outline-none font-bold text-primary-container p-0 focus:ring-0"
            />
          </div>
        </div>

        <input
          type="range"
          min="20000"
          max="500000"
          step="5000"
          value={income}
          onChange={(e) => onIncomeChange(parseInt(e.target.value, 10))}
          className="w-full accent-primary-container h-2 bg-surface-container rounded-lg cursor-pointer"
        />

        <div className="flex items-center justify-between text-[11px] text-on-surface-variant">
          <span>₹20,000</span>
          <span className="text-primary-container font-medium flex items-center gap-1">
            <Sparkles className="w-3 h-3" />
            {income < 50000 ? 'Bank FOIR Limit: 50%' : 'Bank FOIR Limit: 60%'}
          </span>
          <span>₹5,00,000+</span>
        </div>

        {/* Preset chips */}
        <div className="flex gap-2 pt-1 overflow-x-auto pb-1">
          {incomePresets.map((p) => {
            const isActive = income === p.val;
            return (
              <button
                key={p.val}
                type="button"
                onClick={() => onIncomeChange(p.val)}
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

      {/* 2. Mandatory Living Expenses */}
      <div className="p-4 bg-surface-container-lowest rounded-2xl border border-surface-container-high/60 shadow-sm space-y-3">
        <div className="flex items-baseline justify-between">
          <label htmlFor="expenseInput" className="text-xs font-semibold text-on-surface flex items-center gap-1.5">
            <ShieldAlert className="w-3.5 h-3.5 text-amber-600" />
            Mandatory Living Expenses
          </label>
          <div className="flex items-center text-on-surface font-bold text-base">
            <span className="text-xs mr-0.5">₹</span>
            <input
              id="expenseInput"
              type="text"
              value={formatINR(expenses)}
              onChange={(e) => onExpensesChange(parseFormattedINR(e.target.value))}
              className="w-24 text-right bg-transparent border-0 outline-none font-bold text-on-surface p-0 focus:ring-0"
            />
          </div>
        </div>

        <input
          type="range"
          min="5000"
          max="200000"
          step="2000"
          value={expenses}
          onChange={(e) => onExpensesChange(parseInt(e.target.value, 10))}
          className="w-full accent-primary-container h-2 bg-surface-container rounded-lg cursor-pointer"
        />

        <div className="flex items-center justify-between text-[11px] text-on-surface-variant">
          <span>₹5,000</span>
          <span>Rent, Groceries, Utilities, Tuition</span>
          <span>₹2,00,000+</span>
        </div>

        {/* Preset chips */}
        <div className="flex gap-2 pt-1 overflow-x-auto pb-1">
          {expensePresets.map((p) => {
            const isActive = expenses === p.val;
            return (
              <button
                key={p.val}
                type="button"
                onClick={() => onExpensesChange(p.val)}
                className={`px-3 py-1 rounded-full text-xs font-medium transition-all cursor-pointer shrink-0 ${
                  isActive
                    ? 'bg-on-surface text-white shadow-sm'
                    : 'bg-surface-container-low text-on-surface-variant hover:bg-surface-container'
                }`}
              >
                {p.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Safety Buffer Explanation */}
      <div className="p-3.5 bg-emerald-50/70 border border-emerald-200/60 rounded-xl flex items-start gap-2.5 text-xs text-emerald-900">
        <Sparkles className="w-4 h-4 text-emerald-700 shrink-0 mt-0.5" />
        <p className="leading-relaxed">
          <strong>15% Emergency Buffer:</strong> Our engine will automatically ring-fence{' '}
          <span className="font-bold">₹{formatINR(Math.round(income * 0.15))}/mo</span> before computing your safe borrowing limit.
        </p>
      </div>
    </div>
  );
};
