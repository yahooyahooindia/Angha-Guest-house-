import React, { useState } from 'react';
import {
  ArrowRight,
  Bath,
  BedDouble,
  Droplets,
  MessageCircle,
  Snowflake,
  Sparkles,
  Users,
} from 'lucide-react';
import {
  buildWhatsAppUrl,
  ROOM_CATEGORIES,
  RoomCategory,
} from '../data/guestHouseData';

const FacilityIcon: React.FC<{
  type: RoomCategory['facilities'][number]['icon'];
}> = ({ type }) => {
  switch (type) {
    case 'bed':
      return <BedDouble className="w-3.5 h-3.5" />;
    case 'ac':
      return <Snowflake className="w-3.5 h-3.5" />;
    case 'bath':
      return <Bath className="w-3.5 h-3.5" />;
    case 'water':
      return <Droplets className="w-3.5 h-3.5" />;
    case 'users':
      return <Users className="w-3.5 h-3.5" />;
    case 'sparkle':
    default:
      return <Sparkles className="w-3.5 h-3.5" />;
  }
};

const RoomCard: React.FC<{ room: RoomCategory }> = ({ room }) => {
  const [imgError, setImgError] = useState(false);

  return (
    <article className="bg-white rounded-xl border border-[#E6DFD1] shadow-sm p-6 flex flex-col justify-between transition-shadow hover:shadow-md">
      <div>
        {/* Card Top Row: Number + Category Tag */}
        <div className="flex items-center justify-between gap-3 pb-4 border-b border-[#EFE9DB]">
          <span className="font-serif font-semibold text-3xl text-[#C8A157] tabular-nums leading-none">
            {room.number}
          </span>
          <span className="bg-[#F4EFE4] text-[#8A6A2E] text-[11px] font-semibold tracking-[0.12em] uppercase px-3 py-1.5 rounded">
            {room.badge}
          </span>
        </div>

        {/* Room Photo */}
        <div className="mt-5 rounded-lg overflow-hidden bg-[#F2ECE0] aspect-[4/3]">
          {!imgError ? (
            <img
              src={room.image}
              alt={room.imageAlt}
              referrerPolicy="no-referrer"
              onError={() => setImgError(true)}
              className="w-full h-full object-cover"
            />
          ) : (
            <div className="w-full h-full flex flex-col items-center justify-center p-4 text-center bg-gradient-to-br from-[#F4EFE4] to-[#E6DEC8]">
              <BedDouble className="w-8 h-8 text-[#193B2A] mb-2" />
              <span className="font-serif text-sm font-semibold text-[#193B2A]">
                {room.name}
              </span>
            </div>
          )}
        </div>

        {/* Room Name & Description */}
        <h3 className="font-serif font-bold text-2xl text-[#193B2A] mt-5">
          {room.name}
        </h3>
        <p className="text-sm text-[#5A6B62] leading-relaxed mt-2.5">
          {room.description}
        </p>

        <div className="border-t border-[#EFE9DB] my-5" />

        {/* Facilities */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {room.facilities.map((facility) => (
            <div
              key={facility.label}
              className="flex items-center gap-2.5 text-[13px] font-medium text-[#2E4639]"
            >
              <span className="w-7 h-7 rounded-full bg-[#F4EFE4] text-[#9E7B3B] flex items-center justify-center shrink-0">
                <FacilityIcon type={facility.icon} />
              </span>
              <span>{facility.label}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Room WhatsApp Booking Button */}
      <div className="mt-6 pt-4 border-t border-[#EFE9DB]">
        <a
          href={buildWhatsAppUrl(room.whatsappMessage)}
          target="_blank"
          rel="noopener noreferrer"
          className="w-full bg-[#193B2A] hover:bg-[#122B1E] text-white font-semibold text-sm py-3 px-4 rounded-lg inline-flex items-center justify-center gap-2 transition-colors"
        >
          <MessageCircle className="w-4 h-4 text-[#C8A157]" />
          <span>Book on WhatsApp</span>
          <ArrowRight className="w-4 h-4" />
        </a>
      </div>
    </article>
  );
};

export const RoomsSection: React.FC = () => {
  return (
    <section
      id="rooms"
      className="bg-[#FAF7F0] border-t border-[#E8E2D5] py-16 sm:py-20 lg:py-24"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div className="text-center max-w-2xl mx-auto">
          <p className="text-[11px] sm:text-xs font-semibold tracking-[0.18em] uppercase text-[#A6813B]">
            OUR ACCOMMODATION
          </p>
          <h2 className="font-serif font-bold text-3xl sm:text-4xl lg:text-[42px] leading-[1.2] text-[#193B2A] mt-2 text-balance">
            Find the Right Room for{' '}
            <span className="text-[#B89047]">Your Stay</span>
          </h2>
          <p className="text-[#5A6B62] text-[15px] sm:text-base leading-relaxed mt-3">
            Explore our accommodation options for families, pilgrims and group
            travellers. Choose from our room categories and enquire about
            availability and pricing.
          </p>
        </div>

        {/* 3 Room Category Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-12">
          {ROOM_CATEGORIES.map((room) => (
            <RoomCard key={room.id} room={room} />
          ))}
        </div>

        {/* Booking CTA Banner */}
        <div className="mt-12 bg-[#193B2A] rounded-2xl p-7 sm:p-10 text-white flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6 shadow-lg">
          <div className="max-w-xl">
            <p className="text-[11px] font-semibold tracking-[0.18em] uppercase text-[#C8A157]">
              PLAN YOUR STAY WITH US
            </p>
            <h3 className="font-serif font-bold text-2xl sm:text-3xl text-white mt-2">
              Looking for the Right Accommodation?
            </h3>
            <p className="text-[#DCE5DF] text-sm sm:text-[15px] leading-relaxed mt-2">
              Tell us about your travel plans, number of guests and preferred
              room type. Our team can help you enquire about availability and
              room rates.
            </p>
          </div>

          <a
            href={buildWhatsAppUrl(
              'Hello Anagha Guest House, I would like to enquire about room availability and rates.'
            )}
            target="_blank"
            rel="noopener noreferrer"
            className="bg-[#C8A157] hover:bg-[#b89149] text-[#153122] font-semibold text-sm sm:text-[15px] px-6 py-4 rounded-lg inline-flex items-center justify-center gap-2.5 transition-colors whitespace-nowrap shrink-0"
          >
            <MessageCircle className="w-4 h-4" />
            <span>Enquire &amp; Book on WhatsApp</span>
            <ArrowRight className="w-4 h-4" />
          </a>
        </div>
      </div>
    </section>
  );
};
