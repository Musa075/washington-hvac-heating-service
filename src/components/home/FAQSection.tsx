"use client";

import { useState } from "react";
import { Plus, Minus, HelpCircle } from "lucide-react";
import { getFAQSchema } from "@/lib/schema";

export default function FAQSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const faqs = [
    {
      question: "How quickly can you respond to repair requests in Orting?",
      answer: "We offer rapid same-day response times throughout Orting, WA, and surrounding areas. For urgent emergencies, we typically have a certified technician dispatched to your location within 60 to 90 minutes.",
    },
    {
      question: "Do you offer 24/7 emergency HVAC service?",
      answer: "Yes! System failures don't stick to business hours. We provide full round-the-clock emergency support on Sundays, holidays, and late nights to ensure your home remains safe and comfortable.",
    },
    {
      question: "What heating & cooling brands do you repair and service?",
      answer: "Our technicians are certified to diagnose, repair, and maintain all major HVAC brands, including Trane, Carrier, Lennox, Rheem, Goodman, Daikin, Mitsubishi, Bryant, and Ruud.",
    },
    {
      question: "How often should my heating and cooling systems be maintained?",
      answer: "We recommend scheduling professional maintenance twice a year: once in the Spring for your air conditioning system, and once in the Fall for your heating system/furnace. This prevents breakdowns, preserves system efficiency, and keeps your manufacturer warranties valid.",
    },
    {
      question: "Do you provide free estimates on new installations?",
      answer: "Yes, we provide 100% free, no-obligation estimates for all system installations, furnace replacements, and heat pump conversions. Our written quotes are upfront with absolute flat rates, so you know the price before work starts.",
    },
  ];

  const toggleFAQ = (idx: number) => {
    setOpenIndex(openIndex === idx ? null : idx);
  };

  const schemaMarkup = getFAQSchema(faqs);

  return (
    <section className="bg-slate-900 py-20 border-b border-slate-800 relative">
      {/* Inject FAQ Schema */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schemaMarkup) }}
      />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Title */}
        <div className="text-center mb-16 space-y-4">
          <span className="text-xs font-black uppercase tracking-widest text-accent font-heading">
            Frequently Asked Questions
          </span>
          <h2 className="text-3xl sm:text-4xl font-black font-heading text-white tracking-tight leading-tight">
            Got HVAC Questions? We Have Answers
          </h2>
          <p className="text-sm text-slate-400 max-w-2xl mx-auto leading-relaxed">
            Read through our quick guide on response times, system checks, scheduling, and general pricing details.
          </p>
        </div>

        {/* Accordions */}
        <div className="space-y-4">
          {faqs.map((faq, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div
                key={idx}
                className="bg-slate-950 border border-slate-850 hover:border-slate-805 rounded-2xl overflow-hidden transition-colors"
              >
                <button
                  onClick={() => toggleFAQ(idx)}
                  className="w-full flex items-center justify-between p-6 text-left text-white font-bold text-sm sm:text-base font-heading transition-colors"
                >
                  <span className="flex items-center pr-4">
                    <HelpCircle className="w-4 h-4 text-accent mr-3 flex-shrink-0" />
                    {faq.question}
                  </span>
                  <div className="w-8 h-8 rounded-lg bg-slate-900 border border-slate-850 flex items-center justify-center flex-shrink-0">
                    {isOpen ? <Minus className="w-4 h-4 text-accent" /> : <Plus className="w-4 h-4 text-slate-400" />}
                  </div>
                </button>

                {isOpen && (
                  <div className="px-6 pb-6 pt-0 border-t border-slate-850/50">
                    <p className="text-slate-500 text-sm sm:text-base leading-relaxed pt-4">
                      {faq.answer}
                    </p>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
