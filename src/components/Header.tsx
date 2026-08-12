import React, { useState } from 'react';
import {
  ShieldCheck,
  Building2,
  FileText,
  Calculator,
  Briefcase,
  Phone,
  HelpCircle,
  UserCheck,
  Menu,
  X,
  Sparkles,
  Lock,
  ChevronDown,
  Bot
} from 'lucide-react';
import { UserRole } from '../types';

interface HeaderProps {
  currentTab: string;
  onSelectTab: (tab: string) => void;
  userRole: UserRole;
  onChangeUserRole: (role: UserRole) => void;
  onOpenConsultationModal: () => void;
  onOpenAiAssistant: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  currentTab,
  onSelectTab,
  userRole,
  onChangeUserRole,
  onOpenConsultationModal,
  onOpenAiAssistant
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [roleDropdownOpen, setRoleDropdownOpen] = useState(false);

  const isPortalActive = currentTab === 'portal';

  const roleLabels: Record<UserRole, string> = {
    public: 'Public Visitor',
    hr_manager: 'HR Manager (SME)',
    cfo_owner: 'CFO / Business Owner',
    employee_individual: 'Employee / Claim Case',
    consultant_admin: 'Arihant Consultant / Admin'
  };

  const navItems = [
    { id: 'home', label: 'Solutions', icon: Building2 },
    { id: 'services', label: 'Services', icon: Briefcase },
    { id: 'calculator', label: 'Risk Calculator', icon: Calculator },
    { id: 'pricing', label: 'Pricing', icon: FileText },
    { id: 'resources', label: 'Resources', icon: HelpCircle },
    { id: 'about', label: 'About', icon: UserCheck },
    { id: 'contact', label: 'Contact', icon: Phone }
  ];

