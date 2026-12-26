export type ServiceCategory = 'All' | 'Massage' | 'Hands & Feet' | 'Skin & Body';

export interface ServiceItem {
  id: string;
  index: string;
  name: string;
  category: Exclude<ServiceCategory, 'All'>;
  shortDescription: string;
  detailNote: string;
  image: string;
  alt: string;
  objectPosition?: string;
  featured?: boolean;
}

export interface GalleryItem {
  id: string;
  title: string;
  category: Exclude<ServiceCategory, 'All'>;
  caption: string;
  image: string;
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
  heroImage: '/assets/aistudio/Luxury_Spa_Massage_Experience_d2da5541.png',
  heroImageAlt:
    'Dynamic Mobile Massage official visual showing the gold lotus logo, tagline, and a professional therapist providing a relaxing massage to a client.',
  operatingHours: {
    days: 'Monday to Sunday',
    hours: 'Open 24 Hours',
    short: 'Open 24 Hours · 7 Days a Week',
  },
  serviceLocations: [
    {
      name: 'Lagos State',
      summary: 'Home and hotel appointments arranged across residential neighbourhoods and hospitality suites.',
    },
    {
      name: 'Abuja',
      summary: 'Mobile massage and personal care visits brought directly to private residences and hotel rooms.',
    },
    {
      name: 'Ogun State',
      summary: 'Convenient scheduled appointments delivered to clients at home or staying locally.',
    },
    {
      name: 'Ibadan',
      summary: 'Relaxing mobile sessions tailored to your preferred home or hotel schedule in Ibadan.',
    },
  ],
  contact: {
    // Replace with your live WhatsApp digits (international format, no "+" or spaces, e.g. "2348012345678")
    whatsappNumber: '',
    whatsappDisplay: '[Insert WhatsApp Number]',
    phoneDisplay: '[Insert Phone Number]',
    phoneHref: '',
    emailDisplay: '[Insert Business Email]',
    emailHref: '',
    socialLinks: [
      { label: 'Instagram', handle: '[Insert Instagram Handle]', url: '' },
      { label: 'Facebook', handle: '[Insert Facebook Page]', url: '' },
      { label: 'TikTok', handle: '[Insert TikTok Handle]', url: '' },
    ],
  },
} as const;

