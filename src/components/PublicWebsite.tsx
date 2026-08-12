import React, { useState } from 'react';
import {
  ShieldCheck,
  Building2,
  Briefcase,
  Calculator,
  Award,
  Users,
  CheckCircle2,
  ArrowRight,
  FileText,
  HelpCircle,
  Phone,
  Mail,
  MapPin,
  Clock,
  Download,
  Search,
  Sparkles,
  ChevronRight,
  AlertTriangle,
  Scale,
  Lock,
  Building,
  UserCheck,
  Shield
} from 'lucide-react';
import { CONSULTATION_PACKAGES, BRANCH_LOCATIONS, KNOWLEDGE_ARTICLES, FAQS, COMPLIANCE_EVENTS } from '../data/mockData';
import { EPFCalculatorWidget } from './EPFCalculatorWidget';

interface PublicWebsiteProps {
  currentTab: string;
  onSelectTab: (tab: string) => void;
  onOpenConsultationModal: () => void;
  onOpenAiAssistant: () => void;
}

export const PublicWebsite: React.FC<PublicWebsiteProps> = ({
  currentTab,
  onSelectTab,
  onOpenConsultationModal,
  onOpenAiAssistant
}) => {
  const [selectedFaqCategory, setSelectedFaqCategory] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [selectedArticleId, setSelectedArticleId] = useState<string | null>(null);

  // Filtered FAQs
  const filteredFaqs = FAQS.filter((faq) => {
    const matchesCategory = selectedFaqCategory === 'All' || faq.category === selectedFaqCategory;
    const matchesQuery =
      faq.question.toLowerCase().includes(searchQuery.toLowerCase()) ||
      faq.answer.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesQuery;
  });

  // Filtered Articles
  const filteredArticles = KNOWLEDGE_ARTICLES.filter((art) =>
    art.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    art.summary.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="space-y-16 py-8">
      {/* ================= HOMEPAGE TAB ================= */}
      {currentTab === 'home' && (
        <>
          {/* Sleek Hero Section */}
          <section className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-7 space-y-6">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 bg-blue-50 border border-blue-100 rounded-full w-fit shadow-sm">
                <span className="w-2 h-2 rounded-full bg-blue-600 animate-pulse"></span>
                <span className="text-blue-600 text-xs font-extrabold uppercase tracking-wider">
                  India's Trusted EPF & Labour Compliance Practice
                </span>
              </div>

              <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-[#0F172A] leading-[1.1] tracking-tight">
                Expert Labour Compliance <span className="text-blue-600">For Every Organization.</span>
              </h1>

              <p className="text-base md:text-lg text-[#64748B] max-w-xl leading-relaxed">
                We bridge the gap between complex EPFO regulations and your business operations. Seamless monthly compliance, expert dispute resolution, and audit-ready portal automation.
              </p>

              {/* Action Buttons */}
              <div className="flex flex-col sm:flex-row gap-3 pt-2">
                <button
                  onClick={onOpenConsultationModal}
                  className="bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs uppercase tracking-wider px-7 py-4 rounded-full shadow-lg shadow-blue-200 transition-all flex items-center justify-center gap-2"
                >
                  <span>Start My Consultation</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
                <button
                  onClick={() => onSelectTab('calculator')}
                  className="bg-[#F1F5F9] hover:bg-slate-200 text-[#1E293B] font-semibold text-xs px-6 py-4 rounded-full border border-slate-200 transition-all flex items-center justify-center gap-2"
                >
                  <Calculator className="w-4 h-4 text-blue-600" />
                  <span>Check 7Q / 14B Exposure</span>
                </button>
              </div>

              {/* Key Trust Metrics */}
              <div className="grid grid-cols-3 gap-6 pt-6 border-t border-slate-200">
                <div className="flex flex-col">
                  <span className="text-3xl font-extrabold text-[#0F172A]">25+</span>
                  <span className="text-xs text-[#94A3B8] font-bold uppercase tracking-wider">Years Practice</span>
                </div>
                <div className="flex flex-col">
                  <span className="text-3xl font-extrabold text-[#0F172A]">200+</span>
                  <span className="text-xs text-[#94A3B8] font-bold uppercase tracking-wider">Corporate Clients</span>
                </div>
                <div className="flex flex-col">
                  <span className="text-3xl font-extrabold text-[#0F172A]">5k+</span>
                  <span className="text-xs text-[#94A3B8] font-bold uppercase tracking-wider">Cases Resolved</span>
                </div>
              </div>
            </div>

            {/* Hero Quick Audit Card */}
            <div className="lg:col-span-5">
              <div className="bg-white p-8 rounded-3xl shadow-2xl shadow-slate-200/70 border border-slate-100 relative overflow-hidden">
                <div className="absolute top-0 right-0 w-32 h-32 bg-blue-50 rounded-bl-full -z-10" />
                
                {/* Brand Logo Card Header */}
                <div className="flex items-center gap-3 p-3 bg-slate-50 border border-slate-100 rounded-2xl mb-5">
                  <img
                    src="/logo.jpg"
                    alt="Arihant Consultancy Services Logo"
                    referrerPolicy="no-referrer"
                    className="h-16 md:h-20 w-auto object-contain rounded-xl border border-slate-200 bg-white p-1 shadow-sm shrink-0"
                  />
                  <div>
                    <h4 className="font-extrabold text-xs text-[#0F172A] tracking-tight">ARIHANT CONSULTANCY SERVICES</h4>
                    <p className="text-[10px] text-blue-600 font-bold uppercase tracking-wider">Your Compliance. Our Responsibility.</p>
                  </div>
                </div>

                <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-emerald-50 text-emerald-800 text-[10px] font-bold rounded-full uppercase tracking-wider mb-3">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                  <span>Instant Lead Intake</span>
                </div>
                <h3 className="text-xl font-extrabold text-[#0F172A] mb-1">
                  Request EPF Sanity Check
                </h3>
                <p className="text-xs text-[#64748B] mb-6">
                  Submit details for an immediate compliance health review by our senior partners.
                </p>

                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    onOpenConsultationModal();
                  }}
                  className="space-y-4"
                >
                  <div>
                    <label className="text-[11px] font-bold text-[#94A3B8] uppercase tracking-wide block mb-1">
                      Company Name
                    </label>
                    <input
                      type="text"
                      placeholder="e.g. Acme Tech India Pvt Ltd"
                      required
                      className="w-full px-4 py-3 bg-[#F8FAFC] border border-slate-200 rounded-xl text-xs font-semibold text-[#0F172A] focus:outline-none focus:ring-2 focus:ring-blue-500/20"
                    />
                  </div>

                  <div>
                    <label className="text-[11px] font-bold text-[#94A3B8] uppercase tracking-wide block mb-1">
                      Primary Service Requirement
                    </label>
                    <select className="w-full px-4 py-3 bg-[#F8FAFC] border border-slate-200 rounded-xl text-xs font-semibold text-[#0F172A] focus:outline-none">
                      <option>For Organizations (Monthly ECR & Compliance)</option>
                      <option>Complex Case (EPFO 14B / 7Q Notice Defense)</option>
                      <option>Statutory EPF Audit & Inspection Support</option>
                      <option>Multi-UAN Consolidation & Joint Declarations</option>
                    </select>
                  </div>

                  <button
                    type="submit"
                    className="w-full bg-blue-600 hover:bg-blue-700 text-white py-3.5 rounded-xl font-bold text-xs uppercase tracking-wider shadow-md shadow-blue-200 transition-all"
                  >
                    Start Free Assessment
                  </button>
                  <p className="text-center text-[10px] text-[#94A3B8] uppercase tracking-wider font-semibold">
                    Response within 2 business hours • SLA Guaranteed
                  </p>
                </form>
              </div>
            </div>
          </section>

          {/* Solutions Overview Grid */}
          <section className="bg-white border-y border-slate-200 py-16">
            <div className="max-w-7xl mx-auto px-6">
              <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
                <div>
                  <h4 className="text-xs font-bold text-[#94A3B8] uppercase tracking-widest mb-1">
                    End-to-End Practice Areas
                  </h4>
                  <h2 className="text-3xl font-extrabold text-[#0F172A] tracking-tight">
                    Comprehensive EPF & Statutory Ecosystem
                  </h2>
                </div>
                <button
                  onClick={() => onSelectTab('services')}
                  className="text-xs font-bold text-blue-600 hover:text-blue-700 flex items-center gap-1 uppercase tracking-wider"
                >
                  <span>View All Services</span>
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {/* For Organizations */}
                <div className="bg-[#F8FAFC] border border-slate-200 p-8 rounded-3xl hover:shadow-xl transition-all space-y-4 group">
                  <div className="w-12 h-12 bg-blue-100 text-blue-600 rounded-2xl flex items-center justify-center font-bold">
                    <Building className="w-6 h-6 text-blue-600" />
                  </div>
                  <h3 className="text-xl font-extrabold text-[#0F172A] group-hover:text-blue-600 transition-colors">
                    For Organizations
                  </h3>
                  <p className="text-xs text-[#64748B] leading-relaxed">
                    Turnkey statutory management for SMEs and corporates. 100% timely ECR filing, Form 11 digital onboarding, and ESIC/LWF integration.
                  </p>
                  <ul className="space-y-2 text-xs text-[#1E293B] pt-2 font-medium">
                    <li className="flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-blue-600 shrink-0" />
                      <span>Monthly ECR filing before 15th deadline</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-blue-600 shrink-0" />
                      <span>New joinee Form 11 & UAN generation</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-blue-600 shrink-0" />
                      <span>Quarterly statutory health-check certificate</span>
                    </li>
                  </ul>
                  <button
                    onClick={() => onSelectTab('services')}
                    className="pt-2 text-xs font-bold text-blue-600 flex items-center gap-1.5 uppercase tracking-wider"
                  >
                    <span>Learn Process & SLAs</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>

                {/* Complex Cases */}
                <div className="bg-[#F8FAFC] border border-slate-200 p-8 rounded-3xl hover:shadow-xl transition-all space-y-4 group">
                  <div className="w-12 h-12 bg-amber-100 text-amber-700 rounded-2xl flex items-center justify-center font-bold">
                    <Scale className="w-6 h-6 text-amber-700" />
                  </div>
                  <h3 className="text-xl font-extrabold text-[#0F172A] group-hover:text-amber-700 transition-colors">
                    Complex Case Representation
                  </h3>
                  <p className="text-xs text-[#64748B] leading-relaxed">
                    Specialized legal defense for EPFO Section 7A inquiry proceedings, Section 14B penal damages, 7Q interest waivers, and multi-member UAN disputes.
                  </p>
                  <ul className="space-y-2 text-xs text-[#1E293B] pt-2 font-medium">
                    <li className="flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-amber-700 shrink-0" />
                      <span>Written defense briefs citing High Court precedents</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-amber-700 shrink-0" />
                      <span>Personal representation before Regional PF Commissioner</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-amber-700 shrink-0" />
                      <span>Defunct company employee claim recovery</span>
                    </li>
                  </ul>
                  <button
                    onClick={() => onSelectTab('services')}
                    className="pt-2 text-xs font-bold text-amber-700 flex items-center gap-1.5 uppercase tracking-wider"
                  >
                    <span>Explore Legal Defense</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>

                {/* Statutory Audit */}
                <div className="bg-[#F8FAFC] border border-slate-200 p-8 rounded-3xl hover:shadow-xl transition-all space-y-4 group">
                  <div className="w-12 h-12 bg-emerald-100 text-emerald-700 rounded-2xl flex items-center justify-center font-bold">
                    <ShieldCheck className="w-6 h-6 text-emerald-700" />
                  </div>
                  <h3 className="text-xl font-extrabold text-[#0F172A] group-hover:text-emerald-700 transition-colors">
                    Statutory Audits & Inspection
                  </h3>
                  <p className="text-xs text-[#64748B] leading-relaxed">
                    Rigorous pre-inspection audits of salary ledgers, Form 3A/6A registers, and contractor EPF compliance verification to eliminate legal risk.
                  </p>
                  <ul className="space-y-2 text-xs text-[#1E293B] pt-2 font-medium">
                    <li className="flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-emerald-700 shrink-0" />
                      <span>Contractor principal employer liability audit</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-emerald-700 shrink-0" />
                      <span>Form 11 & Joint Dec audit trail validation</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-emerald-700 shrink-0" />
                      <span>Mock EPFO squad inspection drill</span>
                    </li>
                  </ul>
                  <button
                    onClick={() => onSelectTab('services')}
                    className="pt-2 text-xs font-bold text-emerald-700 flex items-center gap-1.5 uppercase tracking-wider"
                  >
                    <span>Schedule Statutory Audit</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </div>
          </section>

          {/* Interactive Calculator Section */}
          <section className="max-w-7xl mx-auto px-6">
            <EPFCalculatorWidget onOpenConsultationModal={onOpenConsultationModal} />
          </section>
        </>
      )}

      {/* ================= SERVICES TAB ================= */}
      {currentTab === 'services' && (
        <section className="max-w-7xl mx-auto px-6 space-y-12">
          <div className="text-center max-w-2xl mx-auto space-y-3">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 bg-blue-50 text-blue-600 rounded-full text-xs font-extrabold uppercase tracking-wider">
              <span>Detailed Solutions & Process SLAs</span>
            </div>
            <h1 className="text-4xl font-extrabold text-[#0F172A] tracking-tight">
              Specialized Statutory EPF & Labour Services
            </h1>
            <p className="text-sm text-[#64748B]">
              Rigorous, legally binding compliance solutions backed by experienced advocates and retired EPFO commissioners.
            </p>
          </div>

          {/* Solution 1: For Organizations */}
          <div className="bg-white border border-slate-200 rounded-3xl p-8 md:p-10 shadow-xl space-y-6">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-100 pb-6">
              <div className="flex items-center gap-4">
                <div className="w-14 h-14 bg-blue-50 text-blue-600 rounded-2xl flex items-center justify-center font-bold">
                  <Building className="w-7 h-7 text-blue-600" />
                </div>
                <div>
                  <h2 className="text-2xl font-extrabold text-[#0F172A]">
                    For Organizations (Retainer Practice)
                  </h2>
                  <p className="text-xs text-[#64748B]">
                    Complete monthly ECR, Form 11 onboarding, ESIC, LWF, and statutory audit readiness for SMEs and Enterprises.
                  </p>
                </div>
              </div>
              <button
                onClick={onOpenConsultationModal}
                className="bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs uppercase tracking-wider px-6 py-3 rounded-full shadow-md"
              >
                Inquire For Retainer
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="bg-[#F8FAFC] p-5 rounded-2xl border border-slate-200">
                <h3 className="font-bold text-[#0F172A] text-sm mb-2">1. Monthly ECR & Filing</h3>
                <p className="text-xs text-[#64748B]">
                  Upload salary register by 10th; ECR generated and deposited before statutory deadline of 15th guaranteed.
                </p>
              </div>

              <div className="bg-[#F8FAFC] p-5 rounded-2xl border border-slate-200">
                <h3 className="font-bold text-[#0F172A] text-sm mb-2">2. Onboarding & Form 11 SOP</h3>
                <p className="text-xs text-[#64748B]">
                  New joinee verification, UAN generation, Aadhaar seeding, and Joint Declaration submission on Unified Portal.
                </p>
              </div>

              <div className="bg-[#F8FAFC] p-5 rounded-2xl border border-slate-200">
                <h3 className="font-bold text-[#0F172A] text-sm mb-2">3. Statutory Health Certificate</h3>
                <p className="text-xs text-[#64748B]">
                  Quarterly compliance audit report signed by Senior Compliance Auditor for board & investor review.
                </p>
              </div>
            </div>
          </div>

          {/* Solution 2: Complex Dispute Representation */}
          <div className="bg-white border border-slate-200 rounded-3xl p-8 md:p-10 shadow-xl space-y-6">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-100 pb-6">
              <div className="flex items-center gap-4">
                <div className="w-14 h-14 bg-amber-50 text-amber-700 rounded-2xl flex items-center justify-center font-bold">
                  <Scale className="w-7 h-7 text-amber-700" />
                </div>
                <div>
                  <h2 className="text-2xl font-extrabold text-[#0F172A]">
                    Complex Case Resolution & EPFO Defense
                  </h2>
                  <p className="text-xs text-[#64748B]">
                    Representation for Sec 7A inquiries, Sec 14B damages, 7Q interest petitions, and defunct company employee claim recovery.
                  </p>
                </div>
              </div>
              <button
                onClick={onOpenConsultationModal}
                className="bg-[#0F172A] hover:bg-slate-800 text-white font-bold text-xs uppercase tracking-wider px-6 py-3 rounded-full shadow-md"
              >
                Book Case Assessment
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="bg-[#F8FAFC] p-5 rounded-2xl border border-slate-200">
                <h3 className="font-bold text-[#0F172A] text-sm mb-2">Notice Analysis & Calculation</h3>
                <p className="text-xs text-[#64748B]">
                  Detailed audit of EPFO demand order, identifying accounting errors, grace period exemptions, and double-count penalties.
                </p>
              </div>

              <div className="bg-[#F8FAFC] p-5 rounded-2xl border border-slate-200">
                <h3 className="font-bold text-[#0F172A] text-sm mb-2">RPFC Hearing Representation</h3>
                <p className="text-xs text-[#64748B]">
                  Physical and digital representation by Senior Advocates before Regional PF Commissioners (RPFC).
                </p>
              </div>

              <div className="bg-[#F8FAFC] p-5 rounded-2xl border border-slate-200">
                <h3 className="font-bold text-[#0F172A] text-sm mb-2">High Court Appeal & Stay Brief</h3>
                <p className="text-xs text-[#64748B]">
                  Preparation of CGIT appeals or High Court writ petitions seeking stay on coercive bank attachment orders.
                </p>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* ================= PRICING TAB ================= */}
      {currentTab === 'pricing' && (
        <section className="max-w-7xl mx-auto px-6 space-y-12">
          <div className="text-center max-w-2xl mx-auto space-y-3">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 bg-blue-50 text-blue-600 rounded-full text-xs font-extrabold uppercase tracking-wider">
              <span>Transparent Statutory Retainers</span>
            </div>
            <h1 className="text-4xl font-extrabold text-[#0F172A] tracking-tight">
              Pricing Packages & SLA Guarantees
            </h1>
            <p className="text-sm text-[#64748B]">
              No hidden fees. Transparent monthly retainers tailored for growing SMEs, Large Enterprises, and Legal Notice Disputes.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {CONSULTATION_PACKAGES.map((pkg) => (
              <div
                key={pkg.id}
                className={`bg-white rounded-3xl p-8 flex flex-col justify-between transition-all relative ${
                  pkg.highlighted
                    ? 'border-2 border-blue-600 shadow-2xl shadow-blue-100 scale-105'
                    : 'border border-slate-200 shadow-xl'
                }`}
              >
                {pkg.badge && (
                  <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 bg-blue-600 text-white text-[10px] font-extrabold px-3 py-1 rounded-full uppercase tracking-wider shadow-sm">
                    {pkg.badge}
                  </div>
                )}

                <div className="space-y-4">
                  <h3 className="text-2xl font-extrabold text-[#0F172A]">{pkg.title}</h3>
                  <p className="text-xs text-[#94A3B8] font-bold uppercase tracking-wider">{pkg.targetAudience}</p>

                  <div className="py-2 border-y border-slate-100">
                    <span className="text-3xl font-extrabold text-[#0F172A]">{pkg.price}</span>
                    <span className="text-xs text-[#64748B] font-medium ml-1">/ {pkg.billingPeriod}</span>
                  </div>

                  <p className="text-xs text-[#64748B] leading-relaxed">{pkg.description}</p>

                  <div className="space-y-2.5 pt-2">
                    <span className="text-[10px] font-bold text-[#94A3B8] uppercase tracking-wider block">
                      What's Included:
                    </span>
                    {pkg.features.map((feat, i) => (
                      <div key={i} className="flex items-start gap-2 text-xs text-[#1E293B]">
                        <CheckCircle2 className="w-4 h-4 text-blue-600 shrink-0 mt-0.5" />
                        <span>{feat}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <button
                  onClick={onOpenConsultationModal}
                  className={`w-full mt-8 py-3.5 rounded-xl font-bold text-xs uppercase tracking-wider transition-all ${
                    pkg.highlighted
                      ? 'bg-blue-600 hover:bg-blue-700 text-white shadow-md shadow-blue-200'
                      : 'bg-[#0F172A] hover:bg-slate-800 text-white'
                  }`}
                >
                  {pkg.ctaText}
                </button>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* ================= RESOURCES TAB ================= */}
      {currentTab === 'resources' && (
        <section className="max-w-7xl mx-auto px-6 space-y-10">
          <div className="text-center max-w-2xl mx-auto space-y-3">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 bg-blue-50 text-blue-600 rounded-full text-xs font-extrabold uppercase tracking-wider">
              <span>Knowledge Center & FAQs</span>
            </div>
            <h1 className="text-4xl font-extrabold text-[#0F172A] tracking-tight">
              EPF Guides, Circulars & Legal FAQs
            </h1>
            <p className="text-sm text-[#64748B]">
              Search our expert knowledge base, download official EPFO templates, and find authoritative answers to statutory questions.
            </p>
          </div>

          {/* Search Bar */}
          <div className="max-w-xl mx-auto relative">
            <Search className="w-5 h-5 text-slate-400 absolute left-4 top-3.5" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search EPF notices, 14B, 7Q, Joint Declaration, Form 11..."
              className="w-full pl-12 pr-4 py-3.5 bg-white border border-slate-200 rounded-2xl text-xs font-semibold text-[#0F172A] shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20"
            />
          </div>

          {/* Downloadable Guides */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {filteredArticles.map((art) => (
              <div key={art.id} className="bg-white p-6 rounded-3xl border border-slate-200 shadow-md flex flex-col justify-between space-y-4">
                <div className="space-y-2">
                  <div className="flex items-center justify-between text-[10px] font-bold">
                    <span className="text-blue-600 bg-blue-50 px-2.5 py-0.5 rounded-full border border-blue-100 uppercase tracking-wider">
                      {art.category}
                    </span>
                    <span className="text-[#94A3B8]">{art.publishedDate}</span>
                  </div>
                  <h3 className="font-extrabold text-sm text-[#0F172A] line-clamp-2">{art.title}</h3>
                  <p className="text-xs text-[#64748B] line-clamp-3">{art.summary}</p>
                </div>

                {art.downloadableTemplate && (
                  <button
                    onClick={() => alert(`Downloading template: ${art.downloadableTemplate}`)}
                    className="w-full bg-[#F8FAFC] hover:bg-slate-100 text-[#0F172A] border border-slate-200 py-2.5 rounded-xl text-xs font-bold flex items-center justify-center gap-2 transition-all"
                  >
                    <Download className="w-4 h-4 text-blue-600" />
                    <span>Download {art.downloadableTemplate}</span>
                  </button>
                )}
              </div>
            ))}
          </div>

          {/* FAQs Accordion */}
          <div className="bg-white rounded-3xl border border-slate-200 p-8 shadow-xl space-y-6">
            <h3 className="text-2xl font-extrabold text-[#0F172A]">Frequently Asked Questions</h3>

            {/* Category Filter */}
            <div className="flex gap-2 border-b border-slate-100 pb-4 overflow-x-auto">
              {['All', 'Organizations', 'Complex Disputes', 'Individual Claims', 'Portal & Billing'].map((cat) => (
                <button
                  key={cat}
                  onClick={() => setSelectedFaqCategory(cat)}
                  className={`text-xs font-bold px-3.5 py-1.5 rounded-full transition-all shrink-0 ${
                    selectedFaqCategory === cat
                      ? 'bg-blue-600 text-white'
                      : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

            <div className="space-y-4">
              {filteredFaqs.map((faq, i) => (
                <div key={i} className="bg-[#F8FAFC] p-5 rounded-2xl border border-slate-200 space-y-2">
                  <h4 className="font-bold text-sm text-[#0F172A] flex items-center gap-2">
                    <HelpCircle className="w-4 h-4 text-blue-600 shrink-0" />
                    <span>{faq.question}</span>
                  </h4>
                  <p className="text-xs text-[#64748B] leading-relaxed pl-6">{faq.answer}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ================= ABOUT TAB ================= */}
      {currentTab === 'about' && (
        <section className="max-w-7xl mx-auto px-6 space-y-12">
          {/* Brand Logo Showcase Card */}
          <div className="bg-[#0F172A] text-white rounded-3xl p-8 md:p-12 shadow-2xl border border-slate-800 flex flex-col md:flex-row items-center justify-between gap-8">
            <div className="space-y-3 text-center md:text-left">
              <div className="inline-flex items-center gap-2 px-3 py-1 bg-blue-500/10 border border-blue-500/20 rounded-full">
                <span className="w-2 h-2 rounded-full bg-blue-400 animate-pulse"></span>
                <span className="text-blue-400 text-xs font-bold uppercase tracking-wider">Official Practice Emblem</span>
              </div>
              <h2 className="text-3xl font-extrabold text-white tracking-tight">
                ARIHANT CONSULTANCY SERVICES
              </h2>
              <p className="text-blue-300 font-semibold text-sm tracking-wide">
                Your Compliance. Our Responsibility.
              </p>
              <p className="text-slate-400 text-xs max-w-xl leading-relaxed">
                Empowering over 200+ corporate clients across India with statutory compliance accuracy, digital portal automation, and fearless legal representation in 7A/14B proceedings.
              </p>
            </div>
            <div className="bg-white p-5 rounded-3xl shadow-xl border border-slate-200 shrink-0">
              <img
                src="/logo.jpg"
                alt="Arihant Consultancy Services Official Logo"
                referrerPolicy="no-referrer"
                className="h-44 md:h-56 w-auto object-contain rounded-2xl"
              />
            </div>
          </div>

          <div className="text-center max-w-2xl mx-auto space-y-3">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 bg-blue-50 text-blue-600 rounded-full text-xs font-extrabold uppercase tracking-wider">
              <span>Trusted Leadership & Credentials</span>
            </div>
            <h1 className="text-4xl font-extrabold text-[#0F172A] tracking-tight">
              About ARIHANT CONSULTANCY SERVICES
            </h1>
            <p className="text-sm text-[#64748B]">
              Founded in 2001, Arihant Consultancy Services is India's premier statutory EPF and Labour Law practice with over 25 years of courtroom and EPFO advisory excellence.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="bg-white p-8 rounded-3xl border-2 border-blue-600/30 shadow-xl space-y-4 relative">
              <div className="absolute top-4 right-4 bg-blue-600 text-white text-[10px] font-extrabold px-3 py-1 rounded-full uppercase tracking-wider">
                Key Practitioner
              </div>
              <div className="w-14 h-14 bg-blue-600 text-white rounded-2xl flex items-center justify-center font-bold text-xl shadow-md">
                VK
              </div>
              <div>
                <h3 className="text-xl font-extrabold text-[#0F172A]">Vipin Khona</h3>
                <p className="text-xs font-bold text-blue-600 uppercase tracking-wider">Consultant & Practitioner</p>
              </div>
              <p className="text-xs text-[#64748B] leading-relaxed">
                Senior Compliance Practitioner specializing in end-to-end statutory registration, audit defense, and monthly return filing across Labour Law regulations.
              </p>
              <div className="pt-2 border-t border-slate-100 space-y-1.5 text-xs text-slate-700 font-medium">
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-blue-600 shrink-0" />
                  <span>E.S.I.C & P.F Statutory Registration</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-blue-600 shrink-0" />
                  <span>Contract Labour License & M.L.W.F</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-blue-600 shrink-0" />
                  <span>Professional Tax Act & Shop License</span>
                </div>
              </div>
            </div>

            <div className="bg-white p-8 rounded-3xl border border-slate-200 shadow-xl space-y-4">
              <div className="w-14 h-14 bg-slate-800 text-white rounded-2xl flex items-center justify-center font-bold text-xl shadow-md">
                AJ
              </div>
              <div>
                <h3 className="text-xl font-extrabold text-[#0F172A]">Adv. Arihant Jain</h3>
                <p className="text-xs font-bold text-blue-600 uppercase tracking-wider">Senior Legal Counsel</p>
              </div>
              <p className="text-xs text-[#64748B] leading-relaxed">
                Practicing Advocate before High Court & CGIT. Successfully defended over 4,000 corporate clients against EPFO 14B damages orders and 7Q interest notices.
              </p>
            </div>

            <div className="bg-white p-8 rounded-3xl border border-slate-200 shadow-xl space-y-4">
              <div className="w-14 h-14 bg-slate-100 text-[#0F172A] rounded-2xl flex items-center justify-center font-bold text-xl shadow-md">
                SV
              </div>
              <div>
                <h3 className="text-xl font-extrabold text-[#0F172A]">Shri S. K. Verma</h3>
                <p className="text-xs font-bold text-slate-600 uppercase tracking-wider">Senior Advisor (Retd. Addl. Central PF Commissioner)</p>
              </div>
              <p className="text-xs text-[#64748B] leading-relaxed">
                32 years of statutory experience within the EPFO. Expert on trust exemptions, unexempted PF audits, and complex multi-region ECR reconciliations.
              </p>
            </div>
          </div>
        </section>
      )}

      {/* ================= CONTACT TAB ================= */}
      {currentTab === 'contact' && (
        <section className="max-w-7xl mx-auto px-6 space-y-12">
          <div className="text-center max-w-2xl mx-auto space-y-3">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 bg-blue-50 text-blue-600 rounded-full text-xs font-extrabold uppercase tracking-wider">
              <span>Office Location</span>
            </div>
            <h1 className="text-4xl font-extrabold text-[#0F172A] tracking-tight">
              Get in Touch with Arihant Consultancy Services
            </h1>
            <p className="text-sm text-[#64748B]">
              Visit our office in Mulund West, Mumbai, or submit an immediate inquiry.
            </p>
          </div>

          {/* Official Digital Business Card Showcase */}
          <div className="bg-[#F8FAFC] border border-slate-200 rounded-3xl p-6 md:p-10 shadow-xl space-y-6">
            <div className="text-center max-w-xl mx-auto space-y-1">
              <span className="text-[10px] font-extrabold text-blue-600 uppercase tracking-widest bg-blue-50 px-3 py-1 rounded-full border border-blue-100">
                Official Visiting Card Credentials
              </span>
              <h2 className="text-2xl font-extrabold text-[#0F172A] tracking-tight">
                Arihant Consultancy Services Business Card
              </h2>
            </div>

            {/* Business Card Representation */}
            <div className="max-w-4xl mx-auto bg-white border border-slate-200 rounded-3xl shadow-2xl overflow-hidden grid grid-cols-1 lg:grid-cols-12 text-[#0F172A]">
              {/* Left Column - Firm & Contact Info */}
              <div className="lg:col-span-7 p-6 sm:p-8 space-y-6 flex flex-col justify-between">
                <div className="space-y-4">
                  <div>
                    <h3 className="text-2xl sm:text-3xl font-black text-blue-900 tracking-tight leading-none">
                      ARIHANT
                    </h3>
                    <h3 className="text-2xl sm:text-3xl font-black text-blue-600 tracking-tight leading-tight">
                      CONSULTANCY SERVICES
                    </h3>
                    <div className="h-1 w-20 bg-blue-600 mt-2 rounded-full" />
                  </div>

                  <p className="text-[11px] font-bold text-slate-700 tracking-wide leading-relaxed uppercase">
                    E.S.I.C, P.F, CONTRACT LABOUR LICENSE, M.L.W.F, PROFESSIONAL TAX ACT, AND SHOP LICENSE REGISTRATION.
                  </p>
                </div>

                <div className="space-y-3 pt-4 border-t border-slate-100 text-xs font-semibold">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-full bg-blue-600 text-white flex items-center justify-center shrink-0">
                      <Phone className="w-4 h-4" />
                    </div>
                    <span className="text-slate-900 font-bold text-sm">9867302873 / 8169320461</span>
                  </div>

                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-full bg-blue-600 text-white flex items-center justify-center shrink-0">
                      <Mail className="w-4 h-4" />
                    </div>
                    <span className="text-slate-800 font-medium">vipinkhona@gmail.com</span>
                  </div>

                  <div className="flex items-start gap-3">
                    <div className="w-8 h-8 rounded-full bg-blue-600 text-white flex items-center justify-center shrink-0 mt-0.5">
                      <MapPin className="w-4 h-4" />
                    </div>
                    <span className="text-slate-800 leading-snug font-medium">
                      13, Arihant Shopping Centre, 1st floor Opp Railway Station Mulund West, Mumbai-400080
                    </span>
                  </div>
                </div>
              </div>

              {/* Right Column - Dark Navy Practitioner Block */}
              <div className="lg:col-span-5 bg-[#0F172A] text-white p-6 sm:p-8 flex flex-col items-center justify-between text-center relative overflow-hidden">
                <div className="space-y-4 my-auto">
                  <div className="w-24 h-24 sm:w-28 sm:h-28 rounded-full bg-slate-800 border-4 border-white shadow-2xl flex items-center justify-center mx-auto text-2xl font-black text-blue-400">
                    VK
                  </div>
                  <div>
                    <h4 className="text-xl sm:text-2xl font-black tracking-tight uppercase text-white">
                      VIPIN KHONA
                    </h4>
                    <div className="h-0.5 w-12 bg-blue-500 mx-auto my-1.5" />
                    <p className="text-xs font-bold text-blue-300 uppercase tracking-wider">
                      Consultant & Practitioner
                    </p>
                  </div>
                </div>

                <div className="grid grid-cols-3 gap-2 w-full pt-6 border-t border-slate-800 text-[9px] font-bold tracking-wider text-slate-300 uppercase">
                  <div className="flex flex-col items-center gap-1">
                    <CheckCircle2 className="w-3.5 h-3.5 text-blue-400" />
                    <span>Trusted Advice</span>
                  </div>
                  <div className="flex flex-col items-center gap-1">
                    <ShieldCheck className="w-3.5 h-3.5 text-blue-400" />
                    <span>Professional Solutions</span>
                  </div>
                  <div className="flex flex-col items-center gap-1">
                    <Award className="w-3.5 h-3.5 text-blue-400" />
                    <span>Committed To Growth</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="max-w-2xl mx-auto w-full">
            {BRANCH_LOCATIONS.map((b) => (
              <div key={b.city} className="bg-white p-6 rounded-3xl border border-slate-200 shadow-md space-y-3">
                <div className="flex items-center justify-between">
                  <span className="font-extrabold text-sm text-[#0F172A]">{b.city}</span>
                  {b.isHQ && (
                    <span className="text-[9px] bg-blue-100 text-blue-700 font-extrabold px-2 py-0.5 rounded-full uppercase">
                      HQ
                    </span>
                  )}
                </div>
                <p className="text-xs text-[#64748B] leading-relaxed flex items-start gap-1.5">
                  <MapPin className="w-3.5 h-3.5 text-blue-600 shrink-0 mt-0.5" />
                  <span>{b.address}</span>
                </p>
                <div className="pt-2 text-xs font-mono text-[#0F172A] font-semibold space-y-1">
                  <div className="flex items-center gap-2">
                    <Phone className="w-3.5 h-3.5 text-blue-600" />
                    <span>{b.phone}</span>
                  </div>
                  <div className="flex items-center gap-2 text-[11px] text-slate-500">
                    <Mail className="w-3.5 h-3.5 text-blue-600" />
                    <span>{b.email}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}
    </div>
  );
};
