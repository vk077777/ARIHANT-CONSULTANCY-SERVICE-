import React, { useState, useRef, useEffect } from 'react';
import { Bot, X, Send, Sparkles, User, ShieldCheck, ArrowRight, RefreshCw, AlertCircle } from 'lucide-react';

interface AiAdvisorDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  onOpenConsultationModal: () => void;
}

export const AiAdvisorDrawer: React.FC<AiAdvisorDrawerProps> = ({
  isOpen,
  onClose,
  onOpenConsultationModal
}) => {
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [messages, setMessages] = useState<Array<{ sender: 'user' | 'bot'; text: string; time: string }>>([
    {
      sender: 'bot',
      text: "Namaste! I am the Arihant AI EPF & Labour Law Compliance Advisor. Ask me anything about EPFO Section 14B damages, 7Q interest, Form 11, UAN consolidation, or statutory ECR filing.",
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    }
  ]);

  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, loading]);

  if (!isOpen) return null;

  const quickPrompts = [
    "How to reply to EPFO Section 14B notice?",
    "What is 7Q interest rate for late ECR deposit?",
    "What is the new Joint Declaration SOP for UAN?",
    "Penalties for not registering under EPF Act?"
  ];

  const handleSend = async (textToSend?: string) => {
    const query = textToSend || input;
    if (!query.trim() || loading) return;

    const userMsg = {
      sender: 'user' as const,
      text: query,
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setMessages((prev) => [...prev, userMsg]);
    if (!textToSend) setInput('');
    setLoading(true);

    try {
      const res = await fetch('/api/ai-chat', {
        method: 'POST',
        headers: { 'Content-[#Type]': 'application/json', 'Content-Type': 'application/json' },
        body: JSON.stringify({ prompt: query })
      });
      const data = await res.json();

      setMessages((prev) => [
        ...prev,
        {
          sender: 'bot',
          text: data.answer || "Thank you. For formal legal opinion, please schedule a direct consultation with our Senior Advocate.",
          time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
        }
      ]);
    } catch (err) {
      setMessages((prev) => [
        ...prev,
        {
          sender: 'bot',
          text: "Arihant Assistant: Under EPF Act 1952, late deposit attracts 12% p.a. 7Q interest and up to 25% p.a. 14B damages. Please contact Arihant's senior legal team for formal notice representation.",
          time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
        }
      ]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 overflow-hidden bg-slate-900/50 backdrop-blur-sm flex justify-end">
      <div className="w-full max-w-lg bg-white h-full flex flex-col shadow-2xl border-l border-slate-200">
        {/* Header */}
        <div className="bg-[#0F172A] text-white p-5 flex items-center justify-between border-b border-slate-800">
          <div className="flex items-center gap-3">
            <img
              src="/logo.jpg"
              alt="Arihant Consultancy Services Logo"
              referrerPolicy="no-referrer"
              className="h-14 md:h-16 w-auto object-contain rounded-xl shadow-md border border-slate-700 bg-white p-1"
            />
            <div>
              <div className="flex items-center gap-2">
                <span className="font-extrabold text-sm tracking-tight text-white">ARIHANT AI ADVISOR</span>
                <span className="text-[10px] bg-blue-500/20 text-blue-300 px-2 py-0.5 rounded font-semibold border border-blue-500/30">
                  Gemini 3.6 Flash
                </span>
              </div>
              <p className="text-[10px] text-slate-400">EPF & Labour Law Intelligence Engine</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 text-slate-400 hover:text-white rounded-xl hover:bg-slate-800 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Quick Suggestions */}
        <div className="bg-[#F8FAFC] border-b border-slate-200 p-3 overflow-x-auto flex gap-2 shrink-0">
          {quickPrompts.map((qp, idx) => (
            <button
              key={idx}
              onClick={() => handleSend(qp)}
              className="whitespace-nowrap text-[10px] font-bold px-3 py-1.5 bg-white text-slate-700 hover:bg-blue-50 hover:text-blue-600 border border-slate-200 rounded-full shadow-sm transition-all shrink-0"
            >
              {qp}
            </button>
          ))}
        </div>

        {/* Messages Body */}
        <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-[#F8FAFC]">
          {messages.map((m, i) => (
            <div
              key={i}
              className={`flex gap-3 ${m.sender === 'user' ? 'justify-end' : 'justify-start'}`}
            >
              {m.sender === 'bot' && (
                <div className="w-8 h-8 rounded-xl bg-[#0F172A] text-white flex items-center justify-center shrink-0 mt-1 shadow-sm">
                  <Bot className="w-4 h-4 text-blue-400" />
                </div>
              )}
              <div className={`max-w-[82%] ${m.sender === 'user' ? 'text-right' : 'text-left'}`}>
                <div
                  className={`p-4 rounded-2xl text-xs leading-relaxed shadow-sm ${
                    m.sender === 'user'
                      ? 'bg-blue-600 text-white font-medium rounded-tr-none'
                      : 'bg-white text-[#0F172A] border border-slate-200 rounded-tl-none font-normal'
                  }`}
                >
                  <div className="whitespace-pre-wrap">{m.text}</div>
                </div>
                <span className="text-[9px] font-medium text-[#94A3B8] px-1 mt-1 block">
                  {m.time}
                </span>
              </div>
              {m.sender === 'user' && (
                <div className="w-8 h-8 rounded-xl bg-blue-100 text-blue-700 flex items-center justify-center shrink-0 mt-1">
                  <User className="w-4 h-4" />
                </div>
              )}
            </div>
          ))}

          {loading && (
            <div className="flex items-center gap-3 text-xs text-slate-500 bg-white p-3 rounded-2xl border border-slate-200 w-fit">
              <RefreshCw className="w-4 h-4 animate-spin text-blue-600" />
              <span>Analyzing EPF Acts, Circulars & Case Precedents...</span>
            </div>
          )}
          <div ref={messagesEndRef} />
        </div>

        {/* Action Callout inside drawer */}
        <div className="px-4 py-2.5 bg-blue-50 border-t border-blue-100 flex items-center justify-between text-xs text-blue-900">
          <span className="font-semibold text-[11px]">Need legal representation before EPFO?</span>
          <button
            onClick={() => {
              onClose();
              onOpenConsultationModal();
            }}
            className="text-[10px] font-bold bg-blue-600 text-white px-3 py-1.5 rounded-full hover:bg-blue-700 transition-all flex items-center gap-1"
          >
            <span>Consult Partner</span>
            <ArrowRight className="w-3 h-3" />
          </button>
        </div>

        {/* Input Footer */}
        <div className="p-4 bg-white border-t border-slate-200 shrink-0">
          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleSend();
            }}
            className="flex items-center gap-2"
          >
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask an EPF, 14B, 7Q, or Form 11 question..."
              className="flex-1 px-4 py-3 bg-[#F8FAFC] border border-slate-200 rounded-xl text-xs font-medium focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500"
            />
            <button
              type="submit"
              disabled={loading || !input.trim()}
              className="bg-[#0F172A] hover:bg-slate-800 disabled:opacity-40 text-white p-3 rounded-xl transition-all"
            >
              <Send className="w-4 h-4" />
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};
