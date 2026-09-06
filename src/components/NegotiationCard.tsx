import React from 'react';
import type { EvaluationResult } from '../utils/financialEngine';
import {
  FileText,
  Copy,
  Printer,
  ShieldCheck,
  Percent,
  Receipt,
  Quote,
} from 'lucide-react';

interface NegotiationCardProps {
  evalResult: EvaluationResult;
  onCopyScript: () => void;
  onExportPdf: () => void;
}

export const NegotiationCard: React.FC<NegotiationCardProps> = ({
  evalResult,
  onCopyScript,
  onExportPdf,
}) => {
  const { rates, negotiationPoints, verbatimScript, memoReference } =
    evalResult;

  return (
    <div className="relative w-full rounded-2xl bg-white border-2 border-slate-300 shadow-xl overflow-hidden font-sans text-slate-900 mt-6">
      {/* Official Top Seal Stripe */}
      <div className="h-2 w-full bg-gradient-to-r from-emerald-800 via-emerald-700 to-teal-800" />

      <div className="p-5 sm:p-6 space-y-5">
        {/* Document Header */}
        <div className="flex justify-between items-start border-b border-slate-200 pb-4">
          <div>
            <div className="flex items-center gap-1.5 text-emerald-800 text-[11px] font-bold tracking-widest uppercase">
              <ShieldCheck className="w-4 h-4 text-emerald-800" />
              <span>Sovereign Mandate • Borrower Dossier</span>
            </div>
            <h3 className="font-serif text-lg font-bold text-slate-900 mt-1">
              Pre-Sanction Negotiation Card
            </h3>
            <p className="text-[11px] text-slate-500 font-mono">
              Ref: {memoReference} • Under RBI Fair Practices Code
            </p>
          </div>

          <div className="text-right">
            <span className="inline-block px-2.5 py-1 rounded bg-emerald-100 text-emerald-900 text-[11px] font-bold tracking-wide uppercase border border-emerald-300">
              Audit Verified
            </span>
          </div>
        </div>

        {/* Executive Mandate Terms Table */}
        <div className="rounded-xl bg-slate-50 border border-slate-200 overflow-hidden text-xs divide-y divide-slate-200">
          <div className="grid grid-cols-2 p-3">
            <span className="text-slate-600 font-medium flex items-center gap-1.5">
              <Percent className="w-3.5 h-3.5 text-emerald-700" />
              Target Benchmark Rate:
            </span>
            <span className="text-right font-bold text-emerald-900 text-sm">
              {rates.minRate}% – {rates.maxRate}% p.a.
            </span>
          </div>

          <div className="grid grid-cols-2 p-3">
            <span className="text-slate-600 font-medium flex items-center gap-1.5">
              <Receipt className="w-3.5 h-3.5 text-emerald-700" />
              Max Acceptable Processing Fee:
            </span>
            <span className="text-right font-bold text-slate-900">
              {rates.processingFeePct}% (Capped at ₹10,000 + GST)
            </span>
          </div>

          <div className="grid grid-cols-2 p-3">
            <span className="text-slate-600 font-medium">True All-in APR Ceiling:</span>
            <span className="text-right font-bold text-slate-900 font-mono">
              {rates.allInApr}% APR
            </span>
          </div>

          <div className="grid grid-cols-2 p-3">
            <span className="text-slate-600 font-medium">Foreclosure / Prepayment Penalty:</span>
            <span className="text-right font-bold text-emerald-800">
              0.00% (Mandatory Floating Rate Rule)
            </span>
          </div>
        </div>

        {/* 3 Data-Backed Talking Points */}
        <div className="space-y-2.5">
          <div className="flex items-center gap-1.5 text-xs font-bold text-slate-900 uppercase tracking-wide">
            <FileText className="w-3.5 h-3.5 text-emerald-800" />
            <span>3 Data-Backed Branch Counter-Arguments:</span>
          </div>

          <div className="space-y-2">
            {negotiationPoints.map((point, idx) => (
              <div
                key={idx}
                className="p-3 rounded-xl bg-emerald-50/50 border border-emerald-100 flex items-start gap-2.5 text-xs leading-relaxed text-slate-800"
              >
                <div className="w-5 h-5 rounded-full bg-emerald-800 text-white font-bold text-[10px] flex items-center justify-center shrink-0 mt-0.5">
                  {idx + 1}
                </div>
                <p>{point}</p>
              </div>
            ))}
          </div>
        </div>

        {/* In-Person Verbal Script */}
        <div className="p-4 rounded-xl bg-slate-900 text-slate-100 space-y-2 shadow-inner">
          <div className="flex items-center justify-between text-[11px] text-slate-300 font-bold uppercase tracking-wider">
            <span className="flex items-center gap-1.5 text-emerald-400">
              <Quote className="w-3.5 h-3.5" />
              Verbatim Branch Script
            </span>
            <span className="text-slate-400 font-normal">Read to Loan Officer</span>
          </div>

          <p className="text-xs italic font-serif leading-relaxed text-slate-200">
            {verbatimScript}
          </p>
        </div>

        {/* Action CTAs */}
        <div className="flex flex-col sm:flex-row gap-2.5 pt-1 no-print">
          <button
            type="button"
            onClick={onCopyScript}
            className="flex-1 min-h-[46px] py-2.5 px-4 rounded-xl bg-emerald-800 hover:bg-emerald-900 active:scale-[0.99] text-white font-semibold text-xs flex items-center justify-center gap-2 shadow-md transition-all cursor-pointer"
          >
            <Copy className="w-4 h-4" />
            <span>Copy Branch Script</span>
          </button>

          <button
            type="button"
            onClick={onExportPdf}
            className="min-h-[46px] py-2.5 px-4 rounded-xl bg-slate-100 hover:bg-slate-200 active:scale-[0.99] text-slate-800 border border-slate-300 font-semibold text-xs flex items-center justify-center gap-2 transition-all cursor-pointer"
          >
            <Printer className="w-4 h-4 text-slate-600" />
            <span>Print Dossier (PDF)</span>
          </button>
        </div>
      </div>
    </div>
  );
};
