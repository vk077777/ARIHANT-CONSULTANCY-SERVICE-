import {
  ConsultationPackage,
  BranchLocation,
  ComplianceCalendarEvent,
  KnowledgeArticle,
  FAQItem
} from '../types';

export const CONSULTATION_PACKAGES: ConsultationPackage[] = [
  {
    id: 'pkg-sme',
    title: 'SME EPF Retainer',
    targetAudience: 'Companies with 20 – 150 employees',
    price: '₹9,500',
    billingPeriod: 'per month',
    badge: 'Most Popular for SMEs',
    description: 'Complete end-to-end EPF & ESIC monthly return filing, Form 11 onboarding, and ECR generation.',
    features: [
      'Monthly ECR & ESIC return filing before 15th deadline',
      'New employee Form 11 digital onboarding & UAN activation',
      'Joint Declaration support for up to 5 corrections/mo',
      'Quarterly EPF compliance health-check audit',
      'Dedicated Junior Compliance Officer',
      '24/7 Client Portal access & Document Vault'
    ],
    ctaText: 'Start SME Onboarding',
    highlighted: true
  },
  {
    id: 'pkg-enterprise',
    title: 'Enterprise Corporate Retainer',
    targetAudience: 'Organizations with 150+ employees / Multi-location',
    price: '₹24,500',
    billingPeriod: 'per month',
    badge: 'Full Statutory Suite',
    description: '360° statutory compliance covering EPF, ESIC, LWF, Factory Act, EPFO Inspection defense, and Audit readiness.',
    features: [
      'Multi-branch EPFO establishment management',
      'Monthly ECR, ESIC, and LWF filing with 100% SLA guarantee',
      'Unlimited Joint Declarations & UAN multi-member consolidation',
      'Representation during EPFO 7A / 14B / 7Q inquiry notices',
      'Senior Advocate consultation & Monthly Statutory Reports',
      'Custom API integration & Automated Payroll ECR exports'
    ],
    ctaText: 'Request Enterprise Quote',
    highlighted: false
  },
  {
    id: 'pkg-dispute',
    title: 'Complex Case Representation',
    targetAudience: 'Organizations facing EPFO Notices / Individuals',
    price: 'Custom Quote',
    billingPeriod: 'per case / success retainer',
    badge: 'Legal & Disputes',
    description: 'Specialized legal representation for EPFO Sec 7A inquiry, Sec 14B damages, Sec 7Q interest, and defunct company PF recovery.',
    features: [
      'In-depth 7Q/14B penalty calculation & waiver petition drafting',
      'Personal representation before Regional PF Commissioner (RPFC)',
      'Defunct company employee PF claim recovery & trust liquidations',
      'High Court appeal briefing & stay order documentation',
      'Dedicated Senior Managing Partner assignment',
      'Success-linked fee structure available'
    ],
    ctaText: 'Book Notice Case Assessment',
    highlighted: false
  }
];

export const BRANCH_LOCATIONS: BranchLocation[] = [
  {
    city: 'Mumbai (HQ)',
    title: 'Headquarters & Central Corporate Office',
    address: 'Suite 502, Nariman Bhavan, 227 Nariman Point, Mumbai, Maharashtra 400021',
    phone: '+91 22 2845 9900',
    email: 'mumbai@arihantcompliance.com',
    headConsultant: 'Adv. Arihant Jain (Managing Partner)',
    isHQ: true
  },
  {
    city: 'Delhi NCR',
    title: 'Northern Region Liaison Office',
    address: '4th Floor, Statesman House, Barakhamba Road, Connaught Place, New Delhi 110001',
    phone: '+91 11 4152 8820',
    email: 'delhi@arihantcompliance.com',
    headConsultant: 'Shri S. K. Verma (Retd. Additional Central PF Commissioner)'
  },
  {
    city: 'Bengaluru',
    title: 'Tech & IT Services Branch',
    address: '8th Floor, UB City, Vittal Mallya Road, Bengaluru, Karnataka 560001',
    phone: '+91 80 6718 3340',
    email: 'blru@arihantcompliance.com',
    headConsultant: 'Priya Malhotra (Senior Compliance Auditor)'
  },
  {
    city: 'Pune',
    title: 'Manufacturing Hub Office',
    address: 'Level 3, ICC Trade Tower, Senapati Bapat Road, Pune, Maharashtra 411016',
    phone: '+91 20 6603 1120',
    email: 'pune@arihantcompliance.com',
    headConsultant: 'Rajesh Kulkarni (Labour Law Consultant)'
  }
];

