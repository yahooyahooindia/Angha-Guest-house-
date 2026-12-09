export const WHATSAPP_NUMBER_RAW = '918893759574';
export const WHATSAPP_NUMBER_DISPLAY = '+91 88937 59574';
export const PROPERTY_NAME = 'Anagha Guest House';
export const PROPERTY_TAGLINE = 'A Welcoming Stay';
export const PROPERTY_ADDRESS = 'MJ89+87R, Subramanya, Karnataka 574238';
export const GOOGLE_MAPS_URL =
  'https://www.google.com/maps/search/?api=1&query=MJ89%2B87R%2C+Subramanya%2C+Karnataka+574238';

export const PROPERTY_IMAGE =
  '/src/assets/images/regenerated_image_1796828713818.webp';

export function buildWhatsAppUrl(message?: string): string {
  const defaultMsg =
    'Hello Anagha Guest House, I would like to enquire about room availability and booking details.';
  const text = encodeURIComponent(message || defaultMsg);
  return `https://wa.me/${WHATSAPP_NUMBER_RAW}?text=${text}`;
}

export interface RoomCategory {
  id: string;
  number: string;
  badge: string;
  name: string;
  image: string;
  imageAlt: string;
  description: string;
  facilities: Array<{
    label: string;
    icon: 'bed' | 'ac' | 'bath' | 'water' | 'users' | 'sparkle';
  }>;
  whatsappMessage: string;
}

export const ROOM_CATEGORIES: RoomCategory[] = [
  {
    id: 'double-bed-room',
    number: '01',
    badge: 'DOUBLE BED',
    name: 'Double Bed Room',
    image: '/src/assets/images/double_bed_room_1796813230423.jpg',
    imageAlt: 'Double Bed Room at Anagha Guest House in Subramanya',
    description:
      'A clean and comfortable double-bed accommodation option suited for couples, pilgrims and small families seeking a restful stay.',
    facilities: [
      { label: 'Double Bed', icon: 'bed' },
      { label: 'AC / Non-AC Option', icon: 'ac' },
      { label: 'Attached Bathroom', icon: 'bath' },
      { label: 'Hot Water Facility', icon: 'water' },
    ],
    whatsappMessage:
      'Hello Anagha Guest House, I would like to enquire and book a Double Bed Room. Please share availability and tariff details.',
  },
  {
    id: 'triple-bed-room',
    number: '02',
    badge: 'TRIPLE BED',
    name: 'Triple Bed Room',
    image: '/src/assets/images/regenerated_image_1796827993524.webp',
    imageAlt: 'Triple Bed Room at Anagha Guest House in Subramanya',
    description:
      'A spacious three-bed accommodation option crafted for families and small pilgrimage groups travelling together comfortably.',
    facilities: [
      { label: 'Three Beds', icon: 'bed' },
      { label: 'AC / Non-AC Option', icon: 'ac' },
      { label: 'Attached Bathroom', icon: 'bath' },
      { label: 'Clean Fresh Linen', icon: 'sparkle' },
    ],
    whatsappMessage:
      'Hello Anagha Guest House, I would like to enquire and book a Triple Bed Room. Please share availability and tariff details.',
  },
  {
    id: 'four-bed-room',
    number: '03',
    badge: 'FOUR BED',
    name: 'Four Bed Room',
    image: '/src/assets/images/four_bed_room_1796813229912.jpg',
    imageAlt: 'Four Bed Room at Anagha Guest House in Subramanya',
    description:
      'A spacious four-bed family accommodation option ideal for larger families, relatives and pilgrimage groups staying together.',
    facilities: [
      { label: 'Four-Bed Capacity', icon: 'users' },
      { label: 'AC / Non-AC Option', icon: 'ac' },
      { label: 'Attached Bathroom', icon: 'bath' },
      { label: 'Hot Water Facility', icon: 'water' },
    ],
    whatsappMessage:
      'Hello Anagha Guest House, I would like to enquire and book a Four Bed Room. Please share availability and tariff details.',
  },
];

export interface AboutFeature {
  title: string;
  description: string;
}

export const ABOUT_FEATURES: AboutFeature[] = [
  {
    title: 'Family-Focused',
    description: 'Accommodation enquiries for families travelling together.',
  },
  {
    title: 'Pilgrim-Friendly',
    description: 'A welcoming stay option for people on spiritual journeys.',
  },
  {
    title: 'Easy Enquiries',
    description: 'Connect directly with us to enquire about rooms and availability.',
  },
  {
    title: 'Guest Communication',
    description: 'Get accommodation information before planning your visit.',
  },
];

export interface RuleItem {
  number: string;
  title: string;
  description: string;
  icon:
    | 'clock'
    | 'id'
    | 'users'
    | 'volume'
    | 'visitor'
    | 'home'
    | 'shield'
    | 'rupee'
    | 'sparkle'
    | 'alert';
}

