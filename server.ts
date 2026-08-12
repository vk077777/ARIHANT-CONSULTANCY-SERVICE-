import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json());

// In-memory data store for persistent feel during app lifecycle
const leads: any[] = [
  {
    id: "LEAD-101",
    name: "Rajesh Sharma",
    company: "Apex Logistics India Pvt Ltd",
    email: "rajesh.sharma@apexlogistics.in",
    phone: "+91 98200 12345",
    employeeCount: "120",
    serviceRequested: "Statutory EPF Audit & 7Q Defense",
    message: "Received 7Q notice for delayed contribution during FY 2023-24. Need urgent defense representation.",
    status: "New",
    createdAt: new Date().toISOString()
  },
  {
    id: "LEAD-102",
    name: "Meera Nair",
    company: "Infotech Solutions",
    email: "m.nair@infotechsol.com",
    phone: "+91 98450 67890",
    employeeCount: "450",
    serviceRequested: "For Organizations (Full Monthly Compliance)",
    message: "Looking for complete EPF & ESIC return filing and ECR management retainer.",
    status: "Contacted",
    createdAt: new Date(Date.now() - 86400000).toISOString()
  }
];

const cases: any[] = [
  {
    id: "ACS-2026-8812",
    clientName: "Apex Logistics India Pvt Ltd",
    userRole: "HR Manager",
    title: "EPFO Section 14B & 7Q Penalty Defense Notice",
    issueCategory: "EPFO Inspection & Penalty",
    status: "In Progress",
    assignedConsultant: "Adv. Arihant Jain (Senior Managing Partner)",
    priority: "High",
    slaDaysRemaining: 4,
    createdAt: "2026-08-01",
    targetDate: "2026-08-20",
    description: "Defending 7Q/14B damages notice issued by Regional PF Commissioner, Mumbai for alleged delay in monthly ECR filing.",
    timeline: [
      { step: "Case Intake & Audit", status: "Completed", date: "2026-08-01", note: "Inspection notices & bank statements reviewed." },
      { step: "Challan Reconciliation", status: "Completed", date: "2026-08-05", note: "Found 12-day grace period discrepancy in EPFO records." },
      { step: "Legal Defense Written Submission", status: "Completed", date: "2026-08-10", note: "Drafted submission citing HC precedent on bona-fide financial hardship." },
      { step: "EPFO Hearing Representation", status: "In Progress", date: "2026-08-16", note: "Hearing scheduled before RPFC-I, Bandra." },
      { step: "Final Order & Waiver", status: "Pending", date: "2026-08-20", note: "Awaiting final order copy." }
    ],
    messages: [
      { id: "m1", sender: "Adv. Arihant Jain", role: "Consultant", text: "We have finalized the written representation for the RPFC hearing. Please confirm if bank statement of April 2024 is uploaded.", timestamp: "2026-08-10 14:30" },
      { id: "m2", sender: "Rajesh Sharma", role: "Client", text: "Yes Adv. Arihant, the April 2024 bank statement and proof of RTGS transfer have been uploaded in the Document Repository.", timestamp: "2026-08-10 16:15" }
    ]
  },
  {
    id: "ACS-2026-8819",
    clientName: "Zenith Tech Systems",
    userRole: "Business Owner / CFO",
    title: "Multi-UAN Merger & Unexempted PF Trust Audit",
    issueCategory: "UAN & Member Records",
    status: "In Verification",
    assignedConsultant: "Priya Malhotra (Senior Compliance Auditor)",
    priority: "Medium",
    slaDaysRemaining: 7,
    createdAt: "2026-08-08",
    targetDate: "2026-08-25",
    description: "Merger of 85 legacy PF member accounts into single master UAN list following acquisition of Nova Systems.",
    timeline: [
      { step: "Case Intake & Audit", status: "Completed", date: "2026-08-08", note: "Imported 85 employee Annexure K copies." },
      { step: "Joint Declaration Drafting", status: "In Progress", date: "2026-08-12", note: "Joint declaration forms generated for employer signature." },
      { step: "EPFO Field Office Submission", status: "Pending", date: "2026-08-18", note: "Submission planned at Regional PF Office, Thane." },
      { step: "UAN Consolidation Confirmation", status: "Pending", date: "2026-08-25", note: "Verification on Unified Member Portal." }
    ],
    messages: [
      { id: "m3", sender: "Priya Malhotra", role: "Consultant", text: "Welcome Zenith Tech team. We have compiled Joint Declaration Form 11 copies for all 85 employees.", timestamp: "2026-08-08 11:00" }
    ]
  }
];

