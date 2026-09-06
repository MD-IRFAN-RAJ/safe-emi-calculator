import React from 'react';
import type { EvaluationResult } from '../utils/financialEngine';
import { formatINR } from '../utils/financialEngine';
import { NegotiationCard } from './NegotiationCard';
import {
  CheckCircle2,
  AlertTriangle,
  XCircle,
  TrendingDown,
  TrendingUp,
  Percent,
  ShieldCheck,
  RotateCcw,
  Landmark,
  Shield,
} from 'lucide-react';

interface ResultsDashboardProps {
  evalResult: EvaluationResult;
  onRecalibrate: () => void;
  onCopyScript: () => void;
  onExportPdf: () => void;
}

export const ResultsDashboard: React.FC<ResultsDashboardProps> = ({
  evalResult,
  onRecalibrate,
  onCopyScript,
  onExportPdf,
}) => {
  const {
    verdict,
    verdictHeadline,
    verdictReason,
    bankSanctionLimit,
    borrowerSafeLimit,
    bankFoirPct,
    borrowerSafeMonthlyCapacity,
    rates,
    stressTest,
  } = evalResult;

  // 1. Verdict Color Scheme & Badge
  let verdictCardBg = 'bg-emerald-50/80 border-emerald-300 text-emerald-950';
  let verdictBadgeBg = 'bg-emerald-700 text-white';
  let VerdictIcon = CheckCircle2;

  if (verdict === 'DO_NOT_BORROW') {
    verdictCardBg = 'bg-rose-50/80 border-rose-300 text-rose-950';
    verdictBadgeBg = 'bg-rose-700 text-white';
    VerdictIcon = XCircle;
  } else if (verdict === 'BORROW_LESS') {
    verdictCardBg = 'bg-amber-50/80 border-amber-300 text-amber-950';
    verdictBadgeBg = 'bg-amber-600 text-white';
    VerdictIcon = AlertTriangle;
  }

  return (
    <div className="flex flex-col space-y-5 animate-fade-in">
      {/* ================= OUTPUT 1: VERDICT BANNER ================= */}
      <div
        className={`p-5 rounded-2xl border-2 shadow-sm space-y-3 transition-all ${verdictCardBg}`}
      >
        <div className="flex items-center justify-between">
          <span
            className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-extrabold uppercase tracking-wide shadow-xs ${verdictBadgeBg}`}
          >
            <VerdictIcon className="w-3.5 h-3.5" />
            {verdict === 'CLEAR_TO_BORROW'
              ? 'Clear to Borrow'
              : verdict === 'BORROW_LESS'
              ? 'Borrow Less'
              : 'Do Not Borrow'}
          </span>
          <span className="text-[11px] font-mono text-on-surface-variant font-bold">
            FOIR {evalResult.projectedFoirPct}%
          </span>
        </div>

        <div>
          <h2 className="text-lg font-bold leading-tight">{verdictHeadline}</h2>
          <p className="text-xs leading-relaxed mt-2 text-slate-700">{verdictReason}</p>
        </div>

        {/* Capacity bar comparison */}
        <div className="pt-1 space-y-1.5">
          <div className="flex justify-between text-[11px] font-medium">
            <span>Projected Monthly FOIR: {evalResult.projectedFoirPct}%</span>
            <span>Bank Hard Ceiling: {bankFoirPct}%</span>
          </div>
          <div className="w-full h-2 bg-slate-200/80 rounded-full overflow-hidden flex">
            <div
              className={`h-full rounded-full transition-all duration-500 ${
                evalResult.projectedFoirPct <= bankFoirPct ? 'bg-emerald-600' : 'bg-rose-600'
              }`}
              style={{ width: `${Math.min(100, evalResult.projectedFoirPct)}%` }}
            />
          </div>
        </div>
      </div>

      {/* ================= OUTPUT 2: MAXIMUM AMOUNT (SIDE-BY-SIDE) ================= */}
      <div className="space-y-2.5">
        <div className="flex items-center justify-between">
          <h3 className="text-sm font-bold text-on-surface flex items-center gap-1.5">
            <Landmark className="w-4 h-4 text-primary-container" />
            Maximum Amount Comparison
          </h3>
          <span className="text-[11px] font-medium text-on-surface-variant">
            Prudence Delta
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {/* Bank's Sanction Limit */}
          <div className="p-4 rounded-2xl bg-surface-container-low border border-surface-container-high flex flex-col justify-between space-y-2">
            <div>
              <span className="text-[11px] font-bold text-on-surface-variant uppercase tracking-wider block">
                Bank's Push Sanction
              </span>
              <div className="text-xl font-bold text-on-surface-variant line-through opacity-75 mt-1 font-mono">
                ₹{formatINR(bankSanctionLimit)}
              </div>
            </div>
            <p className="text-[11px] text-on-surface-variant leading-tight">
              Aggressive {bankFoirPct}% FOIR ceiling designed to maximize bank fee revenue and long-term interest.
            </p>
          </div>

          {/* Your Safe Limit */}
          <div className="p-4 rounded-2xl bg-surface-container-lowest border-2 border-primary-container/40 shadow-sm flex flex-col justify-between space-y-2 relative overflow-hidden">
            <div className="absolute top-0 left-0 right-0 h-1 bg-primary-container" />
            <div>
              <div className="flex items-center justify-between">
                <span className="text-[11px] font-bold text-primary-container uppercase tracking-wider flex items-center gap-1">
                  <Shield className="w-3.5 h-3.5 text-primary-container" />
                  Your Safe Limit
                </span>
                <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-primary-fixed/60 text-on-primary-fixed-variant">
                  Prudent Cap
                </span>
              </div>
              <div className="text-xl font-extrabold text-primary-container mt-1 font-mono">
                ₹{formatINR(borrowerSafeLimit)}
              </div>
            </div>
            <p className="text-[11px] text-on-surface-variant leading-tight">
              Protects living expenses and reserves a mandatory 15% emergency cash buffer (₹{formatINR(evalResult.emergencyBuffer)}/mo).
            </p>
          </div>
        </div>
      </div>

      {/* ================= OUTPUT 3: FAIR RATE MATRIX & ALL-IN APR ================= */}
      <div className="p-4 rounded-2xl bg-surface-container-lowest border border-surface-container-high shadow-sm space-y-3.5">
        <div className="flex items-center justify-between">
          <h3 className="text-sm font-bold text-on-surface flex items-center gap-1.5">
            <Percent className="w-4 h-4 text-primary-container" />
            Fair Rate Corridor &amp; All-in APR
          </h3>
          <span className="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-primary-fixed/40 text-on-primary-fixed-variant">
            {rates.tierLabel}
          </span>
        </div>

        {/* Base Rate Corridor */}
        <div className="p-3 rounded-xl bg-surface-container-low space-y-2">
          <div className="flex justify-between items-baseline">
            <span className="text-xs text-on-surface-variant font-medium">
              Fair Base Rate Range:
            </span>
            <span className="text-base font-bold text-primary-container font-mono">
              {rates.minRate}% – {rates.maxRate}% p.a.
            </span>
          </div>

          <div className="w-full h-2.5 rounded-full bg-gradient-to-r from-emerald-300 via-amber-300 to-rose-300 relative overflow-hidden">
            <div className="absolute top-0 bottom-0 left-[20%] w-1.5 bg-primary-container rounded-full" />
          </div>

          <div className="flex justify-between text-[10px] text-on-surface-variant font-medium">
            <span>10.5% (Prime Floor)</span>
            <span>14.0% (Median)</span>
            <span>20.0% (Sub-Prime)</span>
          </div>
        </div>

        {/* All-in APR Callout with Amortized Processing Fee */}
        <div className="p-3 rounded-xl bg-emerald-50/70 border border-emerald-200/60 flex items-center justify-between">
          <div>
            <span className="text-xs font-bold text-emerald-950 block">
              True All-in APR (48-Month Amortized)
            </span>
            <span className="text-[11px] text-emerald-800">
              Includes {rates.processingFeePct}% processing fee amortized over 48 months.
            </span>
          </div>
          <div className="text-right font-mono font-extrabold text-emerald-900 text-base">
            {rates.allInApr}% APR
          </div>
        </div>
      </div>

      {/* ================= OUTPUT 4: EMI CEILING & 15% STRESS TEST ================= */}
      <div className="p-4 rounded-2xl bg-surface-container-lowest border border-surface-container-high shadow-sm space-y-3.5">
        <div className="flex items-center justify-between">
          <h3 className="text-sm font-bold text-on-surface flex items-center gap-1.5">
            <ShieldCheck className="w-4 h-4 text-primary-container" />
            EMI Ceiling &amp; Stress Test
          </h3>
          <span className="text-[11px] text-on-surface-variant font-medium">
            Standard 48 Mo.
          </span>
        </div>

        {/* Max Safe Monthly EMI */}
        <div className="flex items-baseline justify-between p-3 rounded-xl bg-surface-container-low">
          <div>
            <span className="text-xs text-on-surface-variant font-medium block">
              Maximum Safe Monthly EMI:
            </span>
            <span className="text-[11px] text-on-surface-variant">
              (Surplus after living costs &amp; 15% reserve)
            </span>
          </div>
          <div className="text-right">
            <span className="text-lg font-extrabold text-primary-container font-mono">
              ₹{formatINR(borrowerSafeMonthlyCapacity)}
            </span>
            <span className="text-xs text-on-surface-variant block">/ month safe</span>
          </div>
        </div>

        {/* 15% Income Drop Stress-Test Callout */}
        <div
          className={`p-3.5 rounded-xl border flex items-start gap-2.5 ${
            stressTest.passed
              ? 'bg-emerald-50/80 border-emerald-200 text-emerald-950'
              : 'bg-rose-50/80 border-rose-200 text-rose-950'
          }`}
        >
          {stressTest.passed ? (
            <TrendingUp className="w-4 h-4 text-emerald-700 shrink-0 mt-0.5" />
          ) : (
            <TrendingDown className="w-4 h-4 text-rose-700 shrink-0 mt-0.5" />
          )}

          <div className="space-y-1 text-xs">
            <div className="flex items-center gap-2">
              <span className="font-bold">
                15% Income Drop Stress-Test:
              </span>
              <span
                className={`text-[10px] font-bold px-2 py-0.5 rounded-full uppercase ${
                  stressTest.passed
                    ? 'bg-emerald-700 text-white'
                    : 'bg-rose-700 text-white'
                }`}
              >
                {stressTest.passed ? 'PASSED' : 'FAILED'}
              </span>
            </div>
            <p className="leading-relaxed">{stressTest.explanation}</p>
          </div>
        </div>
      </div>

      {/* ================= THE NEGOTIATION CARD ================= */}
      <NegotiationCard
        evalResult={evalResult}
        onCopyScript={onCopyScript}
        onExportPdf={onExportPdf}
      />

      {/* Recalibrate Trigger */}
      <div className="pt-2 text-center no-print">
        <button
          type="button"
          onClick={onRecalibrate}
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-primary-container hover:underline py-2 px-3 rounded-lg hover:bg-surface-container transition-all cursor-pointer"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          <span>Recalibrate Financial Profile Inputs</span>
        </button>
      </div>
    </div>
  );
};
