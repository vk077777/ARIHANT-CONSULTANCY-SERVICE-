import React from 'react';
import {
  ShieldCheck,
  Phone,
  Mail,
  MapPin,
  CheckCircle2,
  Lock,
  ArrowRight,
  Calculator,
  Award
} from 'lucide-react';
import { BRANCH_LOCATIONS } from '../data/mockData';

interface FooterProps {
  onSelectTab: (tab: string) => void;
  onOpenConsultationModal: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onSelectTab, onOpenConsultationModal }) => {
  return (
    <footer className="bg-[#0F172A] text-slate-300 pt-16 pb-8 border-t border-slate-800 shrink-0">
      <div className="max-w-7xl mx-auto px-6">
        {/* Sleek CTA Card Banner */}
        <div className="bg-[#1E293B] border border-slate-700/60 rounded-3xl p-8 mb-16 shadow-2xl flex flex-col lg:flex-row items-center justify-between gap-6">
          <div className="space-y-2 text-center lg:text-left">
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-blue-500/10 border border-blue-500/20 rounded-full w-fit">
              <Award className="w-3.5 h-3.5 text-blue-400" />
              <span className="text-blue-400 text-xs font-bold uppercase tracking-wider">Free Initial Penalty Analysis</span>
            </div>
            <h3 className="text-2xl font-extrabold text-white tracking-tight">
              Facing an EPFO 7A / 14B Penalty Notice or Inspection?
            </h3>
            <p className="text-[#94A3B8] text-sm max-w-2xl">
              Get immediate legal defense representation from former Regional PF Commissioners and senior advocates. 99.4% resolution success rate.
            </p>
          </div>
          <div className="flex flex-col sm:flex-row gap-3 w-full lg:w-auto shrink-0">
            <button
              onClick={onOpenConsultationModal}
              className="bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs uppercase tracking-wider px-6 py-3.5 rounded-full shadow-lg shadow-blue-500/20 flex items-center justify-center gap-2 transition-all"
            >
              <span>Consult Senior Partner</span>
              <ArrowRight className="w-4 h-4" />
            </button>
            <button
              onClick={() => onSelectTab('calculator')}
              className="bg-slate-800 hover:bg-slate-700 text-white text-xs font-semibold px-6 py-3.5 rounded-full border border-slate-700 flex items-center justify-center gap-2 transition-all"
            >
              <Calculator className="w-4 h-4 text-blue-400" />
              <span>Calculate 7Q / 14B Exposure</span>
            </button>
          </div>
        </div>

        {/* 4-Column Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 pb-12 border-b border-slate-800">
          {/* Brand & Credentials */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <img
                src="/logo.jpg"
                alt="Arihant Consultancy Services Logo"
                referrerPolicy="no-referrer"
                className="h-11 w-auto object-contain rounded-lg shadow-md border border-slate-700 bg-white p-1"
              />
              <div className="flex flex-col">
                <span className="text-white font-extrabold text-lg leading-none tracking-tight">
                  ARIHANT
                </span>
                <span className="text-[#94A3B8] text-[10px] font-bold tracking-widest uppercase mt-0.5">
                  Consultancy Services
                </span>
              </div>
            </div>
            <p className="text-xs text-[#94A3B8] leading-relaxed">
              ARIHANT CONSULTANCY SERVICES is India's trusted statutory EPF and Labour Law advisory practice, combining legal expertise with automated client portal tools.
            </p>
            <div className="space-y-2 text-xs text-slate-300 pt-2">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-blue-400" />
                <span>25+ Years EPF Practice</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-blue-400" />
                <span>1,200+ Corporate Establishments</span>
              </div>
              <div className="flex items-center gap-2">
                <Lock className="w-4 h-4 text-emerald-400" />
                <span>ISO 27001 Encrypted Document Vault</span>
              </div>
            </div>
          </div>

          {/* Core Solutions */}
          <div>
            <h4 className="text-[#94A3B8] text-xs font-bold uppercase tracking-widest mb-4">
              Core Practice Areas
            </h4>
            <ul className="space-y-2.5 text-xs text-slate-400 font-medium">
              <li>
                <button onClick={() => onSelectTab('services')} className="hover:text-white transition-colors">
                  • EPF Monthly ECR & Return Filing
                </button>
              </li>
              <li>
                <button onClick={() => onSelectTab('services')} className="hover:text-white transition-colors">
                  • Sec 7Q Interest & 14B Damages Defense
                </button>
              </li>
              <li>
                <button onClick={() => onSelectTab('services')} className="hover:text-white transition-colors">
                  • Statutory EPF Audits & Inspection Prep
                </button>
              </li>
              <li>
                <button onClick={() => onSelectTab('services')} className="hover:text-white transition-colors">
                  • Form 11 & Joint Declarations SOP
                </button>
              </li>
              <li>
                <button onClick={() => onSelectTab('services')} className="hover:text-white transition-colors">
                  • Multi-UAN Merger & Unexempted Trust Audits
                </button>
              </li>
              <li>
                <button onClick={() => onSelectTab('services')} className="hover:text-white transition-colors">
                  • Defunct Company Member PF Recovery
                </button>
              </li>
            </ul>
          </div>

          {/* Portal & Tools */}
          <div>
            <h4 className="text-[#94A3B8] text-xs font-bold uppercase tracking-widest mb-4">
              Portal & Resources
            </h4>
            <ul className="space-y-2.5 text-xs text-slate-400 font-medium">
              <li>
                <button onClick={() => onSelectTab('portal')} className="text-blue-400 hover:text-blue-300 font-bold transition-colors flex items-center gap-1.5">
                  <Lock className="w-3 h-3" /> Secure Client Portal
                </button>
              </li>
              <li>
                <button onClick={() => onSelectTab('calculator')} className="hover:text-white transition-colors">
                  • EPF Penalty & Interest Calculator
                </button>
              </li>
              <li>
                <button onClick={() => onSelectTab('resources')} className="hover:text-white transition-colors">
                  • Download Joint Dec & 14B Templates
                </button>
              </li>
              <li>
                <button onClick={() => onSelectTab('resources')} className="hover:text-white transition-colors">
                  • Latest EPFO Circulars & Labour Codes
                </button>
              </li>
              <li>
                <button onClick={() => onSelectTab('pricing')} className="hover:text-white transition-colors">
                  • Retainer Pricing & SLA Guarantees
                </button>
              </li>
            </ul>
          </div>

          {/* Regional HQ */}
          <div>
            <h4 className="text-[#94A3B8] text-xs font-bold uppercase tracking-widest mb-4">
              Headquarters
            </h4>
            <div className="space-y-3 text-xs text-slate-400">
              {BRANCH_LOCATIONS.slice(0, 2).map((b) => (
                <div key={b.city} className="bg-[#1E293B] p-3.5 rounded-2xl border border-slate-800">
                  <div className="font-bold text-white text-xs">{b.city}</div>
                  <div className="flex items-start gap-1.5 mt-1 text-[11px] text-[#94A3B8] leading-tight">
                    <MapPin className="w-3.5 h-3.5 text-blue-400 shrink-0 mt-0.5" />
                    <span>{b.address}</span>
                  </div>
                  <div className="mt-2 text-[11px] text-slate-300 font-mono flex items-center gap-2">
                    <Phone className="w-3 h-3 text-blue-400" />
                    <span>{b.phone}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-6 flex flex-col md:flex-row items-center justify-between text-[11px] text-[#94A3B8] gap-4">
          <div className="flex items-center gap-4">
            <span>© 2026 ARIHANT CONSULTANCY SERVICES</span>
            <span className="hidden sm:inline">•</span>
            <span className="hidden sm:inline">Reg: MSME/EPF-0982-IN</span>
          </div>
          <div className="flex items-center gap-6 font-medium">
            <span className="text-emerald-400 flex items-center gap-1.5 font-bold uppercase tracking-wider text-[10px]">
              <span className="w-2 h-2 bg-emerald-400 rounded-full animate-pulse"></span>
              All Systems Operational
            </span>
            <span className="hover:text-white cursor-pointer">Privacy Policy</span>
            <span className="hover:text-white cursor-pointer">Terms of Service</span>
            <span className="hover:text-white cursor-pointer">SLA Policy</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
