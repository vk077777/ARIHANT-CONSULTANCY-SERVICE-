import React, { useState } from 'react';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { PublicWebsite } from './components/PublicWebsite';
import { ClientPortal } from './components/ClientPortal';
import { AiAdvisorDrawer } from './components/AiAdvisorDrawer';
import { ConsultationModal } from './components/ConsultationModal';
import { UserRole } from './types';

export default function App() {
  const [currentTab, setCurrentTab] = useState<string>('home');
  const [userRole, setUserRole] = useState<UserRole>('public');

  const [consultationModalOpen, setConsultationModalOpen] = useState<boolean>(false);
  const [aiAssistantOpen, setAiAssistantOpen] = useState<boolean>(false);

  return (
    <div className="min-h-screen bg-[#F8FAFC] text-[#0F172A] font-sans flex flex-col selection:bg-blue-100 selection:text-blue-900">
      {/* Top Header Navigation */}
      <Header
        currentTab={currentTab}
        onSelectTab={setCurrentTab}
        userRole={userRole}
        onChangeUserRole={setUserRole}
        onOpenConsultationModal={() => setConsultationModalOpen(true)}
        onOpenAiAssistant={() => setAiAssistantOpen(true)}
      />

      {/* Main View Area */}
      <main className="flex-1">
        {currentTab === 'portal' ? (
          <ClientPortal
            userRole={userRole}
            onChangeUserRole={setUserRole}
            onOpenConsultationModal={() => setConsultationModalOpen(true)}
          />
        ) : (
          <PublicWebsite
            currentTab={currentTab}
            onSelectTab={setCurrentTab}
            onOpenConsultationModal={() => setConsultationModalOpen(true)}
            onOpenAiAssistant={() => setAiAssistantOpen(true)}
          />
        )}
      </main>

      {/* Footer */}
      <Footer
        onSelectTab={setCurrentTab}
        onOpenConsultationModal={() => setConsultationModalOpen(true)}
      />

      {/* Slide-out AI EPF Advisor Drawer */}
      <AiAdvisorDrawer
        isOpen={aiAssistantOpen}
        onClose={() => setAiAssistantOpen(false)}
        onOpenConsultationModal={() => {
          setAiAssistantOpen(false);
          setConsultationModalOpen(true);
        }}
      />

      {/* Modal Dialog for Lead Capture / Consultation Request */}
      <ConsultationModal
        isOpen={consultationModalOpen}
        onClose={() => setConsultationModalOpen(false)}
      />
    </div>
  );
}
