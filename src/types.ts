export type UserRole = 'public' | 'hr_manager' | 'cfo_owner' | 'employee_individual' | 'consultant_admin';

export interface LeadInquiry {
  id: string;
  name: string;
  company: string;
  email: string;
  phone: string;
  employeeCount: string;
  serviceRequested: string;
  message: string;
  status: 'New' | 'Contacted' | 'In Progress' | 'Closed';
  createdAt: string;
}

export interface CaseTimelineStep {
  step: string;
  status: 'Completed' | 'In Progress' | 'Pending';
  date: string;
  note: string;
}

export interface CaseMessage {
  id: string;
  sender: string;
  role: 'Client' | 'Consultant' | 'System';
  text: string;
  timestamp: string;
}

export interface ComplianceCase {
  id: string;
  clientName: string;
  userRole: string;
  title: string;
  issueCategory: 'Monthly EPF Return' | 'EPFO Inspection & Penalty' | '7Q & 14B Defense' | 'UAN & Member Records' | 'Statutory Audit' | 'Complex Claim Transfer';
  status: 'Draft' | 'Submitted' | 'In Verification' | 'In Progress' | 'EPFO Hearing' | 'Resolved' | 'Closed';
  assignedConsultant: string;
  priority: 'Low' | 'Medium' | 'High' | 'Urgent Legal Notice';
  slaDaysRemaining: number;
  createdAt: string;
  targetDate: string;
  description: string;
  timeline: CaseTimelineStep[];
  messages: CaseMessage[];
}

export interface CaseDocument {
  id: string;
  caseId: string;
  title: string;
  category: 'EPFO Notice' | 'Legal Submission' | 'Form 11 / Joint Dec' | 'Challan & ECR' | 'Audit Report' | 'Other';
  uploadedBy: string;
  uploadedAt: string;
  size: string;
  status: 'Pending Review' | 'Verified & Filed' | 'Audit Ready' | 'Re-upload Needed';
  fileUrl: string;
}

export interface InvoiceItem {
  description: string;
  amount: string;
}

export interface ClientInvoice {
  id: string;
  caseId: string;
  clientName: string;
  amount: string;
  taxAmount: string;
  totalAmount: string;
  dueDate: string;
  status: 'Pending' | 'Paid' | 'Overdue';
  paidAt?: string;
  items: InvoiceItem[];
}

export interface ComplianceCalendarEvent {
  id: string;
  title: string;
  date: string;
  type: 'EPF Monthly ECR' | 'ESIC Monthly' | 'Form 3A/6A' | 'LWF Return' | 'Tax / TDS 24Q';
  authority: 'EPFO' | 'ESIC' | 'State Labour Board' | 'IT Dept';
  description: string;
  urgency: 'Critical' | 'Regular' | 'Upcoming';
}

export interface ConsultationPackage {
  id: string;
  title: string;
  targetAudience: string;
  price: string;
  billingPeriod: string;
  badge?: string;
  description: string;
  features: string[];
  ctaText: string;
  highlighted?: boolean;
}

export interface BranchLocation {
  city: string;
  title: string;
  address: string;
  phone: string;
  email: string;
  headConsultant: string;
  isHQ?: boolean;
}

export interface KnowledgeArticle {
  id: string;
  title: string;
  category: 'EPFO Circulars' | 'Compliance Guides' | 'Form Manuals' | 'Case Precedents';
  summary: string;
  publishedDate: string;
  downloadableTemplate?: string;
  readTime: string;
  content: string;
}

export interface FAQItem {
  question: string;
  answer: string;
  category: 'Organizations' | 'Complex Disputes' | 'Individual Claims' | 'Portal & Billing';
}
