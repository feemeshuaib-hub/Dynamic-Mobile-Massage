export type ServiceCategory = 'All' | 'Massage' | 'Hands & Feet' | 'Skin & Body';

export interface ServiceItem {
  id: string;
  name: string;
  category: Exclude<ServiceCategory, 'All'>;
  shortDescription: string;
  detailNote: string;
  image: string;
  srcSet?: string;
  width: number;
  height: number;
  alt: string;
  defaultDuration?: string;
  objectPosition?: string;
  featured?: boolean;
}

export interface BookingTreatmentOption {
  id: string;
  name: string;
  category: Exclude<ServiceCategory, 'All'>;
  defaultDuration?: string;
}

export interface GalleryItem {
  id: string;
  title: string;
  category: Exclude<ServiceCategory, 'All'>;
  caption: string;
  image: string;
  srcSet?: string;
  width: number;
  height: number;
  alt: string;
  fit?: 'contain' | 'cover';
  objectPosition?: string;
}

export interface ReviewItem {
  id: string;
  clientName: string;
  location?: string;
  service: string;
  quote: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

/**
 * Editable business configuration for Dynamic Mobile Massage.
 * Update contact placeholders, social links, gallery images,
 * and genuine customer reviews directly in this single file.
 */
export const BUSINESS_CONFIG = {
  name: 'Dynamic Mobile Massage',
  tagline: 'Your Space, Our Touch, Total Relaxation.',
  heroImage: '/assets/optimized/hero-main-1080.webp',
  heroImageSrcSet:
    '/assets/optimized/hero-main-480.webp 480w, /assets/optimized/hero-main-768.webp 768w, /assets/optimized/hero-main-1080.webp 1080w, /assets/optimized/hero-main-1440.webp 1440w',
  heroImageSizes: '(max-width: 1023px) 92vw, 56vw',
  heroImageWidth: 1440,
  heroImageHeight: 960,
  heroThumb: '/assets/optimized/hero-main-480.webp',
  heroImageAlt:
    'Dynamic Mobile Massage official visual showing the gold lotus logo, tagline, and a professional therapist providing a relaxing massage to a client.',
  operatingHours: {
    days: 'Monday to Sunday',
    hours: 'Open 24 Hours',
    short: 'Open 24 Hours · 7 Days a Week',
  },
  serviceLocations: [
    {
      name: 'Lagos',
      summary: 'Home and hotel appointments arranged across residential neighbourhoods and hotels in Lagos.',
    },
    {
      name: 'Abuja',
      summary: 'Mobile massage and personal care visits brought directly to homes and hotels in Abuja.',
    },
    {
      name: 'Port Harcourt',
      summary: 'Relaxing mobile sessions delivered discreetly to homes and hotels across Port Harcourt.',
    },
    {
      name: 'Warri',
      summary: 'Convenient appointments brought directly to clients at home or in hotels around Warri.',
    },
    {
      name: 'Ibadan',
      summary: 'Relaxing mobile sessions arranged around your home or hotel schedule in Ibadan.',
    },
    {
      name: 'Asaba',
      summary: 'Professional home and hotel massage and personal care visits across Asaba.',
    },
  ],
  contact: {
    whatsappNumber: '2347078958863',
    whatsappDisplay: '+234 707 895 8863',
    phoneDisplay: '+234 707 895 8863',
    phoneHref: 'tel:+2347078958863',
    email: 'vvichelae@gmail.com',
    emailHref: 'mailto:vvichelae@gmail.com',
  },
} as const;

export const SERVICES: ServiceItem[] = [
  {
    id: 'all-kinds-of-massage',
    name: 'All Kinds of Massage',
    category: 'Massage',
    shortDescription:
      'Professional massage sessions that help you relax, unwind, and feel refreshed in the privacy of your own space.',
    detailNote:
      'Includes Hot Stone Massage (60 Minutes), Couples Massage (60 Minutes), and Special Massage (60 Minutes).',
    image: '/assets/optimized/service-massage-736.webp',
    srcSet:
      '/assets/optimized/service-massage-480.webp 480w, /assets/optimized/service-massage-736.webp 736w',
    width: 736,
    height: 1307,
    alt: 'Specialist applying a soothing treatment cream with a soft brush next to brass bowls on crisp white linen',
    featured: true,
  },
  {
    id: 'pedicure',
    name: 'Pedicure',
    category: 'Hands & Feet',
    shortDescription:
      'Thoughtful foot care that leaves your feet feeling clean, refreshed, and well cared for.',
    detailNote: 'Warm soak, careful grooming, and soothing care.',
    defaultDuration: '45 Minutes',
    image: '/assets/optimized/service-pedicure-736.webp',
    srcSet:
      '/assets/optimized/service-pedicure-480.webp 480w, /assets/optimized/service-pedicure-736.webp 736w',
    width: 736,
    height: 834,
    alt: 'Client feet soaking in a warm copper bowl with rose petals during a professional pedicure',
    objectPosition: 'object-[center_58%]',
  },
  {
    id: 'manicure',
    name: 'Manicure',
    category: 'Hands & Feet',
    shortDescription:
      'Professional hand and nail care for a neat, polished finish without leaving your home or hotel.',
    detailNote: 'Careful shaping, cuticle care, and a nourished finish.',
    defaultDuration: '45 Minutes',
    image: '/assets/optimized/service-manicure-800.webp',
    srcSet:
      '/assets/optimized/service-manicure-480.webp 480w, /assets/optimized/service-manicure-800.webp 800w',
    width: 800,
    height: 597,
    alt: 'Luxury manicure hand and nail care session on crisp white linen with gold instruments',
  },
  {
    id: 'facials',
    name: 'Facials',
    category: 'Skin & Body',
    shortDescription:
      'Gentle facial treatments that refresh and care for your skin using clean, hygienic methods.',
    detailNote: 'Gentle skincare suited to your natural glow.',
    defaultDuration: '60 Minutes',
    image: '/assets/optimized/service-facials-736.webp',
    srcSet:
      '/assets/optimized/service-facials-480.webp 480w, /assets/optimized/service-facials-736.webp 736w',
    width: 736,
    height: 1214,
    alt: 'Client relaxing with closed eyes during a gentle cleansing facial skincare treatment',
    objectPosition: 'object-[center_46%]',
  },
  {
    id: 'waxing',
    name: 'Waxing',
    category: 'Skin & Body',
    shortDescription:
      'Discreet personal grooming and waxing prepared cleanly for your comfort and smooth results.',
    detailNote: 'Clean, disposable applicators and gentle preparation.',
    defaultDuration: '60 Minutes',
    image: '/assets/optimized/service-waxing-736.webp',
    srcSet:
      '/assets/optimized/service-waxing-480.webp 480w, /assets/optimized/service-waxing-736.webp 736w',
    width: 736,
    height: 736,
    alt: 'Specialist applying warm golden wax with a wooden spatula and strip next to a professional wax warmer',
    objectPosition: 'object-[center_45%]',
  },
  {
    id: 'body-scrub',
    name: 'Body Scrub',
    category: 'Skin & Body',
    shortDescription:
      'Body exfoliation treatments that gently lift away dead skin cells and leave your skin feeling smoother.',
    detailNote: 'Natural sugar exfoliation with a warm towel finish.',
    defaultDuration: '60 Minutes',
    image: '/assets/optimized/service-body-scrub-736.webp',
    srcSet:
      '/assets/optimized/service-body-scrub-480.webp 480w, /assets/optimized/service-body-scrub-736.webp 736w',
    width: 736,
    height: 1308,
    alt: 'Smooth, luminous skin in a white robe resting beside a golden body care bottle on white marble',
    objectPosition: 'object-[center_52%]',
  },
  {
    id: 'body-polish',
    name: 'Body Polish',
    category: 'Skin & Body',
    shortDescription:
      'A gentle body care treatment that leaves your skin feeling refreshed, silky, and smooth.',
    detailNote: 'A soft finishing treatment for smooth, healthy looking skin.',
    defaultDuration: '60 Minutes',
    image: '/assets/optimized/service-body-polish-800.webp',
    srcSet:
      '/assets/optimized/service-body-polish-480.webp 480w, /assets/optimized/service-body-polish-800.webp 800w',
    width: 800,
    height: 597,
    alt: 'Radiant smooth skin illuminated in warm sunlight after a nourishing golden body polish session',
  },
  {
    id: 'body-massage',
    name: 'Body Massage',
    category: 'Massage',
    shortDescription:
      'Professional full body massage designed to ease tension, relax tired muscles and provide a refreshing experience in the comfort of your home or hotel.',
    detailNote: 'Relaxing treatments tailored to your comfort and preferences.',
    image: '/assets/optimized/service-body-massage-736.webp',
    srcSet:
      '/assets/optimized/service-body-massage-480.webp 480w, /assets/optimized/service-body-massage-736.webp 736w',
    width: 736,
    height: 1104,
    alt: 'Relaxing full body massage, warm oil, cupping, and hand and foot care session',
    objectPosition: 'object-top',
  },
];

export const BOOKING_TREATMENTS: BookingTreatmentOption[] = [
  ...SERVICES.map((service) => ({
    id: service.id,
    name: service.name,
    category: service.category,
    defaultDuration: service.defaultDuration,
  })),
  {
    id: 'hot-stone-massage',
    name: 'Hot Stone Massage',
    category: 'Massage',
    defaultDuration: '60 Minutes',
  },
  {
    id: 'couples-massage',
    name: 'Couples Massage',
    category: 'Massage',
    defaultDuration: '60 Minutes',
  },
  {
    id: 'special-massage',
    name: 'Special Massage',
    category: 'Massage',
    defaultDuration: '60 Minutes',
  },
];

export function getDefaultDurationForTreatment(treatmentName: string): string | undefined {
  return BOOKING_TREATMENTS.find((item) => item.name === treatmentName)?.defaultDuration;
}

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'gallery-massage',
    title: 'Private Massage Session',
    category: 'Massage',
    caption: 'Attentive mobile massage care delivered directly to your preferred room.',
    image: '/assets/optimized/hero-main-768.webp',
    srcSet:
      '/assets/optimized/hero-main-480.webp 480w, /assets/optimized/hero-main-768.webp 768w, /assets/optimized/hero-main-1080.webp 1080w',
    width: 768,
    height: 512,
    alt: 'Dynamic Mobile Massage session with therapist caring for a resting male client',
  },
  {
    id: 'gallery-pedicure',
    title: 'Restorative Foot Care',
    category: 'Hands & Feet',
    caption: 'Warm basin preparation, fresh linen, and dedicated mobile pedicure care.',
    image: '/assets/optimized/service-pedicure-736.webp',
    srcSet:
      '/assets/optimized/service-pedicure-480.webp 480w, /assets/optimized/service-pedicure-736.webp 736w',
    width: 736,
    height: 834,
    alt: 'Client feet soaking in a warm copper bowl with rose petals during a pedicure session',
    objectPosition: 'object-[center_58%]',
  },
  {
    id: 'gallery-manicure',
    title: 'Polished Hand & Nail Care',
    category: 'Hands & Feet',
    caption: 'Careful hand and nail polishing with clean manicure tools on soft white linen.',
    image: '/assets/optimized/gallery-manicure-417.webp',
    width: 417,
    height: 626,
    alt: 'Overhead view of a specialist applying soft nude nail polish with clean manicure tools on white linen',
    objectPosition: 'object-[center_48%]',
  },
  {
    id: 'gallery-facials',
    title: 'Refreshing Facial Care',
    category: 'Skin & Body',
    caption: 'Gentle facial sessions focused on comfort and calm.',
    image: '/assets/optimized/service-facials-736.webp',
    srcSet:
      '/assets/optimized/service-facials-480.webp 480w, /assets/optimized/service-facials-736.webp 736w',
    width: 736,
    height: 1214,
    alt: 'Client relaxing with closed eyes during a gentle cleansing facial skincare session',
    objectPosition: 'object-[center_46%]',
  },
  {
    id: 'gallery-waxing',
    title: 'Hygienic Grooming Setup',
    category: 'Skin & Body',
    caption: 'Thoughtful preparation with clean spatulas, warm wax, and fresh towels.',
    image: '/assets/optimized/service-waxing-736.webp',
    srcSet:
      '/assets/optimized/service-waxing-480.webp 480w, /assets/optimized/service-waxing-736.webp 736w',
    width: 736,
    height: 736,
    alt: 'Specialist applying warm golden wax with a wooden spatula and strip next to a wax warmer',
    objectPosition: 'object-[center_45%]',
  },
  {
    id: 'gallery-body-scrub',
    title: 'Golden Body Scrub',
    category: 'Skin & Body',
    caption: 'Exfoliating body care crafted to refresh texture and leave skin softer.',
    image: '/assets/optimized/gallery-body-scrub-722.webp',
    srcSet:
      '/assets/optimized/gallery-body-scrub-480.webp 480w, /assets/optimized/gallery-body-scrub-722.webp 722w',
    width: 722,
    height: 632,
    alt: 'Relaxing client receiving a smooth exfoliating skincare application with warm lighting',
    objectPosition: 'object-center',
  },
  {
    id: 'gallery-body-polish',
    title: 'Silky Body Polish',
    category: 'Skin & Body',
    caption: 'Nourishing oil finish for smooth, luminous skin after full body care.',
    image: '/assets/optimized/service-body-polish-800.webp',
    srcSet:
      '/assets/optimized/service-body-polish-480.webp 480w, /assets/optimized/service-body-polish-800.webp 800w',
    width: 800,
    height: 597,
    alt: 'Smooth shoulder and back glowing softly with nourishing oil in warm daylight',
  },
  {
    id: 'gallery-luxury-hand-care',
    title: 'Luxury Hand Care Treatment',
    category: 'Hands & Feet',
    caption:
      'A gentle, refreshing hand care experience designed to leave your hands feeling soft, smooth, and cared for.',
    image: '/assets/optimized/gallery-hand-care-736.webp',
    srcSet:
      '/assets/optimized/gallery-hand-care-480.webp 480w, /assets/optimized/gallery-hand-care-736.webp 736w',
    width: 736,
    height: 920,
    alt: 'Gentle sunlit hand massage treatment performed over a soft white robe',
    objectPosition: 'object-[center_56%]',
  },
];

