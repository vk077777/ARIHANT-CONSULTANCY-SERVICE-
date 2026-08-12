import React, { useState } from 'react';
import {
  Calculator,
  AlertTriangle,
  CheckCircle2,
  TrendingUp,
  ArrowRight,
  ShieldAlert,
  FileText,
  HelpCircle,
  Sparkles
} from 'lucide-react';

interface EPFCalculatorWidgetProps {
  onOpenConsultationModal: () => void;
}

export const EPFCalculatorWidget: React.FC<EPFCalculatorWidgetProps> = ({ onOpenConsultationModal }) => {
  const [monthlyContribution, setMonthlyContribution] = useState<number>(250000);
  const [delayMonths, setDelayMonths] = useState<number>(3);
  const [isCalculating, setIsCalculating] = useState<boolean>(false);
  const [result, setResult] = useState<{
    amount: number;
    months: number;
    interest7Q: number;
    damages14B: number;
    totalPenalty: number;
    damagesRatePercent: number;
    grandTotalLiability: number;
  } | null>(null);

  const calculateLocally = () => {
    setIsCalculating(true);
    setTimeout(() => {
      const amount = monthlyContribution;
      const months = delayMonths;

      // Sec 7Q: Simple interest @ 12% per annum
      const interest7Q = Math.round(amount * 0.12 * (months / 12));

      // Sec 14B: Tiered damages
      let damagesRatePercent = 5;
      if (months > 6) damagesRatePercent = 25;
      else if (months > 4) damagesRatePercent = 15;
      else if (months > 2) damagesRatePercent = 10;

      const damages14B = Math.round(amount * (damagesRatePercent / 100) * (months / 12));
      const totalPenalty = interest7Q + damages14B;

      setResult({
        amount,
        months,
        interest7Q,
        damages14B,
        totalPenalty,
        damagesRatePercent,
        grandTotalLiability: amount + totalPenalty
      });
      setIsCalculating(false);
    }, 200);
  };

  React.useEffect(() => {
    calculateLocally();
  }, [monthlyContribution, delayMonths]);

  return (
    <div className="bg-white rounded-3xl border border-slate-200 shadow-xl shadow-slate-200/50 p-6 md:p-8 space-y-6">
      {/* Title */}
      <div className="flex items-start justify-between border-b border-slate-100 pb-5">
        <div>
          <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-amber-50 border border-amber-200 rounded-full text-amber-700 text-[10px] font-bold uppercase tracking-wider mb-2">
            <AlertTriangle className="w-3.5 h-3.5 text-amber-600" />
            <span>EPFO Sec 7Q & 14B Penalty Risk Engine</span>
          </div>
          <h3 className="text-xl md:text-2xl font-extrabold text-[#0F172A]">
            EPF Delayed Contribution Penalty Estimator
          </h3>
          <p className="text-xs text-[#64748B] mt-1">
            Calculate your organization's exact interest (Sec 7Q @ 12% p.a.) and damages (Sec 14B up to 25% p.a.) exposure before EPFO notices arrive.
          </p>
        </div>
        <div className="hidden sm:flex w-12 h-12 bg-blue-50 border border-blue-100 rounded-2xl items-center justify-center shrink-0">
          <Calculator className="w-6 h-6 text-blue-600" />
        </div>
      </div>

      {/* Input Form */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <label className="text-[11px] font-bold text-[#94A3B8] uppercase tracking-wide block mb-2">
            Defaulted Monthly EPF Contribution (₹)
          </label>
          <div className="relative">
            <span className="absolute left-4 top-3 text-slate-400 font-bold text-sm">₹</span>
            <input
              type="number"
              value={monthlyContribution}
              onChange={(e) => setMonthlyContribution(Number(e.target.value))}
              placeholder="e.g. 250000"
              className="w-full pl-8 pr-4 py-3 bg-[#F8FAFC] border border-slate-200 rounded-xl text-sm font-bold text-[#0F172A] focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all"
            />
          </div>
          <div className="flex gap-2 mt-2">
            {[50000, 150000, 500000, 1000000].map((val) => (
              <button
                key={val}
                type="button"
                onClick={() => setMonthlyContribution(val)}
                className="text-[10px] font-bold px-2.5 py-1 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-lg transition-all"
              >
                ₹{(val / 1000).toFixed(0)}k
              </button>
            ))}
          </div>
        </div>

        <div>
          <label className="text-[11px] font-bold text-[#94A3B8] uppercase tracking-wide block mb-2">
            Delay Period (Months)
          </label>
          <div className="flex items-center gap-3">
            <input
              type="range"
              min={1}
              max={12}
              value={delayMonths}
              onChange={(e) => setDelayMonths(Number(e.target.value))}
              className="w-full accent-blue-600 cursor-pointer h-2 bg-slate-200 rounded-lg"
            />
            <span className="w-16 text-center font-extrabold text-[#0F172A] bg-blue-50 border border-blue-100 rounded-xl py-2 text-sm">
              {delayMonths} {delayMonths === 1 ? 'Mo' : 'Mos'}
            </span>
          </div>
          <p className="text-[11px] text-[#64748B] mt-2">
            Section 14B slab: <strong className="text-blue-600">{delayMonths > 6 ? '25%' : delayMonths > 4 ? '15%' : delayMonths > 2 ? '10%' : '5%'} p.a.</strong>
          </p>
        </div>
      </div>

      {/* Results Breakdown Box */}
      {result && (
        <div className="bg-[#F8FAFC] border border-slate-200 rounded-2xl p-6 space-y-4">
          <div className="flex items-center justify-between text-xs border-b border-slate-200/80 pb-3">
            <span className="font-bold text-[#64748B] uppercase tracking-wider text-[10px]">Liability Breakdown</span>
            <span className="text-[10px] bg-slate-200 text-slate-700 font-bold px-2 py-0.5 rounded">
              EPFO Statutory Slabs
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm">
              <span className="text-[10px] font-bold text-[#94A3B8] uppercase tracking-wider block">
                Sec 7Q Interest (12% p.a.)
              </span>
              <span className="text-lg font-extrabold text-[#0F172A] mt-1 block">
                ₹{result.interest7Q.toLocaleString('en-IN')}
              </span>
              <span className="text-[10px] text-[#64748B]">Non-waivable simple interest</span>
            </div>

            <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm">
              <span className="text-[10px] font-bold text-[#94A3B8] uppercase tracking-wider block">
                Sec 14B Damages ({result.damagesRatePercent}% p.a.)
              </span>
              <span className="text-lg font-extrabold text-amber-600 mt-1 block">
                ₹{result.damages14B.toLocaleString('en-IN')}
              </span>
              <span className="text-[10px] text-amber-700 font-medium">Eligible for waiver petition</span>
            </div>

            <div className="bg-blue-50 border border-blue-200 p-4 rounded-xl shadow-sm">
              <span className="text-[10px] font-bold text-blue-900 uppercase tracking-wider block">
                Total Penalty Liability
              </span>
              <span className="text-xl font-black text-blue-700 mt-1 block">
                ₹{result.totalPenalty.toLocaleString('en-IN')}
              </span>
              <span className="text-[10px] text-blue-800 font-semibold">
                Grand total: ₹{result.grandTotalLiability.toLocaleString('en-IN')}
              </span>
            </div>
          </div>

          {/* Legal Warning & Waiver Advice */}
          <div className="bg-amber-50/80 border border-amber-200/80 rounded-xl p-4 flex items-start gap-3">
            <ShieldAlert className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
            <div className="text-xs text-amber-900 leading-relaxed">
              <strong>Arihant Advisory Note:</strong> Section 14B damages (₹{result.damages14B.toLocaleString('en-IN')}) can be challenged and legally reduced or waived under Supreme Court precedents if the default was due to bona-fide financial hardship or administrative transition.
            </div>
          </div>

          {/* Action CTAs */}
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-2">
            <div className="text-xs text-[#64748B]">
              Need a formal legal opinion or 7Q/14B notice defense?
            </div>
            <button
              onClick={onOpenConsultationModal}
              className="w-full sm:w-auto bg-[#0F172A] hover:bg-slate-800 text-white font-bold text-xs uppercase tracking-wider px-6 py-3 rounded-full shadow-md transition-all flex items-center justify-center gap-2"
            >
              <Sparkles className="w-4 h-4 text-blue-400" />
              <span>Request 14B Defense Waiver Consultation</span>
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
