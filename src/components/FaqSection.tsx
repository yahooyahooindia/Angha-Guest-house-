import React, { useState } from 'react';
import { ArrowUpRight, Minus, Plus } from 'lucide-react';
import { buildWhatsAppUrl, FAQ_ITEMS } from '../data/guestHouseData';

export const FaqSection: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggleIndex = (idx: number) => {
    setOpenIndex((prev) => (prev === idx ? null : idx));
  };

  return (
    <section
      id="faqs"
      className="bg-[#FAF7F0] border-t border-[#E8E2D5] py-16 sm:py-20 lg:py-24"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div className="text-center max-w-2xl mx-auto">
          <p className="text-[11px] sm:text-xs font-semibold tracking-[0.18em] uppercase text-[#A6813B]">
            GUEST INFORMATION
          </p>
          <h2 className="font-serif font-bold text-3xl sm:text-4xl lg:text-[42px] leading-[1.2] text-[#193B2A] mt-2 text-balance">
            Frequently Asked Questions
          </h2>
          <p className="text-[#5A6B62] text-[15px] sm:text-base leading-relaxed mt-3">
            Find answers to common questions about staying at Anagha Guest
            House. For specific requirements, please contact our team directly.
          </p>
        </div>

        {/* 10 Expandable FAQ Rows */}
        <div className="max-w-4xl mx-auto mt-10 space-y-3.5">
          {FAQ_ITEMS.map((item, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div
                key={item.question}
                className="bg-white border border-[#E6DFD1] rounded-xl overflow-hidden transition-shadow hover:shadow-sm"
              >
                <button
                  type="button"
                  onClick={() => toggleIndex(idx)}
                  aria-expanded={isOpen}
                  className="w-full px-5 sm:px-6 py-4 sm:py-5 text-left flex items-center justify-between gap-4 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#193B2A]"
                >
                  <span className="font-sans font-semibold text-[15px] sm:text-base text-[#193B2A]">
                    {item.question}
                  </span>
                  <span className="w-8 h-8 rounded-full bg-[#F4EFE4] text-[#9E7B3B] flex items-center justify-center shrink-0">
                    {isOpen ? (
                      <Minus className="w-4 h-4" />
                    ) : (
                      <Plus className="w-4 h-4" />
                    )}
                  </span>
                </button>

                {isOpen && (
                  <div className="px-5 sm:px-6 pb-5 pt-1 text-sm sm:text-[15px] text-[#4E5E55] leading-relaxed border-t border-[#F2ECE0]">
                    {item.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* FAQ CTA Banner */}
        <div className="max-w-4xl mx-auto mt-10 bg-[#193B2A] rounded-2xl p-6 sm:p-8 text-white flex flex-col md:flex-row md:items-center md:justify-between gap-6">
          <div>
            <h3 className="font-serif font-bold text-xl sm:text-2xl text-white">
              Still Have Questions?
            </h3>
            <p className="text-[#DCE5DF] text-sm mt-1.5">
              Talk to our team for assistance with your stay enquiry.
            </p>
          </div>

          <a
            href={buildWhatsAppUrl(
              'Hello Anagha Guest House, I have a question about staying with you.'
            )}
            target="_blank"
            rel="noopener noreferrer"
            className="bg-[#C8A157] hover:bg-[#b89149] text-[#153122] font-semibold text-sm px-6 py-3 rounded-lg inline-flex items-center justify-center gap-2 transition-colors whitespace-nowrap shrink-0"
          >
            <span className="underline underline-offset-4">
              Chat on WhatsApp
            </span>
            <ArrowUpRight className="w-4 h-4" />
          </a>
        </div>
      </div>
    </section>
  );
};