/**
 * Verified customer reviews supplied directly by Dynamic Mobile Massage clients.
 */
export const CUSTOMER_REVIEWS: ReviewItem[] = [
  {
    id: 'review-onimis',
    clientName: 'Onimis',
    service: 'Massage Experience',
    quote:
      'The massage was a really relaxing experience. I appreciated the attention given throughout the session, and I felt comfortable from start to finish.',
  },
  {
    id: 'review-daniella',
    clientName: 'Daniella',
    service: 'Home Service',
    quote:
      'Having the massage done in my own home was very convenient. The service was professional, and I enjoyed not having to travel anywhere for my appointment.',
  },
  {
    id: 'review-ridwan',
    clientName: 'Ridwan',
    service: 'Professional Service',
    quote:
      'I had a good experience with Dynamic Mobile Massage. The service was handled professionally, and I appreciated the care and attention given during my session.',
  },
  {
    id: 'review-maxwell',
    clientName: 'Maxwell',
    service: 'Personal Care',
    quote:
      'I booked a personal care treatment and was pleased with the experience. Everything was handled with care, and I enjoyed the convenience of receiving the service at home.',
  },
  {
    id: 'review-endurance',
    clientName: 'Endurance',
    service: 'Overall Experience',
    quote:
      'My experience was pleasant. The appointment was convenient, the service was relaxing, and I appreciated the professional approach. I would consider booking again.',
  },
];

