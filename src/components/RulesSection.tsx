import React from 'react';
import {
  AlertCircle,
  ArrowRight,
  Clock,
  Home,
  IdCard,
  IndianRupee,
  Info,
  ShieldCheck,
  Sparkles,
  UserCheck,
  Users,
  Volume2,
} from 'lucide-react';
import { buildWhatsAppUrl, RuleItem, STAY_RULES } from '../data/guestHouseData';

const RuleIcon: React.FC<{ type: RuleItem['icon'] }> = ({ type }) => {
  switch (type) {
    case 'clock':
      return <Clock className="w-4 h-4" />;
    case 'id':
      return <IdCard className="w-4 h-4" />;
    case 'users':
      return <Users className="w-4 h-4" />;
    case 'volume':
      return <Volume2 className="w-4 h-4" />;
    case 'visitor':
      return <UserCheck className="w-4 h-4" />;
    case 'home':
      return <Home className="w-4 h-4" />;
    case 'shield':
      return <ShieldCheck className="w-4 h-4" />;
    case 'rupee':
      return <IndianRupee className="w-4 h-4" />;
    case 'sparkle':
      return <Sparkles className="w-4 h-4" />;
    case 'alert':
    default:
      return <AlertCircle className="w-4 h-4" />;
  }
};

export const RulesSection: React.FC = () => {
  return (
    <section
      id="rules"
      className="bg-white border-t border-[#E8E2D5] py-16 sm:py-20 lg:py-24"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div className="text-center max-w-2xl mx-auto">
          <p className="text-[11px] sm:text-xs font-semibold tracking-[0.18em] uppercase text-[#A6813B]">
            GUEST INFORMATION
          </p>
          <h2 className="font-serif font-bold text-3xl sm:text-4xl lg:text-[42px] leading-[1.2] text-[#193B2A] mt-2 text-balance">
            Rules &amp; Regulations{' '}
            <span className="block text-[#B89047] mt-1">
              For a Pleasant Stay
            </span>
          </h2>
          <p className="text-[#5A6B62] text-[15px] sm:text-base leading-relaxed mt-3">
            To help maintain a comfortable and respectful environment for
            everyone, guests are requested to follow these accommodation
            guidelines.
          </p>
        </div>

        {/* 10 Numbered Rule Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-12">
          {STAY_RULES.map((rule) => (
            <article
              key={rule.number}
              className="bg-[#FAF8F2] border border-[#EAE3D5] rounded-xl p-6 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between gap-3 mb-5">
                  <span className="w-9 h-9 rounded-full bg-[#EFE9DA] text-[#5B7065] flex items-center justify-center shrink-0">
                    <RuleIcon type={rule.icon} />
                  </span>
                  <span className="font-serif font-semibold text-2xl text-[#C8B288] tabular-nums">
                    {rule.number}
                  </span>
                </div>

                <h3 className="font-serif font-bold text-xl text-[#193B2A]">
                  {rule.title}
                </h3>
                <p className="text-sm text-[#5A6B62] leading-relaxed mt-2.5">
                  {rule.description}
                </p>
              </div>
            </article>
          ))}
        </div>

        {/* Rules CTA Banner */}
        <div className="mt-10 bg-[#193B2A] rounded-2xl p-6 sm:p-8 text-white flex flex-col md:flex-row md:items-center md:justify-between gap-6">
          <div className="flex items-start gap-4">
            <span className="w-10 h-10 rounded-full border border-[#C8A157]/60 text-[#C8A157] flex items-center justify-center shrink-0 mt-0.5">
              <Info className="w-5 h-5" />
            </span>
            <div>
              <h3 className="font-serif font-bold text-xl sm:text-2xl text-white">
                Need Clarification About Stay Rules?
              </h3>
              <p className="text-[#DCE5DF] text-sm mt-1.5 max-w-2xl leading-relaxed">
                Please contact Anagha Guest House before booking if you have any
                questions about accommodation guidelines, room availability or
                payment terms.
              </p>
            </div>
          </div>

          <a
            href={buildWhatsAppUrl(
              'Hello Anagha Guest House, I have a question regarding your stay rules and room availability.'
            )}
            target="_blank"
            rel="noopener noreferrer"
            className="bg-[#C8A157] hover:bg-[#b89149] text-[#153122] font-semibold text-sm px-6 py-3 rounded-lg inline-flex items-center justify-center gap-2 transition-colors whitespace-nowrap shrink-0"
          >
            <span>Contact Us</span>
            <ArrowRight className="w-4 h-4" />
          </a>
        </div>
      </div>
    </section>
  );
};
