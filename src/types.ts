export type PDFToolId = 
  | "pdf_to_word"
  | "word_to_pdf"
  | "pdf_to_jpg"
  | "jpg_to_pdf"
  | "merge_pdf"
  | "split_pdf"
  | "compress_pdf"
  | "unlock_pdf"
  | "protect_pdf"
  | "rotate_pdf"
  | "ocr_pdf"
  | "ai_summarize_pdf";

export interface PDFTool {
  id: PDFToolId;
  name: string;
  description: string;
  icon: string; // Lucide icon identity
  badge?: string;
  color: string; // Tailwinds accent coloring
  gradient: string;
}

export interface ChatMessage {
  id: string;
  role: "user" | "model";
  text: string;
  timestamp: string;
}

export interface Testimonial {
  id: number;
  name: string;
  role: string;
  avatar: string;
  quote: string;
  rating: number;
  company: string;
}

export interface PricingPlan {
  name: string;
  priceMonthly: number;
  priceYearly: number;
  description: string;
  features: string[];
  isPopular?: boolean;
}

export interface FAQItem {
  question: string;
  answer: string;
}

// Sample mock/real docs content to play immediately
export interface SampleDoc {
  name: string;
  type: string;
  size: string;
  content: string;
  isImage?: boolean;
  base64Mock?: string; // If supporting OCR image simulation
}

export const SAMPLE_DOCUMENTS: SampleDoc[] = [
  {
    name: "CloudScale_Invoice_CS7890.pdf",
    type: "PDF Document",
    size: "142 KB",
    content: `INVOICE #CS-7890
DATE: May 15, 2026
DUE DATE: June 15, 2026
ISSUER: CloudScale Technologies Inc.
ADDRESS: 500 Innovation Way, Complex B, San Francisco, CA 94105
RECIPIENT: NeoSync Analytics Ltd.
EMAIL: accounts@neosync.dev

LINE ITEMS:
1. Enterprise API Infrastructure Integration Pods (Qty: 24) - $4,800.00
2. Multi-Region Spanner Data Replication Node Hosting (Qty: 12) - $3,600.00
3. Gemini Pro Agentic Assist Pipeline Tokens (Qty: 50,000,000) - $1,500.00
4. Dedicated Enterprise Technical Solutions Manager Support (Qty: 1) - $2,500.00

SUBTOTAL: $12,400.00
TAX (8.5%): $1,054.00
GRAND TOTAL DUE: $13,454.00

Terms & Conditions: Please remit all electronic bank transfers within 30 days of invoice timestamp. For inquiries, email support@cloudscaletech.com.`
  },
  {
    name: "Aura_Quantum_Lease_Agreement.pdf",
    type: "PDF Document",
    size: "348 KB",
    content: `STANDARD COMMERCIAL LEASE & CO-WORKING CONDUIT LEASE AGREEMENT
This agreement is entered into this 10th day of January, 2026, by and between Aura Development Holdings LLC (hereafter "Landlord") and NovaPDF Global Operations Corp (hereafter "Tenant").

1. PREMISES: Landlord leases to Tenant Suite 440 located at 120 Space Grotesk Plaza, Austin, TX 78701.
2. TERM: The tenancy shall commence on June 1, 2026, and continue on a fixed lease length of thirty-six (36) calendar months.
3. RENTAL PAYMENTS: Tenant agrees to deliver to Landlord regular monthly installments of $4,500.00 USD, payable on the first day of every month.
4. SECURITY DEPOSIT: Tenant shall wire an initial secure escrow deposit of $9,000.00 USD held during occupancy.
5. MAINTENANCE & UTILITIES: Tenant shall cover sixty percent (60%) of all co-location electricity and advanced quantum fiber network line utilities. Landlord agrees to supply building HVAC during standard operational hours (6:00 AM - 9:00 PM).
6. DISPUTE RESOLUTION: All standard conflicts arising under this co-working conduit framework will be mediated under the rules of the American Arbitration Association in Austin, Texas.

Signed:
Landlord: Aura Development Holdings LLC (by Arthur Pendelton, Managing Partner)
Tenant: NovaPDF Global Operations Corp (by Julia Vance, VP Operations)`
  },
  {
    name: "NextGen_AI_Technical_Spec.txt",
    type: "Plain Text Document",
    size: "88 KB",
    content: `TECHNICAL ARCHITECTURE DOCUMENT: PROMETHEUS RENDER PIPELINE
Author: Dr. Daniel Vance, CTO at FluxRender Web3 Labs
Status: Approved & Distributed
Date: February 18, 2026

OVERVIEW:
This spec documents the low-latency hardware acceleration pathway for rendering complex vector workflows in real-time. By utilizing decentralized webGPU clusters, we bypass standard single-host memory leaks.

ENGINE ARCHITECTURE:
1. WebGPU Asset Loader: Dynamically parses SVG coordinates and maps them into an internal raster grid.
2. Tensor Core Allocator: Routes render threads asynchronously based on localized node latency.
3. Edge Caching Buffer: Holds a persistent 256MB scratchpad for active geometry.

SECURITY ASSURANCE:
No documents, raster files, or client-uploaded design specs are ever persisted on physical block storage. All elements exist strictly in ephemeral state buffers and auto-delete exactly 3600 seconds (1 hour) after standard session terminates.

CONTACT INFO:
CTO secure line: cto-direct@fluxrenderlabs.io`
  }
];