export const WHY_CHOOSE_ITEMS = [
  {
    title: 'Professional & Hygienic Service',
    description:
      'Every session is prepared with clean linen, fresh materials, and careful attention to hygiene from arrival to finish.',
  },
  {
    title: 'Relaxing Experience',
    description:
      'Calm, unhurried treatments designed to help you release daily stress and settle comfortably into your space.',
  },
  {
    title: 'Convenient Home & Hotel Appointments',
    description:
      'No traffic or waiting rooms. We bring your massage and personal care session straight to your home or hotel suite.',
  },
  {
    title: 'Reliable Booking',
    description:
      'Straightforward appointment scheduling with prompt communication through WhatsApp and direct contact.',
  },
  {
    title: 'Personalised Attention',
    description:
      'Appointments are coordinated personally by the owner and a trusted professional team when needed, focused on your comfort.',
  },
];

export const HOW_IT_WORKS_STEPS = [
  {
    step: '01',
    title: 'Choose your preferred service',
    description: 'Select one or multiple treatments from massage, hands & feet, or skin & body care.',
  },
  {
    step: '02',
    title: 'Contact us to schedule',
    description: 'Share your date, preferred time, location, and home or hotel detail via our booking form.',
  },
  {
    step: '03',
    title: 'We come to your home or hotel',
    description: 'Arrive prepared with everything required for a clean, calm appointment anywhere in our coverage areas.',
  },
  {
    step: '04',
    title: 'Relax and enjoy your treatment',
    description: 'Unwind completely in your own familiar environment while we take care of the rest.',
  },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'faq-home',
    question: 'Do you offer home massage services?',
    answer:
      'Yes. Dynamic Mobile Massage delivers professional massage and personal care treatments directly to private residences across all our active service areas.',
  },
  {
    id: 'faq-hotel',
    question: 'Do you attend to hotel appointments?',
    answer:
      'Yes. Whether you are visiting for business or relaxing on a trip, we regularly arrange discreet appointments at hotels within our covered locations.',
  },
  {
    id: 'faq-locations',
    question: 'Which locations do you cover?',
    answer:
      'We bring professional mobile massage and personal care services directly to your home or hotel in Lagos, Abuja, Port Harcourt, Warri, Ibadan, and Asaba. These are mobile service locations, not physical branches or places for walk in visits. Bookings are subject to confirmation of therapist availability in your selected city.',
  },
  {
    id: 'faq-booking',
    question: 'How can I book an appointment?',
    answer:
      'Open our booking page, choose your treatment, duration, city, date, and time, fill in your contact details, and submit your request. A ₦15,000 deposit is required before a therapist is dispatched, and your booking remains pending until payment is confirmed on WhatsApp.',
  },
  {
    id: 'faq-services',
    question: 'What services do you offer?',
    answer:
      'We offer seven core services: All Kinds of Massage, Pedicure, Manicure, Facials, Waxing, Body Scrub, and Body Polish.',
  },
  {
    id: 'faq-hours',
    question: 'What are your operating hours?',
    answer:
      'We are open 24 hours a day, Monday to Sunday (7 days a week). Advance booking helps secure your preferred time slot.',
  },
  {
    id: 'faq-multiple',
    question: 'Can I book more than one service?',
    answer:
      'Yes. You can combine multiple services in one appointment, for example a massage paired with a pedicure, facial, or body scrub. Select all desired services in our booking form.',
  },
];