  return (
    <header className="bg-white border-b border-slate-200 sticky top-0 z-40 shadow-sm shrink-0">
      {/* Top System Status Banner */}
      <div className="bg-[#0F172A] text-slate-300 text-[11px] font-semibold py-1.5 px-6 flex items-center justify-between border-b border-slate-800">
        <div className="flex items-center gap-3">
          <span className="flex items-center gap-1.5 text-emerald-400 font-bold uppercase tracking-wider text-[10px]">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
            EPFO Portal Operational
          </span>
          <span className="hidden md:inline text-slate-500">•</span>
          <span className="hidden md:inline text-slate-400">
            ARIHANT CONSULTANCY SERVICES — Statutory EPF & Labour Compliance Practice
          </span>
        </div>
        <div className="flex items-center gap-4 text-[11px]">
          <span className="text-slate-400 hidden sm:inline">Emergency Hotline: <strong className="text-white">9867302873 / 8169320461</strong></span>
          <button
            onClick={onOpenAiAssistant}
            className="flex items-center gap-1.5 text-blue-400 hover:text-blue-300 font-bold uppercase tracking-wider text-[10px]"
          >
            <Bot className="w-3.5 h-3.5 text-blue-400" />
            <span>AI EPF Advisor</span>
          </button>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 py-3.5 flex items-center justify-between">
        {/* Brand Logo */}
        <div
          className="flex items-center gap-3 cursor-pointer group"
          onClick={() => onSelectTab('home')}
        >
          <img
            src="/logo.jpg"
            alt="Arihant Consultancy Services Logo"
            referrerPolicy="no-referrer"
            className="h-14 md:h-16 w-auto object-contain rounded-xl shadow-sm border border-slate-100 bg-white p-1 group-hover:scale-105 transition-transform"
          />
          <div className="flex flex-col">
            <span className="text-[#1E293B] font-extrabold text-lg leading-none tracking-tight group-hover:text-blue-600 transition-colors">
              ARIHANT
            </span>
            <span className="text-[#64748B] text-[10px] font-bold tracking-widest uppercase mt-0.5">
              Consultancy Services
            </span>
          </div>
        </div>

        {/* Desktop Navigation */}
        <nav className="hidden lg:flex items-center space-x-6">
          {navItems.map((item) => {
            const isActive = currentTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => onSelectTab(item.id)}
                className={`text-sm font-semibold transition-all py-1 border-b-2 ${
                  isActive
                    ? 'text-[#0F172A] border-[#0F172A]'
                    : 'text-[#64748B] border-transparent hover:text-[#0F172A]'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </nav>

        {/* Action Controls */}
        <div className="hidden sm:flex items-center space-x-3">
          {/* Persona / Demo Role Switcher */}
          <div className="relative">
            <button
              onClick={() => setRoleDropdownOpen(!roleDropdownOpen)}
              className={`flex items-center gap-2 text-xs font-semibold px-3.5 py-2 rounded-full border transition-all ${
                isPortalActive
                  ? 'bg-emerald-50 border-emerald-200 text-emerald-800'
                  : 'bg-[#F1F5F9] border-slate-200 text-[#1E293B] hover:bg-slate-200'
              }`}
            >
              <Lock className="w-3.5 h-3.5 text-blue-600" />
              <span className="max-w-[130px] truncate">{roleLabels[userRole]}</span>
              <ChevronDown className="w-3 h-3 text-slate-500" />
            </button>

            {roleDropdownOpen && (
              <div className="absolute right-0 mt-2 w-64 bg-white border border-slate-200 rounded-2xl shadow-xl z-50 p-2 text-xs">
                <div className="px-3 py-2 text-[10px] uppercase font-bold text-[#94A3B8] border-b border-slate-100 mb-1">
                  Switch Demo Portal Persona
                </div>
                {(['public', 'hr_manager', 'cfo_owner', 'employee_individual', 'consultant_admin'] as UserRole[]).map((r) => (
                  <button
                    key={r}
                    onClick={() => {
                      onChangeUserRole(r);
                      setRoleDropdownOpen(false);
                      if (r !== 'public') {
                        onSelectTab('portal');
                      } else {
                        onSelectTab('home');
                      }
                    }}
                    className={`w-full text-left px-3 py-2 rounded-xl flex items-center justify-between font-medium transition-all ${
                      userRole === r ? 'bg-blue-50 text-blue-700 font-bold' : 'text-[#1E293B] hover:bg-slate-50'
                    }`}
                  >
                    <span>{roleLabels[r]}</span>
                    {userRole === r && <span className="w-2 h-2 rounded-full bg-blue-600" />}
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Client Portal Button */}
          <button
            onClick={() => onSelectTab('portal')}
            className={`px-4 py-2 rounded-full text-xs font-semibold border transition-all ${
              isPortalActive
                ? 'bg-blue-50 border-blue-200 text-blue-700 font-bold'
                : 'bg-[#F1F5F9] text-[#1E293B] border-slate-200 hover:bg-slate-200'
            }`}
          >
            Client Portal
          </button>

          {/* Main Hero Action */}
          <button
            onClick={onOpenConsultationModal}
            className="bg-[#0F172A] text-white px-5 py-2 rounded-full text-xs font-semibold shadow-md shadow-slate-200 hover:bg-slate-800 transition-all flex items-center gap-1.5"
          >
            <Sparkles className="w-3.5 h-3.5 text-blue-400" />
            <span>Request Consultation</span>
          </button>
        </div>

        {/* Mobile Toggle */}
        <div className="flex lg:hidden items-center gap-2">
          <button
            onClick={onOpenAiAssistant}
            className="p-2 bg-blue-50 text-blue-600 rounded-full border border-blue-100"
          >
            <Bot className="w-5 h-5" />
          </button>
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2 text-[#1E293B] rounded-xl bg-slate-100"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-white border-t border-slate-200 px-6 py-4 space-y-4 shadow-lg">
          <div className="grid grid-cols-2 gap-2">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => {
                  onSelectTab(item.id);
                  setMobileMenuOpen(false);
                }}
                className={`p-2.5 rounded-xl text-xs font-semibold text-left transition-colors ${
                  currentTab === item.id
                    ? 'bg-blue-50 text-blue-700 font-bold'
                    : 'text-[#1E293B] bg-slate-50'
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>

          <div className="pt-2 border-t border-slate-100 space-y-2">
            <div className="text-[11px] font-bold text-[#94A3B8] uppercase">Portal Persona:</div>
            <select
              value={userRole}
              onChange={(e) => {
                const role = e.target.value as UserRole;
                onChangeUserRole(role);
                setMobileMenuOpen(false);
                if (role !== 'public') onSelectTab('portal');
              }}
              className="w-full bg-slate-50 text-[#1E293B] text-xs rounded-xl p-3 border border-slate-200 font-medium"
            >
              {(['public', 'hr_manager', 'cfo_owner', 'employee_individual', 'consultant_admin'] as UserRole[]).map((r) => (
                <option key={r} value={r}>
                  {roleLabels[r]}
                </option>
              ))}
            </select>

            <button
              onClick={() => {
                onOpenConsultationModal();
                setMobileMenuOpen(false);
              }}
              className="w-full mt-2 bg-[#0F172A] text-white text-xs font-bold p-3.5 rounded-xl uppercase tracking-wider"
            >
              Request Consultation
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