export const STAY_RULES: RuleItem[] = [
  {
    number: '01',
    title: 'Check-In & Check-Out',
    description:
      'Please confirm check-in and check-out timings with the property before arrival.',
    icon: 'clock',
  },
  {
    number: '02',
    title: 'Valid ID Proof',
    description:
      'All guests must carry valid government-issued identification for registration at check-in.',
    icon: 'id',
  },
  {
    number: '03',
    title: 'Guest Occupancy',
    description:
      'Guests must follow the occupancy limits applicable to their booked room category.',
    icon: 'users',
  },
  {
    number: '04',
    title: 'Maintain Silence',
    description:
      'Please avoid loud music, shouting and disturbances, especially during night hours.',
    icon: 'volume',
  },
  {
    number: '05',
    title: 'Visitor Policy',
    description:
      'Outside visitors should be permitted by the property management before entering guest areas.',
    icon: 'visitor',
  },
  {
    number: '06',
    title: 'Property Cleanliness',
    description:
      'Guests are requested to keep rooms and common areas clean and use facilities responsibly.',
    icon: 'home',
  },
  {
    number: '07',
    title: 'Safety & Security',
    description:
      'Please take care of personal belongings and follow all property safety instructions.',
    icon: 'shield',
  },
  {
    number: '08',
    title: 'Payments & Charges',
    description:
      'Confirm room rates, applicable taxes and payment terms with the management before arrival.',
    icon: 'rupee',
  },
  {
    number: '09',
    title: 'Respect Other Guests',
    description:
      'Maintain courtesy towards other guests and respect the shared accommodation environment.',
    icon: 'sparkle',
  },
  {
    number: '10',
    title: 'Damages & Responsibility',
    description:
      'Guests may be responsible for damage caused to property or furnishings during their stay.',
    icon: 'alert',
  },
];

export interface FaqItem {
  question: string;
  answer: string;
}

export const FAQ_ITEMS: FaqItem[] = [
  {
    question: '1. How can I enquire about room availability at Anagha Guest House?',
    answer:
      'You can fill out the Room Enquiry form at the top of this page or click any WhatsApp booking button to message us directly on +91 88937 59574 with your travel dates and guest count.',
  },
  {
    question: '2. What types of rooms are available at Anagha Guest House?',
    answer:
      'We offer three comfortable room categories: Double Bed Room, Triple Bed Room, and Four Bed Room, suited for couples, families, and pilgrim groups.',
  },
  {
    question: '3. Can families and pilgrims stay at Anagha Guest House?',
    answer:
      'Yes, Anagha Guest House is specially designed to provide a calm, clean, and welcoming stay for families, pilgrims, and spiritual travellers visiting Subramanya.',
  },
  {
    question: '4. Are AC and Non-AC room options available?',
    answer:
      'Both AC and Non-AC options are available depending on room category and availability. Please confirm your preferred option when enquiring on WhatsApp.',
  },
  {
    question: '5. How can I confirm the room tariff?',
    answer:
      'Room tariffs vary by room category, AC/Non-AC preference, and seasonal pilgrimage dates. Message us directly on WhatsApp (+91 88937 59574) for exact rates for your dates.',
  },
  {
    question: '6. What documents are required during check-in?',
    answer:
      'All adult guests are required to present a valid government-issued photo ID (such as Aadhaar Card, Passport, Driving Licence, or Voter ID) at check-in.',
  },
  {
    question: '7. Can I enquire about accommodation for a group?',
    answer:
      'Yes, families and larger pilgrimage groups can book multiple Triple Bed or Four Bed rooms together. Share your total guest count via our WhatsApp enquiry for assistance.',
  },
  {
    question: '8. What are the check-in and check-out timings?',
    answer:
      'Check-in and check-out timings are confirmed directly at the time of booking enquiry to align with your travel schedule in Subramanya.',
  },
  {
    question: '9. How can I contact Anagha Guest House for assistance?',
    answer:
      'You can reach our team directly on WhatsApp at +91 88937 59574 or visit us at MJ89+87R, Subramanya, Karnataka 574238.',
  },
  {
    question: '10. Should I confirm my booking before travelling?',
    answer:
      'Yes, especially during weekends, festivals, and auspicious pilgrimage days in Subramanya, we strongly recommend confirming your room availability with us on WhatsApp prior to travel.',
  },
];

export interface PolicyContent {
  id: string;
  title: string;
  paragraphs: string[];
}

export const POLICY_DOCUMENTS: PolicyContent[] = [
  {
    id: 'privacy',
    title: 'Privacy Policy',
    paragraphs: [
      'Anagha Guest House respects your privacy. Information shared through the Room Enquiry form—such as your name, mobile number, check-in date, and guest preferences—is used solely to respond to your stay enquiry via WhatsApp.',
      'We do not store personal payment card details on this website, nor do we sell or share guest contact details with third-party marketers. Identification records collected at check-in are maintained strictly in accordance with local hospitality regulations.',
    ],
  },
  {
    id: 'terms',
    title: 'Terms & Conditions',
    paragraphs: [
      'All room enquiries submitted on this website are subject to availability confirmation from Anagha Guest House management. Standard guest house rules regarding valid government ID proof, occupancy limits, and peaceful conduct apply to all stays.',
      'Guests are requested to verify check-in/check-out timings, room category selection (Double Bed, Triple Bed, or Four Bed), and final tariff details directly with our team before arrival.',
    ],
  },
  {
    id: 'cancellation',
    title: 'Cancellation & Refund Policy',
    paragraphs: [
      'Because bookings and availability are handled directly via WhatsApp communication, any changes, rescheduling, or cancellations should be communicated to +91 88937 59574 as early as possible.',
      'Applicable cancellation terms or advance adjustments, if any, are shared clearly at the time of booking confirmation.',
    ],
  },
  {
    id: 'booking',
    title: 'Booking Policy',
    paragraphs: [
      'No online payment is collected through the enquiry form on this website. Submitting an enquiry opens a direct WhatsApp conversation with Anagha Guest House so our team can confirm room availability and tariff.',
      'Room allocation is confirmed only after verification of guest details and confirmation from management.',
    ],
  },
  {
    id: 'disclaimer',
    title: 'Disclaimer',
    paragraphs: [
      'Information on this website—including room descriptions, facilities, and stay guidelines—is provided to help families and pilgrims plan their visit to Subramanya.',
      'Exact room availability, seasonal rates, and specific check-in arrangements are confirmed directly by Anagha Guest House management at the time of enquiry.',
    ],
  },
];
