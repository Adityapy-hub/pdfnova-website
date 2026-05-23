import React, { useState } from "react";
import { ChevronDown, HelpCircle } from "lucide-react";
import { FAQItem } from "../types";

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const faqs: FAQItem[] = [
    {
      question: "Are my uploaded document streams securely managed?",
      answer: "Absolutely. PDFNova is engineered with a strict Zero-Storage Architecture. All uploads are processed temporarily in memory (ephemeral state scratch buffers) using TLS 1.3 encryption. Files are completely and permanently swept from our cloud servers exactly 1 hour following processing, leaving zero traces or metadata logs."
    },
    {
      question: "What limits exist under the Free Tier license?",
      answer: "The Free plan grants 10 general conversions per day for documents under 5MB, which is completely sufficient for individual, everyday tasks. Upgrading to Nova Pro removes all daily conversion boundaries, extends size constraints to 100MB, and provides instant server-side AI Summarization, Conversational Chat with PDFs, and Translation utilities."
    },
    {
      question: "How fast is the standard document processing speed?",
      answer: "Most simple operations—Word to PDF, merging, JPG conversions, and split layouts—are computed in less than 750 milliseconds. Large files or OCR extractions involving heavy vector scans take between 1.5 to 3 seconds depending on page dimensions. All files are priority-queued dynamically."
    },
    {
      question: "Is there support for optical character recognition (OCR) and imagery files?",
      answer: "Yes, our OCR PDF engine uses high-end visual multi-modal intelligence to extract fully structured text from scanned PDFs, snapshots, receipts, and images (JPEG, PNG). This allows users to read otherwise un-copiable documents, make tables interactive, and translate image text effortlessly."
    },
    {
      question: "Can I manage everything from my mobile device?",
      answer: "Yes. PDFNova has been crafted using responsive, atomic touch metrics. The dynamic drag-and-drop workspace, analytical stats grids, pricing popups, and conversational chatbot are optimized for responsive viewports, providing a high-fidelity SaaS experience on any smartphone or tablet."
    }
  ];

  const toggleAccordion = (idx: number) => {
    setOpenIndex(openIndex === idx ? null : idx);
  };

  return (
    <section id="faqs" className="py-24 relative select-none">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 relative">
        
        {/* Title */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center space-x-1 border border-white/5 bg-slate-900/60 py-1.5 px-3 rounded-full text-[10px] uppercase font-mono tracking-wider text-slate-400">
            <HelpCircle className="w-3.5 h-3.5 text-neon-blue" />
            <span>Got Questions?</span>
          </div>
          <h2 className="font-display font-bold text-3xl text-white tracking-tight mt-3">
            Frequently Answered <span className="text-neon-blue">Insights</span>
          </h2>
          <p className="text-slate-400 mt-3 text-sm">
            Everything you need to know about processing encryption, subscription terms, and AI model configurations.
          </p>
        </div>

        {/* Accordions */}
        <div className="space-y-4">
          {faqs.map((faq, idx) => {
            const isOpen = openIndex === idx;

            return (
              <div
                key={idx}
                className={`rounded-2xl border transition-all duration-300 ${isOpen ? "glass-panel-heavy border-light border-neon-blue/20 shadow-lg shadow-neon-blue/5" : "glass-panel border-white/5"}`}
              >
                
                {/* Trigger */}
                <button
                  onClick={() => toggleAccordion(idx)}
                  className="w-full flex items-center justify-between p-5 text-left font-semibold text-sm sm:text-base text-white hover:text-neon-blue focus:outline-none focus:ring-0 select-none cursor-pointer"
                >
                  <span className="pr-4">{faq.question}</span>
                  <div className={`p-1.5 rounded-lg bg-slate-950/60 border border-white/5 transition-transform duration-200 ${isOpen ? "rotate-180 text-neon-blue border-neon-blue/20" : "text-slate-400"}`}>
                    <ChevronDown className="w-4 h-4" />
                  </div>
                </button>

                {/* Sub Body panel */}
                <div 
                  className={`overflow-hidden transition-all duration-300 ease-in-out ${isOpen ? "max-h-56 border-t border-white/5" : "max-h-0"}`}
                >
                  <div className="p-5 text-xs sm:text-sm text-slate-400 leading-relaxed font-sans bg-slate-950/20">
                    {faq.answer}
                  </div>
                </div>

              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
