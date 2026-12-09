import React, { useEffect, useState } from 'react';
import { Menu, X, MapPin, MessageCircle } from 'lucide-react';
import { BrandLogo } from './BrandLogo';
import {
  buildWhatsAppUrl,
  GOOGLE_MAPS_URL,
  PROPERTY_ADDRESS,
  WHATSAPP_NUMBER_DISPLAY,
} from '../data/guestHouseData';

const NAV_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'About Us', href: '#about' },
  { label: 'Our Rooms', href: '#rooms' },
  { label: 'Stay Rules', href: '#rules' },
  { label: 'FAQs', href: '#faqs' },
  { label: 'Get In Touch', href: '#location' },
];

export const Header: React.FC = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMenuOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  return (
    <>
      <header className="sticky top-0 z-40 w-full bg-white border-b border-[#E7E1D3]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-[72px] sm:h-20 flex items-center justify-between gap-4">
          <a
            href="#home"
            className="focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C8A157] rounded-md"
            aria-label="Anagha Guest House Home"
          >
            <BrandLogo />
          </a>

          <button
            type="button"
            onClick={() => setMenuOpen(true)}
            aria-label="Open navigation menu"
            aria-expanded={menuOpen}
            className="w-11 h-11 rounded-lg border border-[#E5DEC9] bg-[#FAF8F2] hover:bg-[#F3EEE0] text-[#193B2A] inline-flex items-center justify-center transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#193B2A] shrink-0"
          >
            <Menu className="w-5 h-5" strokeWidth={1.8} />
          </button>
        </div>
      </header>

      {/* Navigation Drawer Overlay */}
      {menuOpen && (
        <div
          className="fixed inset-0 z-50 flex justify-end"
          role="dialog"
          aria-modal="true"
          aria-label="Site Navigation"
        >
          <div
            className="fixed inset-0 bg-[#11281C]/55 backdrop-blur-[2px] transition-opacity"
            onClick={() => setMenuOpen(false)}
          />

          <nav className="relative w-full max-w-sm bg-[#FAF7F0] h-full shadow-2xl flex flex-col justify-between p-6 sm:p-8 overflow-y-auto border-l border-[#E5DEC9]">
            <div>
              <div className="flex items-center justify-between pb-5 border-b border-[#E5DEC9]">
                <BrandLogo compact />
                <button
                  type="button"
                  onClick={() => setMenuOpen(false)}
                  aria-label="Close navigation menu"
                  className="w-10 h-10 rounded-lg border border-[#E5DEC9] bg-white hover:bg-[#F3EEE0] text-[#193B2A] inline-flex items-center justify-center cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <ul className="mt-6 space-y-1">
                {NAV_LINKS.map((link) => (
                  <li key={link.href}>
                    <a
                      href={link.href}
                      onClick={() => setMenuOpen(false)}
                      className="block px-3 py-3 rounded-lg font-serif text-lg font-medium text-[#193B2A] hover:bg-white hover:text-[#B89047] transition-colors"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div className="pt-6 border-t border-[#E5DEC9] space-y-4">
              <div className="text-xs text-[#5A6B62] space-y-1.5">
                <p className="font-semibold uppercase tracking-wider text-[#A6813B]">
                  Location
                </p>
                <a
                  href={GOOGLE_MAPS_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-start gap-2 text-[#193B2A] hover:text-[#B89047] transition-colors"
                >
                  <MapPin className="w-4 h-4 text-[#C8A157] shrink-0 mt-0.5" />
                  <span>{PROPERTY_ADDRESS}</span>
                </a>
              </div>

              <a
                href={buildWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setMenuOpen(false)}
                className="w-full bg-[#193B2A] hover:bg-[#122B1E] text-white font-semibold py-3.5 px-5 rounded-lg flex items-center justify-center gap-2 transition-colors"
              >
                <MessageCircle className="w-4 h-4 text-[#C8A157]" />
                <span>WhatsApp: {WHATSAPP_NUMBER_DISPLAY}</span>
              </a>
            </div>
          </nav>
        </div>
      )}
    </>
  );
};