export const TIME_SLOTS = [
  '12:00 AM',
  '1:00 AM',
  '2:00 AM',
  '3:00 AM',
  '4:00 AM',
  '5:00 AM',
  '6:00 AM',
  '7:00 AM',
  '8:00 AM',
  '9:00 AM',
  '10:00 AM',
  '11:00 AM',
  '12:00 PM',
  '1:00 PM',
  '2:00 PM',
  '3:00 PM',
  '4:00 PM',
  '5:00 PM',
  '6:00 PM',
  '7:00 PM',
  '8:00 PM',
  '9:00 PM',
  '10:00 PM',
  '11:00 PM',
];

export const BOOKING_CONFIG = {
  durations: ['45 Minutes', '60 Minutes', '90 Minutes', '120 Minutes', 'Custom Duration (2+ Hours)'],
  deposit: {
    amountNaira: 15000,
    formatted: '₦15,000',
    accountName: 'Odey Grace Favour',
    bank: 'PalmPay',
    accountNumber: '8128585952',
  },
  lateNightFee: {
    amountNaira: 10000,
    formatted: '₦10,000',
    /**
     * Configure applicable late-night 24-hour window once finalized by the business
     * (e.g. { startHour: 22, endHour: 5 }). Keep null until specific hours are defined.
     */
    hoursWindow: null as { startHour: number; endHour: number } | null,
  },
} as const;

