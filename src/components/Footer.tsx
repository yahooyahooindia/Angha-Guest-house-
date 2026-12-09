import React, { useState } from 'react';
import { MapPin, MessageCircle, X } from 'lucide-react';
import { BrandLogo } from './BrandLogo';
import {
  buildWhatsAppUrl,
  GOOGLE_MAPS_URL,
  POLICY_DOCUMENTS,
  PolicyContent,
  PROPERTY_ADDRESS,
  WHATSAPP_NUMBER_DISPLAY,
} from '../data/guestHouseData';

const QUICK_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'About Us', href: '#about' },
  { label: 'Our Rooms', href: '#rooms' },
  { label: 'Stay Rules', href: '#rules' },
  { label: 'FAQs', href: '#faqs' },
  { label: 'Contact Us', href: '#enquiry-form' },
];

export const Footer: React.FC = () => {
  const [activePolicy, setActivePolicy] = useState<PolicyContent | null>(null);

  return (
    <>
      <footer id="location" className="bg-[#143022] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-16">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-10">
            {/* Brand Column */}
            <div className="lg:col-span-4">
              <div className="bg-white rounded-lg px-4 py-3 inline-flex items-center shadow-sm">
                <BrandLogo compact />
              </div>

              <p className="text-[#C8D4CD] text-sm leading-relaxed mt-5 max-w-sm">
                A welcoming accommodation option for families and pilgrims
                visiting Subramanya. Explore our room categories and contact us
                for availability, tariffs and stay-related enquiries.
              </p>

              <a
                href={buildWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-6 bg-[#C8A157] hover:bg-[#b89149] text-[#153122] font-semibold text-sm px-5 py-2.5 rounded-lg inline-flex items-center gap-2 transition-colors whitespace-nowrap"
              >
                <MessageCircle className="w-4 h-4" />
                <span>WhatsApp Us</span>
              </a>
            </div>

            {/* Quick Links Column */}
            <div className="lg:col-span-2">
              <h3 className="font-serif font-semibold text-lg text-white">
                Quick Links
              </h3>
              <div className="w-8 h-[2px] bg-[#C8A157] mt-2 mb-4" />
              <ul className="space-y-2.5 text-sm text-[#D1DCD5]">
                {QUICK_LINKS.map((item) => (
                  <li key={item.label}>
                    <a
                      href={item.href}
                      className="underline decoration-[#3A604D] underline-offset-4 hover:text-[#C8A157] hover:decoration-[#C8A157] transition-colors"
                    >
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Policies Column */}
            <div className="lg:col-span-3">
              <h3 className="font-serif font-semibold text-lg text-white">
                Policies
              </h3>
              <div className="w-8 h-[2px] bg-[#C8A157] mt-2 mb-4" />
              <ul className="space-y-2.5 text-sm text-[#D1DCD5]">
                {POLICY_DOCUMENTS.map((policy) => (
                  <li key={policy.id}>
                    <button
                      type="button"
                      onClick={() => setActivePolicy(policy)}
                      className="text-left underline decoration-[#3A604D] underline-offset-4 hover:text-[#C8A157] hover:decoration-[#C8A157] transition-colors cursor-pointer"
                    >
                      {policy.title}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            {/* Get In Touch Column */}
            <div className="lg:col-span-3">
              <h3 className="font-serif font-semibold text-lg text-white">
                Get In Touch
              </h3>
              <div className="w-8 h-[2px] bg-[#C8A157] mt-2 mb-4" />

              <div className="space-y-4 text-sm">
                <div className="flex items-start gap-3">
                  <MessageCircle
                    className="w-4 h-4 text-[#C8A157] shrink-0 mt-1"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="text-xs text-[#A3B6AC]">WhatsApp</p>
                    <a
                      href={buildWhatsAppUrl()}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-white font-medium underline decoration-[#C8A157]/70 underline-offset-4 hover:text-[#C8A157] transition-colors tabular-nums"
                    >
                      {WHATSAPP_NUMBER_DISPLAY}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <MapPin
                    className="w-4 h-4 text-[#C8A157] shrink-0 mt-1"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="text-xs text-[#A3B6AC]">Location</p>
                    <p className="text-white leading-relaxed">
                      {PROPERTY_ADDRESS}
                    </p>
                    <a
                      href={GOOGLE_MAPS_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-block mt-1 text-xs font-medium text-[#C8A157] underline underline-offset-4 hover:text-[#dfb970] transition-colors"
                    >
                      View on Google Maps ↗
                    </a>
                  </div>
                </div>

                <p className="text-xs text-[#A3B6AC] leading-relaxed pt-1">
                  For room availability, tariff details and other enquiries,
                  please contact us directly on WhatsApp.
                </p>
              </div>
            </div>
          </div>

          {/* Bottom Copyright Bar */}
          <div className="border-t border-[#254936] mt-12 pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-[#A3B6AC]">
            <p>© 2026 Anagha Guest House. All Rights Reserved.</p>
            <p>A Welcoming Stay · Subramanya, Karnataka</p>
          </div>
        </div>
      </footer>

      {/* Policy Detail Modal */}
      {activePolicy && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="policy-modal-title"
        >
          <div
            className="fixed inset-0 bg-[#11281C]/65 backdrop-blur-[2px]"
            onClick={() => setActivePolicy(null)}
          />
          <div className="relative bg-white rounded-2xl max-w-lg w-full p-6 sm:p-8 shadow-2xl border border-[#E6DFD1] text-[#1A3527]">
            <div className="flex items-start justify-between gap-4 pb-4 border-b border-[#EFE9DB]">
              <div>
                <p className="text-[11px] font-semibold tracking-[0.16em] uppercase text-[#A6813B]">
                  ANAGHA GUEST HOUSE
                </p>
                <h4
                  id="policy-modal-title"
                  className="font-serif font-bold text-2xl text-[#193B2A] mt-1"
                >
                  {activePolicy.title}
                </h4>
              </div>
              <button
                type="button"
                onClick={() => setActivePolicy(null)}
                aria-label="Close policy dialog"
                className="w-9 h-9 rounded-lg border border-[#E5DEC9] bg-[#FAF8F2] hover:bg-[#F3EEE0] text-[#193B2A] inline-flex items-center justify-center cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="mt-5 space-y-3 text-sm text-[#4E5E55] leading-relaxed">
              {activePolicy.paragraphs.map((text, idx) => (
                <p key={idx}>{text}</p>
              ))}
            </div>

            <div className="mt-6 pt-4 border-t border-[#EFE9DB] flex justify-end">
              <button
                type="button"
                onClick={() => setActivePolicy(null)}
                className="bg-[#193B2A] hover:bg-[#122B1E] text-white text-sm font-semibold px-5 py-2.5 rounded-lg cursor-pointer transition-colors"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
