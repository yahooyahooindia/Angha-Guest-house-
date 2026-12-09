import React, { useMemo, useRef, useState } from 'react';
import { ArrowRight, Sparkles } from 'lucide-react';
import { buildWhatsAppUrl } from '../data/guestHouseData';

export const HeroSection: React.FC = () => {
  const [fullName, setFullName] = useState('');
  const [mobileNumber, setMobileNumber] = useState('');
  const [checkInDate, setCheckInDate] = useState('');
  const [guests, setGuests] = useState('');
  const [requirements, setRequirements] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const [submittedUrl, setSubmittedUrl] = useState('');

  const hiddenLinkRef = useRef<HTMLAnchorElement | null>(null);
  const nameInputRef = useRef<HTMLInputElement | null>(null);

  const todayIso = useMemo(() => {
    const d = new Date();
    const yyyy = d.getFullYear();
    const mm = String(d.getMonth() + 1).padStart(2, '0');
    const dd = String(d.getDate()).padStart(2, '0');
    return `${yyyy}-${mm}-${dd}`;
  }, []);

  const handleEnquireClick = () => {
    const formEl = document.getElementById('enquiry-form');
    if (formEl) {
      formEl.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
    setTimeout(() => {
      nameInputRef.current?.focus();
    }, 350);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');

    const trimmedName = fullName.trim();
    const cleanedPhone = mobileNumber.replace(/[^\d+]/g, '');

    if (!trimmedName) {
      setErrorMsg('Please enter your full name.');
      nameInputRef.current?.focus();
      return;
    }

    if (cleanedPhone.length < 10) {
      setErrorMsg('Please enter a valid 10-digit mobile number.');
      return;
    }

    const lines = [
      'Hello Anagha Guest House, I would like to enquire about a room booking:',
      `• Name: ${trimmedName}`,
      `• Mobile: ${mobileNumber.trim()}`,
      checkInDate ? `• Check-in Date: ${checkInDate}` : null,
      guests ? `• Guests / Room: ${guests}` : null,
      requirements.trim()
        ? `• Requirements: ${requirements.trim()}`
        : null,
    ].filter(Boolean);

    const url = buildWhatsAppUrl(lines.join('\n'));
    setSubmittedUrl(url);

    // Trigger anchor navigation cleanly without window.open
    setTimeout(() => {
      hiddenLinkRef.current?.click();
    }, 0);
  };

  return (
    <section
      id="home"
      className="bg-[#193B2A] text-white relative overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 lg:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Column: Hero Copy */}
          <div className="lg:col-span-7">
            <div className="flex items-center gap-2.5">
              <span
                className="w-2 h-2 rounded-full bg-[#C8A157] shrink-0"
                aria-hidden="true"
              />
              <span className="text-[11px] sm:text-xs font-semibold tracking-[0.18em] uppercase text-[#C8A157]">
                A WELCOMING STAY FOR EVERY PILGRIM
              </span>
            </div>

            <h1 className="font-serif font-bold text-[38px] sm:text-5xl lg:text-[56px] leading-[1.13] tracking-tight mt-5 text-balance">
              <span className="block text-white">A Comfortable Stay for</span>
              <span className="block text-[#C8A157] mt-1">
                Families &amp; Pilgrims
              </span>
            </h1>

            <p className="text-[#DCE5DF] text-[15px] sm:text-[17px] leading-[1.7] max-w-xl mt-6">
              Welcome to Anagha Guest House. Enjoy a welcoming stay, comfortable
              accommodation and a relaxing environment for your family
              pilgrimage and spiritual journey in Subramanya.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={handleEnquireClick}
                className="bg-[#C8A157] hover:bg-[#b89149] text-[#153122] font-semibold text-sm sm:text-[15px] px-6 py-3.5 rounded-lg inline-flex items-center gap-2 transition-colors cursor-pointer whitespace-nowrap shrink-0"
              >
                <span>Enquire About Rooms</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <a
                href={buildWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="border border-[#3D6350] bg-[#1F4633]/70 hover:bg-[#27543E] text-white font-medium text-sm sm:text-[15px] px-6 py-3.5 rounded-lg inline-flex items-center justify-center transition-colors whitespace-nowrap shrink-0"
              >
                WhatsApp Us
              </a>
            </div>

            <div className="mt-7 flex items-center gap-2.5 text-sm text-[#B7C7BE]">
              <Sparkles
                className="w-4 h-4 text-[#C8A157] shrink-0"
                aria-hidden="true"
              />
              <span>Plan your stay with a simple, direct enquiry</span>
            </div>
          </div>

          {/* Right Column: Room Enquiry Card */}
          <div id="enquiry-form" className="lg:col-span-5">
            <div className="bg-white rounded-2xl p-6 sm:p-8 shadow-[0_20px_50px_rgba(0,0,0,0.28)] text-[#1A3527]">
              <p className="text-[11px] font-semibold tracking-[0.18em] uppercase text-[#A6813B]">
                PLAN YOUR STAY
              </p>
              <h2 className="font-serif font-bold text-2xl sm:text-[28px] text-[#193B2A] mt-1">
                Room Enquiry
              </h2>
              <p className="text-sm text-[#5A6B62] mt-1.5">
                Share your travel details. We&apos;ll help you with your enquiry.
              </p>

              <form onSubmit={handleSubmit} className="mt-6 space-y-4" noValidate>
                <div>
                  <label
                    htmlFor="enquiry-name"
                    className="block text-[13px] font-semibold text-[#193B2A] mb-1.5"
                  >
                    Full Name
                  </label>
                  <input
                    ref={nameInputRef}
                    id="enquiry-name"
                    type="text"
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="Enter your name"
                    required
                    className="w-full rounded-lg border border-[#DCD6C8] bg-[#FAF9F6] px-3.5 py-2.5 text-sm text-[#193B2A] placeholder:text-[#8E9892] focus:border-[#193B2A] focus:bg-white focus:outline-none transition-colors"
                  />
                </div>

                <div>
                  <label
                    htmlFor="enquiry-mobile"
                    className="block text-[13px] font-semibold text-[#193B2A] mb-1.5"
                  >
                    Mobile Number
                  </label>
                  <input
                    id="enquiry-mobile"
                    type="tel"
                    value={mobileNumber}
                    onChange={(e) => setMobileNumber(e.target.value)}
                    placeholder="Enter mobile number"
                    required
                    className="w-full rounded-lg border border-[#DCD6C8] bg-[#FAF9F6] px-3.5 py-2.5 text-sm text-[#193B2A] placeholder:text-[#8E9892] focus:border-[#193B2A] focus:bg-white focus:outline-none transition-colors tabular-nums"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="enquiry-checkin"
                      className="block text-[13px] font-semibold text-[#193B2A] mb-1.5"
                    >
                      Check-in Date
                    </label>
                    <input
                      id="enquiry-checkin"
                      type="date"
                      min={todayIso}
                      value={checkInDate}
                      onChange={(e) => setCheckInDate(e.target.value)}
                      className="w-full rounded-lg border border-[#DCD6C8] bg-[#FAF9F6] px-3.5 py-2.5 text-sm text-[#193B2A] focus:border-[#193B2A] focus:bg-white focus:outline-none transition-colors tabular-nums"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="enquiry-guests"
                      className="block text-[13px] font-semibold text-[#193B2A] mb-1.5"
                    >
                      Guests
                    </label>
                    <select
                      id="enquiry-guests"
                      value={guests}
                      onChange={(e) => setGuests(e.target.value)}
                      className="w-full rounded-lg border border-[#DCD6C8] bg-[#FAF9F6] px-3.5 py-2.5 text-sm text-[#193B2A] focus:border-[#193B2A] focus:bg-white focus:outline-none transition-colors"
                    >
                      <option value="">Select</option>
                      <option value="1 Guest (Double Bed Room)">1 Guest</option>
                      <option value="2 Guests (Double Bed Room)">
                        2 Guests (Double Bed)
                      </option>
                      <option value="3 Guests (Triple Bed Room)">
                        3 Guests (Triple Bed)
                      </option>
                      <option value="4 Guests (Four Bed Room)">
                        4 Guests (Four Bed)
                      </option>
                      <option value="5+ Guests (Multiple Rooms)">
                        5+ Guests / Group
                      </option>
                    </select>
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="enquiry-notes"
                    className="block text-[13px] font-semibold text-[#193B2A] mb-1.5"
                  >
                    Additional Requirements
                  </label>
                  <textarea
                    id="enquiry-notes"
                    rows={3}
                    value={requirements}
                    onChange={(e) => setRequirements(e.target.value)}
                    placeholder="Any special requirements? (Optional)"
                    className="w-full rounded-lg border border-[#DCD6C8] bg-[#FAF9F6] px-3.5 py-2.5 text-sm text-[#193B2A] placeholder:text-[#8E9892] focus:border-[#193B2A] focus:bg-white focus:outline-none transition-colors resize-y"
                  />
                </div>

                {errorMsg && (
                  <p
                    role="alert"
                    className="text-xs font-medium text-red-700 bg-red-50 border border-red-200 rounded-lg px-3 py-2"
                  >
                    {errorMsg}
                  </p>
                )}

                {submittedUrl && (
                  <div className="text-xs text-[#193B2A] bg-[#F4EFE4] border border-[#DFD4BC] rounded-lg px-3 py-2.5 flex items-center justify-between gap-2">
                    <span>Your enquiry is ready for WhatsApp.</span>
                    <a
                      href={submittedUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-semibold underline text-[#193B2A] whitespace-nowrap"
                    >
                      Open Chat ↗
                    </a>
                  </div>
                )}

                <button
                  type="submit"
                  className="w-full bg-[#193B2A] hover:bg-[#122B1E] text-white font-semibold text-sm sm:text-[15px] py-3.5 px-6 rounded-lg inline-flex items-center justify-center gap-2 transition-colors cursor-pointer"
                >
                  <span>Send Enquiry on WhatsApp</span>
                  <ArrowRight className="w-4 h-4" />
                </button>

                <a
                  ref={hiddenLinkRef}
                  href={submittedUrl || buildWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hidden"
                  tabIndex={-1}
                  aria-hidden="true"
                >
                  Open WhatsApp
                </a>

                <p className="text-[11px] sm:text-xs text-[#6B7A72] text-center leading-relaxed pt-1">
                  Your enquiry will open directly in WhatsApp. No online payment
                  is required through this form.
                </p>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