export const COMPLIANCE_EVENTS: ComplianceCalendarEvent[] = [
  {
    id: 'ev-1',
    title: 'EPF Monthly ECR Filing & Deposit',
    date: '2026-08-15',
    type: 'EPF Monthly ECR',
    authority: 'EPFO',
    description: 'Mandatory deposit of monthly Provident Fund contribution (12% Emp + 12% Empr) for July 2026 salary cycle.',
    urgency: 'Critical'
  },
  {
    id: 'ev-2',
    title: 'ESIC Monthly Return Filing',
    date: '2026-08-15',
    type: 'ESIC Monthly',
    authority: 'ESIC',
    description: 'Deposit of ESI contributions (0.75% Emp + 3.25% Empr) on ESIC portal.',
    urgency: 'Critical'
  },
  {
    id: 'ev-3',
    title: 'Labour Welfare Fund (LWF) Half-Yearly Return',
    date: '2026-08-31',
    type: 'LWF Return',
    authority: 'State Labour Board',
    description: 'State-specific LWF contribution filing for Maharashtra and Karnataka establishments.',
    urgency: 'Regular'
  },
  {
    id: 'ev-4',
    title: 'Form 3A / 6A Annual Reconciliation Audit',
    date: '2026-09-15',
    type: 'Form 3A/6A',
    authority: 'EPFO',
    description: 'Annual member balance verification & establishment ledger audit.',
    urgency: 'Upcoming'
  }
];

export const KNOWLEDGE_ARTICLES: KnowledgeArticle[] = [
  {
    id: 'art-1',
    title: 'Defending EPFO Section 14B Damages & 7Q Interest Notices: Step-by-Step Legal Defense Guide',
    category: 'EPFO Circulars',
    summary: 'A comprehensive legal analysis on how employers can challenge exorbitant damages imposed under Sec 14B citing bona fide financial distress precedents.',
    publishedDate: '04 Aug 2026',
    downloadableTemplate: 'EPFO_14B_Notice_Reply_Template.docx',
    readTime: '6 min read',
    content: 'Under Section 14B of the EPF Act, 1952, the Central Provident Fund Commissioner may recover damages from an employer who defaults in contribution payments. However, Supreme Court rulings in M/s Prestolite India Ltd and Organo Chemical Industries establish that damages are penal in nature and cannot be levied mechanically without proving mens rea or willful default.'
  },
  {
    id: 'art-2',
    title: 'Joint Declaration Form 2026 SOP: How to Resolve Name & DOB Mismatch on Unified Member Portal',
    category: 'Form Manuals',
    summary: 'Updated EPFO guidelines on digital Joint Declarations for member profile corrections with mandatory employer verification checklists.',
    publishedDate: '28 Jul 2026',
    downloadableTemplate: 'Joint_Declaration_Form_EPFO_Format.pdf',
    readTime: '4 min read',
    content: 'With the introduction of the new EPFO Joint Declaration Standard Operating Procedure (SOP), major member details like Name, Father Name, Date of Birth, and Date of Joining require digital approval from the current or previous employer along with specified supporting documents.'
  },
  {
    id: 'art-3',
    title: 'New Labour Codes (2026) Impact on Wage Definition & EPF Salary Capping',
    category: 'Compliance Guides',
    summary: 'Key takeaways for HR Managers on how the 50% allowance capping rule alters EPF contribution calculations and take-home pay structures.',
    publishedDate: '15 Jul 2026',
    downloadableTemplate: 'Labour_Code_Wage_Impact_Calculator.xlsx',
    readTime: '8 min read',
    content: 'The Code on Wages redefines "wage" to ensure that basic pay plus dearness allowance constitutes at least 50% of the total cost to company (CTC), directly impacting statutory EPF deductions.'
  }
];

export const FAQS: FAQItem[] = [
  {
    question: 'What happens if our company deposits monthly EPF after the 15th of the month?',
    answer: 'Delaying EPF deposit beyond the 15th incurs mandatory simple interest @ 12% p.a. under Section 7Q. Additionally, EPFO issues Section 14B damages notices ranging from 5% to 25% p.a. depending on delay duration. Furthermore, late deposits cannot be claimed as tax deductions under Income Tax Sec 36(1)(va).',
    category: 'Organizations'
  },
  {
    question: 'Can Arihant Consultancy handle EPFO 7A / 14B inquiry hearings directly before the PF Commissioner?',
    answer: 'Yes! Our senior legal team consists of practicing advocates and former Regional PF Commissioners who prepare written legal submissions, conduct physical/online hearings before RPFC officers, and seek waiver or reduction of penal damages based on legal precedents.',
    category: 'Complex Disputes'
  },
  {
    question: 'How do we merge multiple old UAN numbers into one active UAN?',
    answer: 'UAN consolidation can be completed online via the EPFO Unified Member Portal using the "One Member - One EPF Account" transfer service. For complex cases involving name mismatches or defunct employers, Arihant drafts Joint Declarations and coordinates directly with the concerned Regional PF Office.',
    category: 'Individual Claims'
  },
  {
    question: 'How does client onboarding work on the Arihant Compliance Portal?',
    answer: 'Upon sign-up, your dedicated compliance officer uploads your establishment master details. You can submit cases, track real-time resolution SLAs, upload monthly salary registers for ECR generation, and download audit-ready compliance certificates anytime.',
    category: 'Portal & Billing'
  }
];
