import React, { useState } from 'react';
import { X, Sparkles, CheckCircle2, ShieldCheck } from 'lucide-react';

interface ConsultationModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ConsultationModal: React.FC<ConsultationModalProps> = ({ isOpen, onClose }) => {
  const [submitted, setSubmitted] = useState(false);
  const [name, setName] = useState('');
  const [company, setCompany] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [service, setService] = useState('For Organizations (Monthly Compliance)');
  const [message, setMessage] = useState('');

  if (!isOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await fetch('/api/leads', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name,
          company,
          email,
          phone,
          employeeCount: '50-500',
          serviceRequested: service,
          message
        })
      });
      setSubmitted(true);
    } catch (err) {
      console.error("Error submitting consultation lead:", err);
      setSubmitted(true);
    }
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="bg-white rounded-3xl max-w-lg w-full shadow-2xl border border-slate-200 overflow-hidden relative">
        {/* Modal Header */}
        <div className="bg-[#0F172A] text-white p-6 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <img
              src="/logo.jpg"
              alt="Arihant Consultancy Services Logo"
              referrerPolicy="no-referrer"
              className="h-14 md:h-16 w-auto object-contain rounded-xl shadow-md border border-slate-700 bg-white p-1"
            />
            <div>
              <h3 className="font-extrabold text-lg text-white">Request Expert Consultation</h3>
              <p className="text-[10px] text-slate-400">ARIHANT CONSULTANCY SERVICES</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 text-slate-400 hover:text-white rounded-xl hover:bg-slate-800 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {submitted ? (
          <div className="p-8 text-center space-y-4">
            <div className="w-16 h-16 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto">
              <CheckCircle2 className="w-10 h-10" />
            </div>
            <h4 className="text-2xl font-extrabold text-[#0F172A]">Consultation Requested!</h4>
            <p className="text-xs text-[#64748B] leading-relaxed">
              Thank you, <strong>{name}</strong>. Our senior advocate office has received your inquiry for <strong>{company}</strong> and will contact you within 2 business hours.
            </p>
            <button
              onClick={() => {
                setSubmitted(false);
                onClose();
              }}
              className="bg-[#0F172A] text-white text-xs font-bold px-6 py-3 rounded-full uppercase tracking-wider"
            >
              Close Window
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="p-6 space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="text-[11px] font-bold text-[#94A3B8] uppercase tracking-wide block mb-1">
                  Your Full Name
                </label>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g. Rajesh Sharma"
                  required
                  className="w-full px-4 py-3 bg-[#F8FAFC] border border-slate-200 rounded-xl text-xs font-semibold text-[#0F172A] focus:outline-none focus:ring-2 focus:ring-blue-500/20"
                />
              </div>

              <div>
                <label className="text-[11px] font-bold text-[#94A3B8] uppercase tracking-wide block mb-1">
                  Company / Firm Name
                </label>
                <input
                  type="text"
                  value={company}
                  onChange={(e) => setCompany(e.target.value)}
                  placeholder="e.g. Apex Logistics India"
                  required
                  className="w-full px-4 py-3 bg-[#F8FAFC] border border-slate-200 rounded-xl text-xs font-semibold text-[#0F172A] focus:outline-none focus:ring-2 focus:ring-blue-500/20"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="text-[11px] font-bold text-[#94A3B8] uppercase tracking-wide block mb-1">
                  Work Email
                </label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="name@company.com"
                  required
                  className="w-full px-4 py-3 bg-[#F8FAFC] border border-slate-200 rounded-xl text-xs font-semibold text-[#0F172A] focus:outline-none focus:ring-2 focus:ring-blue-500/20"
                />
              </div>

              <div>
                <label className="text-[11px] font-bold text-[#94A3B8] uppercase tracking-wide block mb-1">
                  Phone / Mobile Number
                </label>
                <input
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="+91 98200 00000"
                  required
                  className="w-full px-4 py-3 bg-[#F8FAFC] border border-slate-200 rounded-xl text-xs font-semibold text-[#0F172A] focus:outline-none focus:ring-2 focus:ring-blue-500/20"
                />
              </div>
            </div>

            <div>
              <label className="text-[11px] font-bold text-[#94A3B8] uppercase tracking-wide block mb-1">
                Consultation Topic
              </label>
              <select
                value={service}
                onChange={(e) => setService(e.target.value)}
                className="w-full px-4 py-3 bg-[#F8FAFC] border border-slate-200 rounded-xl text-xs font-semibold text-[#0F172A] focus:outline-none"
              >
                <option value="For Organizations (Monthly Compliance)">For Organizations (Monthly ECR & Compliance Retainer)</option>
                <option value="Complex Case (EPFO Sec 14B / 7Q Notice Defense)">Complex Case (EPFO Sec 14B / 7Q Notice Defense)</option>
                <option value="Statutory EPF Audit & Inspection Prep">Statutory EPF Audit & Inspection Prep</option>
                <option value="Multi-UAN Merger & Joint Declarations">Multi-UAN Merger & Joint Declarations</option>
              </select>
            </div>

            <div>
              <label className="text-[11px] font-bold text-[#94A3B8] uppercase tracking-wide block mb-1">
                Brief Details or EPFO Notice Reference
              </label>
              <textarea
                rows={3}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Mention notice date, employee count, or specific EPF issue..."
                className="w-full px-4 py-3 bg-[#F8FAFC] border border-slate-200 rounded-xl text-xs font-medium text-[#0F172A] focus:outline-none focus:ring-2 focus:ring-blue-500/20"
              />
            </div>

            <button
              type="submit"
              className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs uppercase tracking-wider py-4 rounded-xl shadow-md shadow-blue-200 transition-all flex items-center justify-center gap-2"
            >
              <Sparkles className="w-4 h-4 text-white" />
              <span>Submit & Schedule Callback</span>
            </button>
          </form>
        )}
      </div>
    </div>
  );
};