const documents: any[] = [
  {
    id: "DOC-001",
    caseId: "ACS-2026-8812",
    title: "Section 7Q Interest & 14B Damages Notice.pdf",
    category: "EPFO Notice",
    uploadedBy: "Rajesh Sharma (Client)",
    uploadedAt: "2026-08-02",
    size: "2.4 MB",
    status: "Verified & Filed",
    fileUrl: "#"
  },
  {
    id: "DOC-002",
    caseId: "ACS-2026-8812",
    title: "Written_Legal_Representation_RPFC.pdf",
    category: "Legal Submission",
    uploadedBy: "Adv. Arihant Jain (Consultant)",
    uploadedAt: "2026-08-10",
    size: "1.8 MB",
    status: "Audit Ready",
    fileUrl: "#"
  },
  {
    id: "DOC-003",
    caseId: "ACS-2026-8819",
    title: "Joint_Declaration_Bulk_85_Employees.zip",
    category: "Form 11 / Joint Dec",
    uploadedBy: "Priya Malhotra (Consultant)",
    uploadedAt: "2026-08-08",
    size: "8.5 MB",
    status: "Verified & Filed",
    fileUrl: "#"
  }
];

const invoices: any[] = [
  {
    id: "INV-2026-042",
    caseId: "ACS-2026-8812",
    clientName: "Apex Logistics India Pvt Ltd",
    amount: "₹35,000",
    taxAmount: "₹6,300 (18% GST)",
    totalAmount: "₹41,300",
    dueDate: "2026-08-20",
    status: "Pending",
    items: [
      { description: "Legal Defense Representation under Sec 7Q / 14B", amount: "₹25,000" },
      { description: "Challan Reconciliation & Written Brief Preparation", amount: "₹10,000" }
    ]
  },
  {
    id: "INV-2026-039",
    caseId: "ACS-2026-8819",
    clientName: "Zenith Tech Systems",
    amount: "₹18,000",
    taxAmount: "₹3,240 (18% GST)",
    totalAmount: "₹21,240",
    dueDate: "2026-08-15",
    status: "Paid",
    paidAt: "2026-08-09",
    items: [
      { description: "Bulk UAN Merger & Joint Declaration Retainer (85 Employees)", amount: "₹18,000" }
    ]
  }
];

// Initialize Gemini Client safely
let aiClient: GoogleGenAI | null = null;
if (process.env.GEMINI_API_KEY) {
  try {
    aiClient = new GoogleGenAI({
      apiKey: process.env.GEMINI_API_KEY,
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build'
        }
      }
    });
  } catch (err) {
    console.error("Gemini AI initialization error:", err);
  }
}

// API Routes
app.get("/api/health", (req, res) => {
  res.json({
    status: "ok",
    company: "ARIHANT CONSULTANCY SERVICES",
    timestamp: new Date().toISOString()
  });
});

// AI EPF & Labour Law Compliance Advisor
app.post("/api/ai-chat", async (req, res) => {
  const { prompt, context } = req.body;
  if (!prompt) {
    return res.status(400).json({ error: "Prompt is required" });
  }

  if (!aiClient) {
    // Provide structured expert fallback if API key is not yet set
    return res.json({
      answer: `**Arihant EPF Compliance Assistant:**\n\nRegarding your query about "${prompt}":\n\n1. **Statutory Requirement**: Under the Employees' Provident Funds & Miscellaneous Provisions Act, 1952, employers must deposit EPF contributions (12% employee + 12% employer) by the 15th of every month.\n2. **Form 11 & Joint Declarations**: Ensure Form 11 is collected during onboarding. If UAN mismatch occurs, submit a Joint Declaration signed by both employer and employee along with Aadhaar/PAN proof.\n3. **Damages & Interest (Sec 14B & 7Q)**: Delay in payment attracts 12% p.a. simple interest under Sec 7Q plus tiered damages under Sec 14B (up to 25% p.a.).\n\n*Would you like Arihant's legal team to review your specific notice or calculate exact 7Q/14B liability? Click "Request Consultation" above.*`
    });
  }

  try {
    const systemPrompt = `You are the Expert AI Legal & Compliance Advisor for ARIHANT CONSULTANCY SERVICES, India's leading EPF & Labour Law advisory firm.
Your tone is authoritative, highly professional, precise, encouraging, and legally grounded in the Employees' Provident Funds & Miscellaneous Provisions Act, 1952, Labour Codes, ESIC, LWF, and EPFO circulars.
Provide clear step-by-step guidance, cite relevant sections (e.g. Sec 7A inquiry, 7Q interest, 14B damages, Form 11, ECR filing, Joint Declaration, UAN consolidation) where appropriate, and encourage the user to request a direct consultation with Arihant's senior consultants for formal legal representation or audits. Keep responses concise, well-formatted in Markdown with bullet points.`;

    const response = await aiClient.models.generateContent({
      model: "gemini-3.6-flash",
      contents: prompt,
      config: {
        systemInstruction: systemPrompt,
        temperature: 0.3
      }
    });

    res.json({
      answer: response.text || "Apologies, I could not generate a response. Please contact Arihant Senior Consultants directly."
    });
  } catch (error: any) {
    console.error("AI Assistant error:", error);
    res.json({
      answer: `**Arihant EPF Advisor Notice**: Unable to query live AI model (${error.message || 'Server error'}). \n\n*For urgent EPF notice representation or audit support, please call our Mumbai HQ at +91 22 2845 9900 or submit a consultation request.*`
    });
  }
});

