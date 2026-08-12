import React, { useState, useEffect } from 'react';
import {
  ShieldCheck,
  Lock,
  PlusCircle,
  FileText,
  Calendar,
  DollarSign,
  MessageSquare,
  Upload,
  CheckCircle2,
  Clock,
  AlertTriangle,
  Send,
  Download,
  Filter,
  Eye,
  CreditCard,
  User,
  Building,
  RefreshCw,
  Search,
  ChevronRight,
  Sparkles,
  FileCheck
} from 'lucide-react';
import { UserRole, ComplianceCase, CaseDocument, ClientInvoice } from '../types';
import { COMPLIANCE_EVENTS } from '../data/mockData';

interface ClientPortalProps {
  userRole: UserRole;
  onChangeUserRole: (role: UserRole) => void;
  onOpenConsultationModal: () => void;
}

export const ClientPortal: React.FC<ClientPortalProps> = ({
  userRole,
  onChangeUserRole,
  onOpenConsultationModal
}) => {
  const [activePortalTab, setActivePortalTab] = useState<'overview' | 'intake' | 'cases' | 'documents' | 'billing' | 'calendar'>('overview');

  const [cases, setCases] = useState<ComplianceCase[]>([]);
  const [documents, setDocuments] = useState<CaseDocument[]>([]);
  const [invoices, setInvoices] = useState<ClientInvoice[]>([]);
  const [loading, setLoading] = useState<boolean>(true);

  const [selectedCaseId, setSelectedCaseId] = useState<string | null>(null);
  const [newMessageText, setNewMessageText] = useState<string>('');

  // New Case Intake Form State
  const [intakeTitle, setIntakeTitle] = useState('');
  const [intakeCategory, setIntakeCategory] = useState<ComplianceCase['issueCategory']>('EPFO Inspection & Penalty');
  const [intakePriority, setIntakePriority] = useState<ComplianceCase['priority']>('High');
  const [intakeDescription, setIntakeDescription] = useState('');
  const [intakeClientName, setIntakeClientName] = useState('Apex Logistics India Pvt Ltd');

  // File upload state
  const [uploadTitle, setUploadTitle] = useState('');
  const [uploadCategory, setUploadCategory] = useState<CaseDocument['category']>('EPFO Notice');

  useEffect(() => {
    fetchPortalData();
  }, []);

  const fetchPortalData = async () => {
    setLoading(true);
    try {
      const [cRes, dRes, iRes] = await Promise.all([
        fetch('/api/cases'),
        fetch('/api/documents'),
        fetch('/api/invoices')
      ]);

      const [cData, dData, iData] = await Promise.all([
        cRes.json(),
        dRes.json(),
        iRes.json()
      ]);

      setCases(cData);
      setDocuments(dData);
      setInvoices(iData);
      if (cData.length > 0) setSelectedCaseId(cData[0].id);
    } catch (err) {
      console.error("Error fetching portal data:", err);
    } finally {
      setLoading(false);
    }
  };

  const handleCreateCase = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!intakeTitle.trim() || !intakeDescription.trim()) return;

    try {
      const res = await fetch('/api/cases', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          clientName: intakeClientName,
          userRole: userRole,
          title: intakeTitle,
          issueCategory: intakeCategory,
          priority: intakePriority,
          description: intakeDescription
        })
      });

      const data = await res.json();
      if (data.success) {
        setCases((prev) => [data.caseItem, ...prev]);
        setSelectedCaseId(data.caseItem.id);
        setActivePortalTab('cases');
        // Reset intake
        setIntakeTitle('');
        setIntakeDescription('');
      }
    } catch (err) {
      console.error("Error creating case:", err);
    }
  };

  const handleSendMessage = async (caseId: string) => {
    if (!newMessageText.trim()) return;

    try {
      const res = await fetch(`/api/cases/${caseId}/messages`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          sender: userRole === 'consultant_admin' ? 'Adv. Arihant Jain' : 'Client Representative',
          role: userRole === 'consultant_admin' ? 'Consultant' : 'Client',
          text: newMessageText
        })
      });

      const data = await res.json();
      if (data.success) {
        setCases((prev) =>
          prev.map((c) =>
            c.id === caseId ? { ...c, messages: [...c.messages, data.message] } : c
          )
        );
        setNewMessageText('');
      }
    } catch (err) {
      console.error("Error sending message:", err);
    }
  };

  const handleUploadDocument = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!uploadTitle.trim() || !selectedCaseId) return;

    try {
      const res = await fetch('/api/documents', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          caseId: selectedCaseId,
          title: uploadTitle,
          category: uploadCategory,
          uploadedBy: userRole === 'consultant_admin' ? 'Consultant Office' : 'Client User'
        })
      });

      const data = await res.json();
      if (data.success) {
        setDocuments((prev) => [data.document, ...prev]);
        setUploadTitle('');
      }
    } catch (err) {
      console.error("Error uploading document:", err);
    }
  };

  const handlePayInvoice = async (invoiceId: string) => {
    try {
      const res = await fetch(`/api/invoices/${invoiceId}/pay`, {
        method: 'POST'
      });
      const data = await res.json();
      if (data.success) {
        setInvoices((prev) =>
          prev.map((inv) => (inv.id === invoiceId ? { ...inv, status: 'Paid', paidAt: new Date().toISOString().split('T')[0] } : inv))
        );
      }
    } catch (err) {
      console.error("Error paying invoice:", err);
    }
  };

  const selectedCase = cases.find((c) => c.id === selectedCaseId) || cases[0];

  return (
    <div className="max-w-7xl mx-auto px-6 py-8 space-y-8">
      {/* Top Portal Header */}
      <div className="bg-[#0F172A] text-white p-6 md:p-8 rounded-3xl border border-slate-800 shadow-2xl flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div className="flex items-center gap-4">
          <img
            src="/logo.jpg"
            alt="Arihant Consultancy Services Logo"
            referrerPolicy="no-referrer"
            className="h-20 md:h-24 w-auto object-contain rounded-2xl shadow-xl border border-slate-700 bg-white p-1.5 shrink-0"
          />
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <span className="bg-emerald-500/20 text-emerald-400 text-[10px] font-extrabold px-3 py-1 rounded-full border border-emerald-500/30 uppercase tracking-wider flex items-center gap-1.5">
                <Lock className="w-3 h-3 text-emerald-400" />
                <span>Encrypted Client Vault Active</span>
              </span>
              <span className="text-slate-400 text-xs">• ISO 27001 Certified</span>
            </div>
            <h1 className="text-2xl md:text-3xl font-extrabold tracking-tight text-white">
              Client Compliance Portal
            </h1>
            <p className="text-xs text-[#94A3B8]">
              Logged in as: <strong className="text-white capitalize">{userRole.replace('_', ' ')}</strong> (Establishment: Apex Logistics India Pvt Ltd)
            </p>
          </div>
        </div>

        {/* Portal Navigation Pills */}
        <div className="flex flex-wrap gap-2 bg-slate-900 p-1.5 rounded-2xl border border-slate-800 shrink-0">
          {[
            { id: 'overview', label: 'Dashboard', icon: ShieldCheck },
            { id: 'intake', label: 'New Intake', icon: PlusCircle },
            { id: 'cases', label: 'Cases & Messages', icon: MessageSquare },
            { id: 'documents', label: 'Doc Vault', icon: FileText },
            { id: 'billing', label: 'Invoices', icon: DollarSign },
            { id: 'calendar', label: 'Calendar', icon: Calendar }
          ].map((t) => {
            const Icon = t.icon;
            const isActive = activePortalTab === t.id;
            return (
              <button
                key={t.id}
                onClick={() => setActivePortalTab(t.id as any)}
                className={`flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold transition-all ${
                  isActive
                    ? 'bg-blue-600 text-white shadow-md'
                    : 'text-slate-400 hover:text-white hover:bg-slate-800'
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
                <span>{t.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Loading state */}
      {loading ? (
        <div className="bg-white p-12 rounded-3xl border border-slate-200 text-center space-y-3">
          <RefreshCw className="w-8 h-8 text-blue-600 animate-spin mx-auto" />
          <p className="text-xs font-bold text-[#64748B] uppercase tracking-wider">Loading Portal Records...</p>
        </div>
      ) : (
        <>
          {/* ================= TAB 1: OVERVIEW DASHBOARD ================= */}
          {activePortalTab === 'overview' && (
            <div className="space-y-8">
              {/* Summary Stats Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm space-y-2">
                  <span className="text-[10px] font-extrabold text-[#94A3B8] uppercase tracking-wider block">
                    Active Compliance Cases
                  </span>
                  <div className="flex items-baseline justify-between">
                    <span className="text-3xl font-extrabold text-[#0F172A]">{cases.length}</span>
                    <span className="text-xs text-blue-600 font-bold bg-blue-50 px-2 py-0.5 rounded-full border border-blue-100">
                      In Progress
                    </span>
                  </div>
                  <p className="text-[11px] text-[#64748B]">2 High-Priority Legal Cases</p>
                </div>

                <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm space-y-2">
                  <span className="text-[10px] font-extrabold text-[#94A3B8] uppercase tracking-wider block">
                    SLA Deadline Countdown
                  </span>
                  <div className="flex items-baseline justify-between">
                    <span className="text-3xl font-extrabold text-amber-600">4 Days</span>
                    <span className="text-xs text-amber-800 font-bold bg-amber-50 px-2 py-0.5 rounded-full border border-amber-200">
                      RPFC Hearing
                    </span>
                  </div>
                  <p className="text-[11px] text-[#64748B]">Next EPFO hearing on Aug 16</p>
                </div>

                <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm space-y-2">
                  <span className="text-[10px] font-extrabold text-[#94A3B8] uppercase tracking-wider block">
                    Verified Documents
                  </span>
                  <div className="flex items-baseline justify-between">
                    <span className="text-3xl font-extrabold text-[#0F172A]">{documents.length}</span>
                    <span className="text-xs text-emerald-700 font-bold bg-emerald-50 px-2 py-0.5 rounded-full border border-emerald-200">
                      Audit Ready
                    </span>
                  </div>
                  <p className="text-[11px] text-[#64748B]">Encrypted ISO 27001 Storage</p>
                </div>

                <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm space-y-2">
                  <span className="text-[10px] font-extrabold text-[#94A3B8] uppercase tracking-wider block">
                    Pending Invoices
                  </span>
                  <div className="flex items-baseline justify-between">
                    <span className="text-3xl font-extrabold text-[#0F172A]">
                      ₹{invoices.filter((i) => i.status === 'Pending').reduce((a, b) => a + 41300, 0).toLocaleString('en-IN')}
                    </span>
                    <span className="text-xs text-slate-600 font-bold bg-slate-100 px-2 py-0.5 rounded-full">
                      GST Invoice
                    </span>
                  </div>
                  <p className="text-[11px] text-[#64748B]">Due date: 20 Aug 2026</p>
                </div>
              </div>

              {/* Active Cases Timeline Stepper Widget */}
              <div className="bg-white rounded-3xl border border-slate-200 p-8 shadow-xl space-y-6">
                <div className="flex items-center justify-between border-b border-slate-100 pb-4">
                  <div>
                    <h3 className="text-xl font-extrabold text-[#0F172A]">Primary Active Case Milestone Tracker</h3>
                    <p className="text-xs text-[#64748B] mt-0.5">{selectedCase?.title} ({selectedCase?.id})</p>
                  </div>
                  <button
                    onClick={() => setActivePortalTab('cases')}
                    className="text-xs font-bold text-blue-600 hover:text-blue-700 uppercase tracking-wider"
                  >
                    Manage Thread & Docs →
                  </button>
                </div>

                {/* Timeline Stepper */}
                <div className="grid grid-cols-1 md:grid-cols-5 gap-4 pt-2">
                  {selectedCase?.timeline.map((st, i) => (
                    <div
                      key={i}
                      className={`p-4 rounded-2xl border text-xs space-y-2 ${
                        st.status === 'Completed'
                          ? 'bg-emerald-50/60 border-emerald-200 text-emerald-950'
                          : st.status === 'In Progress'
                          ? 'bg-blue-50 border-blue-200 text-blue-950 font-bold'
                          : 'bg-[#F8FAFC] border-slate-200 text-slate-400'
                      }`}
                    >
                      <div className="flex items-center justify-between text-[10px] font-extrabold uppercase">
                        <span>Step {i + 1}</span>
                        <span
                          className={`px-2 py-0.5 rounded-full text-[9px] ${
                            st.status === 'Completed'
                              ? 'bg-emerald-200 text-emerald-900'
                              : st.status === 'In Progress'
                              ? 'bg-blue-200 text-blue-900 animate-pulse'
                              : 'bg-slate-200 text-slate-600'
                          }`}
                        >
                          {st.status}
                        </span>
                      </div>
                      <div className="font-extrabold text-[#0F172A]">{st.step}</div>
                      <div className="text-[10px] text-[#64748B] leading-tight">{st.note}</div>
                      <div className="text-[9px] font-mono text-slate-500 pt-1 border-t border-slate-200/50">
                        Date: {st.date}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Upcoming Compliance Calendar Snapshot */}
              <div className="bg-white rounded-3xl border border-slate-200 p-8 shadow-xl space-y-4">
                <div className="flex items-center justify-between border-b border-slate-100 pb-4">
                  <h3 className="text-xl font-extrabold text-[#0F172A]">Upcoming Statutory ECR Deadlines</h3>
                  <button
                    onClick={() => setActivePortalTab('calendar')}
                    className="text-xs font-bold text-blue-600 uppercase tracking-wider"
                  >
                    View Full Calendar →
                  </button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {COMPLIANCE_EVENTS.slice(0, 2).map((ev) => (
                    <div key={ev.id} className="bg-[#F8FAFC] border border-slate-200 p-4 rounded-2xl flex items-start gap-4">
                      <div className="w-12 h-12 bg-blue-100 text-blue-700 rounded-xl flex flex-col items-center justify-center shrink-0 font-bold">
                        <span className="text-[10px] uppercase">AUG</span>
                        <span className="text-lg leading-none">15</span>
                      </div>
                      <div className="space-y-1">
                        <span className="text-[10px] font-bold bg-amber-100 text-amber-800 px-2 py-0.5 rounded-full uppercase">
                          {ev.urgency}
                        </span>
                        <h4 className="font-bold text-xs text-[#0F172A]">{ev.title}</h4>
                        <p className="text-[11px] text-[#64748B]">{ev.description}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* ================= TAB 2: NEW CASE INTAKE ================= */}
          {activePortalTab === 'intake' && (
            <div className="bg-white rounded-3xl border border-slate-200 p-8 md:p-10 shadow-xl max-w-3xl mx-auto space-y-6">
              <div className="border-b border-slate-100 pb-4 space-y-1">
                <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-blue-50 text-blue-600 text-[10px] font-extrabold rounded-full uppercase tracking-wider">
                  <PlusCircle className="w-3.5 h-3.5" />
                  <span>Online Case Registration</span>
                </div>
                <h2 className="text-2xl font-extrabold text-[#0F172A]">Register New Case or EPFO Notice</h2>
                <p className="text-xs text-[#64748B]">
                  Submit details of your EPF dispute, notice, or ECR issue. Automatically assigned to senior advocate within 1 hour.
                </p>
              </div>

              <form onSubmit={handleCreateCase} className="space-y-4">
                <div>
                  <label className="text-[11px] font-bold text-[#94A3B8] uppercase tracking-wide block mb-1">
                    Company / Establishment Name
                  </label>
                  <input
                    type="text"
                    value={intakeClientName}
                    onChange={(e) => setIntakeClientName(e.target.value)}
                    required
                    className="w-full px-4 py-3 bg-[#F8FAFC] border border-slate-200 rounded-xl text-xs font-semibold text-[#0F172A] focus:outline-none focus:ring-2 focus:ring-blue-500/20"
                  />
                </div>

                <div>
                  <label className="text-[11px] font-bold text-[#94A3B8] uppercase tracking-wide block mb-1">
                    Case / Notice Subject Title
                  </label>
                  <input
                    type="text"
                    value={intakeTitle}
                    onChange={(e) => setIntakeTitle(e.target.value)}
                    placeholder="e.g. Reply to Sec 14B Notice for FY 2024-25"
                    required
                    className="w-full px-4 py-3 bg-[#F8FAFC] border border-slate-200 rounded-xl text-xs font-semibold text-[#0F172A] focus:outline-none focus:ring-2 focus:ring-blue-500/20"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="text-[11px] font-bold text-[#94A3B8] uppercase tracking-wide block mb-1">
                      Issue Category
                    </label>
                    <select
                      value={intakeCategory}
                      onChange={(e) => setIntakeCategory(e.target.value as any)}
                      className="w-full px-4 py-3 bg-[#F8FAFC] border border-slate-200 rounded-xl text-xs font-semibold text-[#0F172A] focus:outline-none"
                    >
                      <option value="EPFO Inspection & Penalty">EPFO Inspection & Penalty</option>
                      <option value="7Q & 14B Defense">7Q Interest & 14B Damages Waiver</option>
                      <option value="Monthly EPF Return">Monthly EPF Return & ECR Correction</option>
                      <option value="UAN & Member Records">Multi-UAN Consolidation & Joint Dec</option>
                      <option value="Statutory Audit">Statutory Audit & Inspection Readiness</option>
                    </select>
                  </div>

                  <div>
                    <label className="text-[11px] font-bold text-[#94A3B8] uppercase tracking-wide block mb-1">
                      Priority Level
                    </label>
                    <select
                      value={intakePriority}
                      onChange={(e) => setIntakePriority(e.target.value as any)}
                      className="w-full px-4 py-3 bg-[#F8FAFC] border border-slate-200 rounded-xl text-xs font-semibold text-[#0F172A] focus:outline-none"
                    >
                      <option value="Low">Low (General Query)</option>
                      <option value="Medium">Medium (Routine Retainer)</option>
                      <option value="High">High (RPFC Hearing Scheduled)</option>
                      <option value="Urgent Legal Notice">Urgent (Coercive Demand Order Issued)</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="text-[11px] font-bold text-[#94A3B8] uppercase tracking-wide block mb-1">
                    Detailed Description of Facts & Circumstances
                  </label>
                  <textarea
                    rows={4}
                    value={intakeDescription}
                    onChange={(e) => setIntakeDescription(e.target.value)}
                    placeholder="Provide details about the EPFO notice number, date of issue, demand amount, or UAN discrepancies..."
                    required
                    className="w-full px-4 py-3 bg-[#F8FAFC] border border-slate-200 rounded-xl text-xs font-medium text-[#0F172A] focus:outline-none focus:ring-2 focus:ring-blue-500/20"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs uppercase tracking-wider py-4 rounded-xl shadow-md shadow-blue-200 transition-all flex items-center justify-center gap-2"
                >
                  <PlusCircle className="w-4 h-4" />
                  <span>Submit Case & Assign Senior Consultant</span>
                </button>
              </form>
            </div>
          )}

          {/* ================= TAB 3: CASES & THREADED MESSAGES ================= */}
          {activePortalTab === 'cases' && (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
              {/* Left Case Selector */}
              <div className="lg:col-span-5 space-y-3">
                <h3 className="text-sm font-extrabold text-[#0F172A] uppercase tracking-wider">
                  Active Cases ({cases.length})
                </h3>
                <div className="space-y-3">
                  {cases.map((c) => (
                    <div
                      key={c.id}
                      onClick={() => setSelectedCaseId(c.id)}
                      className={`p-5 rounded-2xl border cursor-pointer transition-all space-y-2 ${
                        selectedCaseId === c.id
                          ? 'bg-blue-50/70 border-blue-500 shadow-md'
                          : 'bg-white border-slate-200 hover:border-slate-300'
                      }`}
                    >
                      <div className="flex items-center justify-between text-[10px] font-bold">
                        <span className="text-blue-600 font-mono">{c.id}</span>
                        <span className="bg-amber-100 text-amber-800 px-2 py-0.5 rounded-full uppercase">
                          {c.status}
                        </span>
                      </div>
                      <h4 className="font-extrabold text-xs text-[#0F172A] leading-tight">{c.title}</h4>
                      <p className="text-[11px] text-[#64748B] line-clamp-2">{c.description}</p>
                      <div className="flex items-center justify-between text-[10px] text-slate-500 pt-1 border-t border-slate-100">
                        <span>Assigned: {c.assignedConsultant}</span>
                        <span className="font-bold text-blue-700">SLA: {c.slaDaysRemaining}d</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Right Message Thread & Case Detail */}
              {selectedCase && (
                <div className="lg:col-span-7 bg-white rounded-3xl border border-slate-200 p-6 md:p-8 shadow-xl flex flex-col h-[600px]">
                  {/* Case Header */}
                  <div className="border-b border-slate-100 pb-4 mb-4 shrink-0 space-y-1">
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-mono font-bold text-blue-600">{selectedCase.id}</span>
                      <span className="font-bold text-slate-500">SLA Target: {selectedCase.targetDate}</span>
                    </div>
                    <h3 className="text-lg font-extrabold text-[#0F172A]">{selectedCase.title}</h3>
                    <p className="text-xs text-[#64748B]">Assigned Advocate: <strong>{selectedCase.assignedConsultant}</strong></p>
                  </div>

                  {/* Messages Feed */}
                  <div className="flex-1 overflow-y-auto space-y-3 p-3 bg-[#F8FAFC] rounded-2xl border border-slate-200 mb-4">
                    {selectedCase.messages.map((m) => (
                      <div
                        key={m.id}
                        className={`p-3 rounded-2xl text-xs space-y-1 max-w-[85%] ${
                          m.role === 'Consultant'
                            ? 'bg-blue-600 text-white font-medium ml-auto rounded-tr-none shadow-sm'
                            : 'bg-white border border-slate-200 text-[#0F172A] rounded-tl-none shadow-sm'
                        }`}
                      >
                        <div className="flex items-center justify-between gap-4 text-[10px] font-bold opacity-80">
                          <span>{m.sender}</span>
                          <span>{m.timestamp}</span>
                        </div>
                        <p className="leading-relaxed">{m.text}</p>
                      </div>
                    ))}
                  </div>

                  {/* Send Message Form */}
                  <form
                    onSubmit={(e) => {
                      e.preventDefault();
                      handleSendMessage(selectedCase.id);
                    }}
                    className="flex items-center gap-2 shrink-0"
                  >
                    <input
                      type="text"
                      value={newMessageText}
                      onChange={(e) => setNewMessageText(e.target.value)}
                      placeholder="Type message or upload evidence note..."
                      className="flex-1 px-4 py-3 bg-[#F8FAFC] border border-slate-200 rounded-xl text-xs font-semibold focus:outline-none focus:ring-2 focus:ring-blue-500/20"
                    />
                    <button
                      type="submit"
                      disabled={!newMessageText.trim()}
                      className="bg-blue-600 hover:bg-blue-700 disabled:opacity-40 text-white p-3 rounded-xl transition-all shadow-md"
                    >
                      <Send className="w-4 h-4" />
                    </button>
                  </form>
                </div>
              )}
            </div>
          )}

          {/* ================= TAB 4: DOCUMENT REPOSITORY ================= */}
          {activePortalTab === 'documents' && (
            <div className="space-y-8">
              {/* Upload Box */}
              <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-xl space-y-4">
                <h3 className="text-sm font-extrabold text-[#0F172A] uppercase tracking-wider flex items-center gap-2">
                  <Upload className="w-4 h-4 text-blue-600" />
                  <span>Upload Legal Notice or Evidence File</span>
                </h3>

                <form onSubmit={handleUploadDocument} className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <input
                    type="text"
                    value={uploadTitle}
                    onChange={(e) => setUploadTitle(e.target.value)}
                    placeholder="Document Title (e.g. Bank Challan FY24.pdf)"
                    required
                    className="px-4 py-3 bg-[#F8FAFC] border border-slate-200 rounded-xl text-xs font-semibold focus:outline-none focus:ring-2 focus:ring-blue-500/20"
                  />

                  <select
                    value={uploadCategory}
                    onChange={(e) => setUploadCategory(e.target.value as any)}
                    className="px-4 py-3 bg-[#F8FAFC] border border-slate-200 rounded-xl text-xs font-semibold focus:outline-none"
                  >
                    <option value="EPFO Notice">EPFO Notice</option>
                    <option value="Legal Submission">Legal Written Brief</option>
                    <option value="Form 11 / Joint Dec">Form 11 / Joint Declaration</option>
                    <option value="Challan & ECR">ECR & Bank Challan</option>
                    <option value="Audit Report">Audit Report</option>
                  </select>

                  <button
                    type="submit"
                    className="bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs uppercase tracking-wider py-3 rounded-xl shadow-md transition-all flex items-center justify-center gap-1.5"
                  >
                    <Upload className="w-4 h-4" />
                    <span>Upload to Encrypted Vault</span>
                  </button>
                </form>
              </div>

              {/* Documents List */}
              <div className="bg-white rounded-3xl border border-slate-200 p-8 shadow-xl space-y-4">
                <h3 className="text-xl font-extrabold text-[#0F172A]">ISO 27001 Encrypted Document Vault</h3>

                <div className="divide-y divide-slate-100">
                  {documents.map((doc) => (
                    <div key={doc.id} className="py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-xs">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 bg-blue-50 text-blue-600 rounded-xl flex items-center justify-center shrink-0 font-bold">
                          <FileText className="w-5 h-5 text-blue-600" />
                        </div>
                        <div>
                          <h4 className="font-extrabold text-[#0F172A]">{doc.title}</h4>
                          <p className="text-[11px] text-[#64748B]">
                            Uploaded by {doc.uploadedBy} on {doc.uploadedAt} • Size: {doc.size}
                          </p>
                        </div>
                      </div>

                      <div className="flex items-center gap-3">
                        <span className="px-2.5 py-1 bg-emerald-50 text-emerald-800 border border-emerald-200 font-bold rounded-full text-[10px]">
                          {doc.status}
                        </span>
                        <button
                          onClick={() => alert(`Downloading file: ${doc.title}`)}
                          className="p-2 text-slate-600 hover:text-blue-600 bg-slate-100 hover:bg-blue-50 rounded-xl transition-all"
                          title="Download document"
                        >
                          <Download className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* ================= TAB 5: BILLING & INVOICES ================= */}
          {activePortalTab === 'billing' && (
            <div className="bg-white rounded-3xl border border-slate-200 p-8 shadow-xl space-y-6">
              <div className="flex items-center justify-between border-b border-slate-100 pb-4">
                <div>
                  <h3 className="text-xl font-extrabold text-[#0F172A]">Retainer & Legal Fee Invoices</h3>
                  <p className="text-xs text-[#64748B]">View GST invoices, line-item breakdowns, and complete online payments.</p>
                </div>
              </div>

              <div className="space-y-6">
                {invoices.map((inv) => (
                  <div key={inv.id} className="bg-[#F8FAFC] border border-slate-200 rounded-2xl p-6 space-y-4">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-200 pb-3">
                      <div>
                        <span className="text-xs font-mono font-bold text-blue-600">{inv.id}</span>
                        <h4 className="font-extrabold text-sm text-[#0F172A]">{inv.clientName}</h4>
                      </div>
                      <div className="flex items-center gap-3">
                        <span
                          className={`px-3 py-1 rounded-full text-xs font-bold uppercase ${
                            inv.status === 'Paid'
                              ? 'bg-emerald-100 text-emerald-800'
                              : 'bg-amber-100 text-amber-800'
                          }`}
                        >
                          {inv.status}
                        </span>
                        {inv.status === 'Pending' && (
                          <button
                            onClick={() => handlePayInvoice(inv.id)}
                            className="bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs uppercase tracking-wider px-4 py-2 rounded-full shadow-md transition-all flex items-center gap-1.5"
                          >
                            <CreditCard className="w-3.5 h-3.5" />
                            <span>Pay Invoice</span>
                          </button>
                        )}
                      </div>
                    </div>

                    <div className="space-y-2">
                      <span className="text-[10px] font-bold text-[#94A3B8] uppercase tracking-wider">Line Items:</span>
                      {inv.items.map((item, i) => (
                        <div key={i} className="flex justify-between text-xs text-[#1E293B]">
                          <span>{item.description}</span>
                          <span className="font-mono font-bold">{item.amount}</span>
                        </div>
                      ))}
                    </div>

                    <div className="flex justify-between items-center pt-3 border-t border-slate-200 text-xs font-extrabold text-[#0F172A]">
                      <span>Total Amount (incl. 18% GST):</span>
                      <span className="text-base text-blue-600">{inv.totalAmount}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* ================= TAB 6: COMPLIANCE CALENDAR ================= */}
          {activePortalTab === 'calendar' && (
            <div className="bg-white rounded-3xl border border-slate-200 p-8 shadow-xl space-y-6">
              <div className="border-b border-slate-100 pb-4">
                <h3 className="text-xl font-extrabold text-[#0F172A]">Statutory Compliance Calendar</h3>
                <p className="text-xs text-[#64748B]">Upcoming EPF, ESIC, and Labour Welfare Fund deadlines.</p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {COMPLIANCE_EVENTS.map((ev) => (
                  <div key={ev.id} className="bg-[#F8FAFC] border border-slate-200 p-6 rounded-2xl space-y-3">
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-mono font-bold text-blue-600 bg-blue-50 px-2.5 py-0.5 rounded-full border border-blue-100">
                        {ev.authority}
                      </span>
                      <span className="text-xs font-bold text-slate-700">{ev.date}</span>
                    </div>
                    <h4 className="font-extrabold text-sm text-[#0F172A]">{ev.title}</h4>
                    <p className="text-xs text-[#64748B] leading-relaxed">{ev.description}</p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </>
      )}
    </div>
  );
};
