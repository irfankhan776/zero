import { Service, Review, Offer } from './types';

export const CONTACT_PHONE = "+43 555 000 000";
export const CONTACT_EMAIL = "hello@zerobarbershop.at";
export const ADDRESS = "Schlossergasse 8, 6800 Feldkirch, Austria";

export const SERVICES: Service[] = [
  { name: 'Classic Cut', emoji: '✂️', description: 'Precision scissor & clipper work tailored to your face and lifestyle.', duration: '30–45 min', price: 32 },
  { name: 'Signature Fade', emoji: '✨', description: 'Crisp skin fades with sculpted tapering and blended finish.', duration: '30–60 min', price: 38 },
  { name: 'Beard Sculpt & Trim', emoji: '🧔', description: 'Perfect lines, tailored fade, with premium beard oils and balm.', duration: '20–30 min', price: 20 },
  { name: 'Hot Towel Shave', emoji: '🧖‍♂️', description: 'Traditional straight-razor shave with hot towels and calming balms.', duration: '30 min', price: 40 },
  { name: 'Grooming Treatment', emoji: '💆‍♂️', description: 'Luxury wash, scalp massage, and styling using premium products.', duration: '45 min', price: 45 },
  { name: 'Haircut + Beard Combo', emoji: '💈', description: 'Complete grooming package for a polished, modern look.', duration: '60–75 min', price: 65 },
  { name: 'Head Massage', emoji: '💆', description: 'Deep-relax scalp therapy focused on tension relief.', duration: '20–30 min', price: 25 },
  { name: 'Kid\'s Cut', emoji: '🧒', description: 'Quick, friendly cuts for children in a calm environment.', duration: '20–30 min', price: 20 },
  { name: 'Colour & Highlights (basic)', emoji: '🎨', description: 'Subtle toning and coverage for contemporary styling.', duration: '60–120 min', price: 60 },
];

export const REVIEWS: Review[] = [
  { name: 'Lukas M.', rating: 5, text: "Best fade I've ever had. The detail work is insane and the vibe is premium.", status: 'Verified Customer', date: 'Apr 2025' },
  { name: 'Elias F.', rating: 5, text: "Barbers know exactly what works. Great beard trim and product recs.", status: 'Verified Customer', date: 'Jun 2025' },
  { name: 'Mario S.', rating: 4, text: "Fantastic service, had to wait 10 mins but totally worth it.", status: 'Verified Customer', date: 'Mar 2025' },
  { name: 'Daniel R.', rating: 5, text: "Hot towel shave here is heavenly. Will book again.", status: 'Verified Customer', date: 'May 2025' },
  { name: 'Jonas K.', rating: 4, text: "High quality and friendly. Would improve music selection but otherwise five stars.", status: 'Verified Customer', date: 'Feb 2025' },
  { name: 'Ahmed T.', rating: 5, text: "Clean, fast, and fashionable — perfect for my corporate look.", status: 'Verified Customer', date: 'Jul 2025' },
];

export const OFFERS: Offer[] = [
  {
    title: 'NEW CUSTOMER LAUNCH',
    description: 'A special welcome. Get 20% off your entire first visit.',
    code: 'NEW20',
    usesLeft: 25,
    expiryDate: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString(),
  },
  {
    title: 'WEEKDAY POWER HOUR',
    description: 'Book Monday–Thursday between 10:00–12:00 and get a complimentary head massage. Auto-applied.',
    code: 'N/A',
    usesLeft: 10, // per week
    expiryDate: new Date(Date.now() + 90 * 24 * 60 * 60 * 1000).toISOString(),
  },
  {
    title: 'LIMITED HOLIDAY PACK',
    description: 'Commit to excellence. Buy 3 services, get 1 free (save up to €45).',
    code: 'PACK4',
    usesLeft: 15,
    expiryDate: new Date(Date.now() + 14 * 24 * 60 * 60 * 1000).toISOString(),
  },
];


export const OPENING_HOURS = [
    { day: 'Monday', hours: 'Closed' },
    { day: 'Tuesday', hours: '09:00 - 19:00' },
    { day: 'Wednesday', hours: '09:00 - 19:00' },
    { day: 'Thursday', hours: '09:00 - 19:00' },
    { day: 'Friday', hours: '09:00 - 19:00' },
    { day: 'Saturday', hours: '09:00 - 15:00' },
    { day: 'Sunday', hours: 'Closed' },
];

export const SOCIAL_LINKS = [
    { name: 'Instagram', url: 'https://instagram.com/zerobarbershop_at' },
    { name: 'Facebook', url: 'https://facebook.com/ZeroBarbershopAT' },
];