// EPF Penalty Calculator API Endpoint
app.post("/api/calculator/epf-penalty", (req, res) => {
  const { monthAmount, delayMonths } = req.body;
  const amount = parseFloat(monthAmount) || 0;
  const months = parseInt(delayMonths) || 0;

  if (amount <= 0 || months <= 0) {
    return res.json({
      interest7Q: 0,
      damages14B: 0,
      totalPenalty: 0,
      damagesRatePercent: 0
    });
  }

  // Interest under 7Q: 12% per annum simple interest
  const interest7Q = (amount * 0.12 * (months / 12));

  // Tiered Damages under Sec 14B (Standard EPFO Slabs):
  // Delay < 2 months: 5% p.a.
  // Delay 2-4 months: 10% p.a.
  // Delay 4-6 months: 15% p.a.
  // Delay > 6 months: 25% p.a.
  let damagesRatePercent = 5;
  if (months > 6) damagesRatePercent = 25;
  else if (months > 4) damagesRatePercent = 15;
  else if (months > 2) damagesRatePercent = 10;

  const damages14B = (amount * (damagesRatePercent / 100) * (months / 12));
  const totalPenalty = interest7Q + damages14B;

  res.json({
    amount,
    months,
    interest7Q: Math.round(interest7Q),
    damages14B: Math.round(damages14B),
    totalPenalty: Math.round(totalPenalty),
    damagesRatePercent,
    grandTotalLiability: Math.round(amount + totalPenalty)
  });
});

// Leads API
app.get("/api/leads", (req, res) => {
  res.json(leads);
});

app.post("/api/leads", (req, res) => {
  const newLead = {
    id: `LEAD-${Math.floor(100 + Math.random() * 900)}`,
    ...req.body,
    status: "New",
    createdAt: new Date().toISOString()
  };
  leads.unshift(newLead);
  res.status(201).json({ success: true, lead: newLead });
});

// Cases API
app.get("/api/cases", (req, res) => {
  res.json(cases);
});

app.post("/api/cases", (req, res) => {
  const newCase = {
    id: `ACS-2026-${Math.floor(8000 + Math.random() * 1000)}`,
    status: "In Progress",
    assignedConsultant: "Adv. Arihant Jain (Senior Managing Partner)",
    slaDaysRemaining: 7,
    createdAt: new Date().toISOString().split("T")[0],
    targetDate: new Date(Date.now() + 14 * 86400000).toISOString().split("T")[0],
    timeline: [
      { step: "Case Intake & Audit", status: "Completed", date: new Date().toISOString().split("T")[0], note: "Intake form submitted by client." },
      { step: "Document Verification", status: "In Progress", date: new Date().toISOString().split("T")[0], note: "Audit of uploaded supporting documents." },
      { step: "EPFO Defense Drafting / Liaison", status: "Pending", date: "-", note: "Preparation of legal response." },
      { step: "Final Resolution", status: "Pending", date: "-", note: "Final clearance & compliance cert." }
    ],
    messages: [
      { id: "m1", sender: "System", role: "System", text: "Case registered successfully. Senior Consultant assigned.", timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) }
    ],
    ...req.body
  };
  cases.unshift(newCase);
  res.status(201).json({ success: true, caseItem: newCase });
});

app.post("/api/cases/:id/messages", (req, res) => {
  const { id } = req.params;
  const { sender, role, text } = req.body;
  const caseItem = cases.find(c => c.id === id);
  if (!caseItem) return res.status(404).json({ error: "Case not found" });

  const msg = {
    id: `m_${Date.now()}`,
    sender,
    role,
    text,
    timestamp: new Date().toLocaleString()
  };
  caseItem.messages.push(msg);
  res.json({ success: true, message: msg });
});

// Documents API
app.get("/api/documents", (req, res) => {
  res.json(documents);
});

app.post("/api/documents", (req, res) => {
  const newDoc = {
    id: `DOC-${Math.floor(100 + Math.random() * 900)}`,
    status: "Verified & Filed",
    uploadedAt: new Date().toISOString().split("T")[0],
    size: `${(Math.random() * 3 + 0.5).toFixed(1)} MB`,
    fileUrl: "#",
    ...req.body
  };
  documents.unshift(newDoc);
  res.status(201).json({ success: true, document: newDoc });
});

// Invoices API
app.get("/api/invoices", (req, res) => {
  res.json(invoices);
});

app.post("/api/invoices/:id/pay", (req, res) => {
  const { id } = req.params;
  const inv = invoices.find(i => i.id === id);
  if (!inv) return res.status(404).json({ error: "Invoice not found" });

  inv.status = "Paid";
  inv.paidAt = new Date().toISOString().split("T")[0];
  res.json({ success: true, invoice: inv });
});

async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa"
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Arihant Consultancy Services Server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
