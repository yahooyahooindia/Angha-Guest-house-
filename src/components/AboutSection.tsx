import React, { useState } from 'react';
import { ArrowRight, ArrowUpRight, Building2 } from 'lucide-react';
import {
  ABOUT_FEATURES,
  buildWhatsAppUrl,
  PROPERTY_IMAGE,
} from '../data/guestHouseData';

const FourPointStar: React.FC = () => (
  <svg
    viewBox="0 0 24 24"
    fill="currentColor"
    className="w-5 h-5 text-[#C8A157] shrink-0 mt-0.5"
    aria-hidden="true"
  >
    <path d="M12 2L14.6 9.4L22 12L14.6 14.6L12 22L9.4 14.6L2 12L9.4 9.4L12 2Z" />
  </svg>
);

export const AboutSection: React.FC = () => {
  const [imgError, setImgError] = useState(false);

  return (
    <section id="about" className="bg-[#FAF7F0] py-16 sm:py-20 lg:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Left Column: Property Photo with Gold Offset Frame & Overlapping Caption */}
          <div className="lg:col-span-5">
            <div className="relative pb-6 pr-3 sm:pr-4">
              {/* Subtle Gold Outline Frame Behind Bottom-Right */}
              <div
                className="absolute top-4 left-4 right-0 bottom-2 border border-[#C8A157]/60 rounded-xl pointer-events-none"
                aria-hidden="true"
              />

              <div className="relative rounded-xl overflow-hidden shadow-md bg-[#E8E2D5] aspect-[3/4]">
                {!imgError ? (
                  <img
                    src={PROPERTY_IMAGE}
                    alt="Anagha Guest House exterior surrounded by lush greenery in Subramanya, Karnataka"
                    referrerPolicy="no-referrer"
                    onError={() => setImgError(true)}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center bg-gradient-to-br from-[#EFE9DA] to-[#DFD5BE]">
                    <Building2 className="w-12 h-12 text-[#193B2A] mb-3" />
                    <p className="font-serif font-semibold text-lg text-[#193B2A]">
                      Anagha Guest House
                    </p>
                    <p className="text-xs text-[#5A6B62] mt-1">
                      Subramanya, Karnataka
                    </p>
                  </div>
                )}
              </div>

              {/* Overlapping Golden Label Box */}
              <div className="relative lg:absolute -mt-7 lg:mt-0 lg:bottom-8 lg:-left-5 bg-[#C8A157] text-[#193B2A] px-6 py-4 shadow-lg inline-flex items-center gap-3 z-10">
                <span
                  className="w-6 h-[1.5px] bg-[#193B2A] shrink-0"
                  aria-hidden="true"
                />
                <span className="text-[11px] sm:text-xs font-semibold tracking-[0.16em] uppercase whitespace-nowrap">
                  A PLACE TO REST &amp; RECHARGE
                </span>
              </div>
            </div>
          </div>

          {/* Right Column: About Copy & 4 Feature Items */}
          <div className="lg:col-span-7">
            <div className="flex items-center gap-3">
              <span
                className="w-6 h-[1.5px] bg-[#C8A157] shrink-0"
                aria-hidden="true"
              />
              <span className="text-[11px] sm:text-xs font-semibold tracking-[0.18em] uppercase text-[#A6813B]">
                ABOUT ANAGHA GUEST HOUSE
              </span>
            </div>

            <h2 className="font-serif font-bold text-3xl sm:text-4xl lg:text-[42px] leading-[1.18] mt-3 text-balance">
              <span className="block text-[#193B2A]">A Welcoming Stay for</span>
              <span className="block text-[#B89047] mt-1">
                Families &amp; Pilgrims
              </span>
            </h2>

            <div className="mt-6 space-y-4 text-[#4E5E55] text-[15px] sm:text-base leading-[1.72]">
              <p>
                Every journey deserves a comfortable place to pause. At Anagha
                Guest House, we aim to provide a welcoming accommodation
                experience for families, pilgrims and travellers looking for a
                convenient place to stay in Subramanya.
              </p>
              <p>
                Whether you are travelling with your family or visiting for a
                spiritual journey, Anagha Guest House offers clean, peaceful
                rooms where you can enquire about your stay and plan your
                accommodation with ease.
              </p>
              <p>
                Our focus is on clear communication, a straightforward enquiry
                process and helping guests understand their accommodation
                options before they arrive.
              </p>
            </div>

            <div className="border-t border-[#E5DEC9] my-8" />

            {/* 4 About Features */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 sm:gap-x-8 sm:gap-y-6">
              {ABOUT_FEATURES.map((feature) => (
                <div key={feature.title} className="flex items-start gap-3.5">
                  <FourPointStar />
                  <div>
                    <h3 className="font-sans font-semibold text-base text-[#193B2A]">
                      {feature.title}
                    </h3>
                    <p className="text-sm text-[#5A6B62] leading-relaxed mt-1">
                      {feature.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            {/* Action Row */}
            <div className="mt-8 flex flex-wrap items-center gap-6">
              <a
                href="#enquiry-form"
                className="bg-[#193B2A] hover:bg-[#122B1E] text-white font-semibold text-sm sm:text-[15px] px-6 py-3.5 rounded-lg inline-flex items-center gap-2 transition-colors whitespace-nowrap shrink-0"
              >
                <span>Plan Your Stay</span>
                <ArrowRight className="w-4 h-4" />
              </a>

              <a
                href={buildWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-sm sm:text-[15px] font-semibold text-[#193B2A] hover:text-[#B89047] border-b-2 border-[#C8A157] pb-1 transition-colors whitespace-nowrap shrink-0"
              >
                <ArrowUpRight className="w-4 h-4 text-[#C8A157]" />
                <span>WhatsApp Us</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