export const SERVICES: ServiceItem[] = [
  {
    id: 'all-kinds-of-massage',
    index: '01',
    name: 'All Kinds of Massage',
    category: 'Massage',
    shortDescription:
      'Professional massage experiences designed to help clients relax, unwind, and feel refreshed in the privacy of their own space.',
    detailNote: 'Home & hotel sessions tailored to your comfort.',
    image: '/assets/aistudio/More_than_just_a_salon__it_s_an_experience____7f469318.jpg',
    alt: 'Specialist applying a soothing treatment cream with a soft brush next to brass bowls on crisp white linen',
    featured: true,
  },
  {
    id: 'pedicure',
    index: '02',
    name: 'Pedicure',
    category: 'Hands & Feet',
    shortDescription:
      'Foot care treatments designed to leave feet feeling clean, refreshed, and well cared for.',
    detailNote: 'Warm soak, careful grooming, and soothing care.',
    image: '/assets/aistudio/download__1__64aa8e19.jpg',
    alt: 'Client feet soaking in a warm copper bowl with rose petals during a professional pedicure',
    objectPosition: 'object-[center_58%]',
  },
  {
    id: 'manicure',
    index: '03',
    name: 'Manicure',
    category: 'Hands & Feet',
    shortDescription:
      'Professional hand and nail care for a neat, polished appearance without leaving your residence or hotel.',
    detailNote: 'Precision shaping, cuticle care, and nourished finish.',
    image: '/src/assets/images/service_manicure_1798221099333.jpg',
    alt: 'Luxury manicure hand and nail care session on crisp white linen with gold instruments',
  },
  {
    id: 'facials',
    index: '04',
    name: 'Facials',
    category: 'Skin & Body',
    shortDescription:
      'Facial care treatments designed to refresh and care for the skin using gentle, hygienic techniques.',
    detailNote: 'Calm skincare care suited for your natural glow.',
    image: '/assets/aistudio/Must_See__liquorice_root_for_pigmentation_video_tutorial_For_You___q1f4__76fed30b.jpg',
    alt: 'Client relaxing with closed eyes during a gentle cleansing facial skincare treatment',
    objectPosition: 'object-[center_46%]',
  },
  {
    id: 'waxing',
    index: '05',
    name: 'Waxing',
    category: 'Skin & Body',
    shortDescription:
      'Discreet personal grooming and waxing services prepared cleanly for comfort and smoothness.',
    detailNote: 'Hygienic single-use applicators and gentle preparation.',
    image: '/assets/aistudio/Rucci_Professional_4-in-1_At-Home_Waxing_Kit_with_Electric_Warmer_and_12_oz__Natural_Cold_Hot_Wax_624439f0.jpg',
    alt: 'Specialist applying warm golden wax with a wooden spatula and strip next to a professional wax warmer',
    objectPosition: 'object-[center_45%]',
  },
  {
    id: 'body-scrub',
    index: '06',
    name: 'Body Scrub',
    category: 'Skin & Body',
    shortDescription:
      'Body exfoliation treatments designed to help remove dead skin cells and leave skin feeling smoother.',
    detailNote: 'Botanical sugar exfoliation and warm towel finish.',
    image: '/assets/aistudio/Struggling_to_Keep_Your_Skin_Hydrated_All_Day__962e1b4c.jpg',
    alt: 'Smooth, luminous skin in a white robe resting beside a golden body care bottle on white marble',
    objectPosition: 'object-[center_52%]',
  },
  {
    id: 'body-polish',
    index: '07',
    name: 'Body Polish',
    category: 'Skin & Body',
    shortDescription:
      'A body care treatment designed to leave skin feeling refreshed, silky, and smooth.',
    detailNote: 'Refined finishing care for radiant, soft skin.',
    image: '/src/assets/images/service_body_polish_1798221099425.jpg',
    alt: 'Radiant smooth skin illuminated in warm sunlight after a nourishing golden body polish session',
  },
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'gallery-massage',
    title: 'Private Massage Session',
    category: 'Massage',
    caption: 'Attentive mobile massage care delivered directly to your preferred room.',
    image: BUSINESS_CONFIG.heroImage,
    alt: 'Dynamic Mobile Massage session with therapist caring for a resting male client',
  },
  {
    id: 'gallery-pedicure',
    title: 'Restorative Foot Care',
    category: 'Hands & Feet',
    caption: 'Warm basin preparation, fresh linen, and dedicated mobile pedicure care.',
    image: '/assets/aistudio/download__1__64aa8e19.jpg',
    alt: 'Client feet soaking in a warm copper bowl with rose petals during a pedicure session',
    objectPosition: 'object-[center_58%]',
  },
  {
    id: 'gallery-manicure',
    title: 'Polished Hand & Nail Care',
    category: 'Hands & Feet',
    caption: 'Careful hand and nail polishing with clean manicure tools on soft white linen.',
    image: '/assets/aistudio/117_Nail_Art_Ideas_To_Turn_Your_Nails_Into_Tiny_Little_Artworks__1__ef282ff4.jpg',
    alt: 'Overhead view of a specialist applying soft nude nail polish with clean manicure tools on white linen',
    objectPosition: 'object-[center_48%]',
  },
  {
    id: 'gallery-facials',
    title: 'Refreshing Facial Care',
    category: 'Skin & Body',
    caption: 'Gentle skin-focused facial sessions designed around comfort and calm.',
    image: '/assets/aistudio/Must_See__liquorice_root_for_pigmentation_video_tutorial_For_You___q1f4__76fed30b.jpg',
    alt: 'Client relaxing with closed eyes during a gentle cleansing facial skincare session',
    objectPosition: 'object-[center_46%]',
  },
  {
    id: 'gallery-waxing',
    title: 'Hygienic Grooming Setup',
    category: 'Skin & Body',
    caption: 'Thoughtful preparation with clean spatulas, warm wax, and fresh towels.',
    image: '/assets/aistudio/Rucci_Professional_4-in-1_At-Home_Waxing_Kit_with_Electric_Warmer_and_12_oz__Natural_Cold_Hot_Wax_624439f0.jpg',
    alt: 'Specialist applying warm golden wax with a wooden spatula and strip next to a wax warmer',
    objectPosition: 'object-[center_45%]',
  },
  {
    id: 'gallery-body-scrub',
    title: 'Golden Body Scrub',
    category: 'Skin & Body',
    caption: 'Exfoliating body care crafted to refresh texture and leave skin softer.',
    image: '/assets/aistudio/download__2__9e383caf.jpg',
    alt: 'Relaxing client receiving a smooth exfoliating skincare application with warm lighting',
    objectPosition: 'object-center',
  },
  {
    id: 'gallery-body-polish',
    title: 'Silky Body Polish',
    category: 'Skin & Body',
    caption: 'Nourishing oil finish for smooth, luminous skin after full body care.',
    image: '/src/assets/images/service_body_polish_1798221099425.jpg',
    alt: 'Smooth shoulder and back glowing softly with nourishing oil in warm daylight',
  },
  {
    id: 'gallery-luxury-hand-care',
    title: 'Luxury Hand Care Treatment',
    category: 'Hands & Feet',
    caption:
      'A gentle, refreshing hand-care experience designed to leave your hands feeling soft, smooth and cared for.',
    image: '/assets/aistudio/Tranquil_Spa_Experiences_on_Quiet_Mornings_at_Sky_Villa_5e06dce4.jpg',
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
      'We currently provide mobile appointments across Lagos State, Abuja, Ogun State, and Ibadan. If you are nearby, please message us to confirm availability.',
  },
  {
    id: 'faq-booking',
    question: 'How can I book an appointment?',
    answer:
      'Fill in the appointment request form on this website with your preferred service, location, date, and time. Submitting creates a clear WhatsApp booking message ready to send directly to us.',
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
      'Yes. You can combine multiple services in one appointment—for example, a massage paired with a pedicure, facial, or body scrub. Select all desired services in our booking form.',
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