export function parseHourFromTimeSlot(timeSlot: string): number {
  const match = timeSlot.match(/^(\d{1,2}):\d{2}\s*(AM|PM)$/i);
  if (!match) return 12;
  let hour = Number(match[1]) % 12;
  if (match[2].toUpperCase() === 'PM') hour += 12;
  return hour;
}

/**
 * Returns true/false when BOOKING_CONFIG.lateNightFee.hoursWindow is configured,
 * or null when specific late-night hours have not yet been defined by the business.
 */
export function isLateNightTime(timeSlot: string): boolean | null {
  const windowCfg = BOOKING_CONFIG.lateNightFee.hoursWindow;
  if (!windowCfg) return null;
  const hour = parseHourFromTimeSlot(timeSlot);
  const { startHour, endHour } = windowCfg;
  if (startHour > endHour) {
    return hour >= startHour || hour < endHour;
  }
  return hour >= startHour && hour < endHour;
}

export function formatNaira(amount: number): string {
  return `₦${amount.toLocaleString('en-NG')}`;
}

export function buildWhatsAppUrl(message: string): string {
  const digits = BUSINESS_CONFIG.contact.whatsappNumber.replace(/\D/g, '');
  const encoded = encodeURIComponent(message);
  if (!digits) {
    return `https://wa.me/?text=${encoded}`;
  }
  return `https://wa.me/${digits}?text=${encoded}`;
}

export function isWhatsAppConfigured(): boolean {
  return BUSINESS_CONFIG.contact.whatsappNumber.replace(/\D/g, '').length >= 10;
}
