export type ServiceCategory = 'All' | 'Hair' | 'Makeup' | 'Skin & Nails';

export interface SalonService {
  id: string;
  number: string;
  name: string;
  category: Exclude<ServiceCategory, 'All'>;
  description: string;
  highlights: string[];
}

export type GalleryCategory = 'All' | 'Salon & Spa' | 'Makeup' | 'Hair & Nails';

export interface GalleryItem {
  id: string;
  title: string;
  category: Exclude<GalleryCategory, 'All'>;
  caption: string;
  imageSrc: string;
  imageAlt: string;
}

export interface OpeningHour {
  day: string;
  hours: string;
  dayIndex: number; // 0 = Sunday ... 6 = Saturday
  isExtended?: boolean;
}

export const WHATSAPP_BASE_URL = 'https://wa.me/923105999916';

export const DEFAULT_WHATSAPP_MESSAGE =
  'Assalam-o-Alaikum Mano Qureshi Salon, I would like to book an appointment.';

export function buildWhatsAppUrl(message: string = DEFAULT_WHATSAPP_MESSAGE): string {
  return `${WHATSAPP_BASE_URL}?text=${encodeURIComponent(message)}`;
}

export const SALON_INFO = {
  name: 'Mano Qureshi Salon',
  tagline: 'Refined Hair, Bridal Makeup & Skincare for Women in Attock',
  address:
    '1st Floor, Al Madina Electronic Plaza, Chowk, Kamra Road, Opposite Quaid-e-Azam Road, Darul Islam Colony, Attock 43600, Pakistan.',
  shortAddress: '1st Floor, Al Madina Electronic Plaza, Kamra Road, Attock',
  phone: '03105999916',
  phoneHref: 'tel:03105999916',
  whatsappUrl: buildWhatsAppUrl(),
  instagramUrl: 'https://www.instagram.com/manoqureshisalon',
  instagramHandle: '@manoqureshisalon',
  mapsUrl: 'https://maps.app.goo.gl/eQmWA6jBQzrdniFA9',
  googleRating: '4.6/5',
} as const;

export const OPENING_HOURS: OpeningHour[] = [
  { day: 'Sunday', hours: '9:30 AM – 7:30 PM', dayIndex: 0, isExtended: true },
  { day: 'Monday', hours: '9:30 AM – 7:00 PM', dayIndex: 1 },
  { day: 'Tuesday', hours: '9:30 AM – 7:00 PM', dayIndex: 2 },
  { day: 'Wednesday', hours: '9:30 AM – 7:00 PM', dayIndex: 3 },
  { day: 'Thursday', hours: '9:30 AM – 7:00 PM', dayIndex: 4 },
  { day: 'Friday', hours: '9:30 AM – 7:00 PM', dayIndex: 5 },
  { day: 'Saturday', hours: '9:30 AM – 7:00 PM', dayIndex: 6 },
];

export const SALON_SERVICES: SalonService[] = [
  {
    id: 'bridal-makeup',
    number: '01',
    name: 'Bridal Makeup',
    category: 'Makeup',
    description:
      'Bespoke bridal looks tailored to your attire, skin tone, and celebration—crafted for lasting radiance from the first photograph to the final farewell.',
    highlights: ['Consultation & Shade Matching', 'Long-Wear Base & Eye Artistry', 'Hair & Dupatta Setting'],
  },
  {
    id: 'party-makeup',
    number: '02',
    name: 'Party Makeup',
    category: 'Makeup',
    description:
      'Polished soft-glam or evening finishes designed for engagements, family weddings, dinners, and festive occasions.',
    highlights: ['Soft Glam & Evening Looks', 'Skin-Prepped Finish', 'Coordinated Hairstyling'],
  },
  {
    id: 'haircut-hairstyling',
    number: '03',
    name: 'Haircut and Hairstyling',
    category: 'Hair',
    description:
      'Precision cuts, flattering layers, sleek blow-dries, and structured event updos tailored to your hair texture and face shape.',
    highlights: ['Precision Trim & Layering', 'Signature Blow-Dry', 'Event & Bridal Updos'],
  },
  {
    id: 'hair-coloring',
    number: '04',
    name: 'Hair Coloring',
    category: 'Hair',
    description:
      'Dimensional color services ranging from rich full-coverage shades and root touch-ups to soft, blended highlights.',
    highlights: ['Full Color & Root Coverage', 'Dimensional Highlights', 'Tone & Gloss Refresh'],
  },
  {
    id: 'hair-treatments',
    number: '05',
    name: 'Hair Treatments',
    category: 'Hair',
    description:
      'Targeted smoothing, strengthening, and restorative hair care rituals formulated to tame frizz and restore manageability.',
    highlights: ['Smoothing & Frizz Control', 'Deep Repair Care', 'Shine & Strength Support'],
  },
  {
    id: 'hair-spa',
    number: '06',
    name: 'Hair Spa',
    category: 'Hair',
    description:
      'Relaxing scalp and strand conditioning sessions that deeply hydrate dry hair, soothe tension, and leave hair noticeably softer.',
    highlights: ['Nourishing Scalp Massage', 'Steam Hydration Mask', 'Detangling & Soft Finish'],
  },
  {
    id: 'facial-skincare',
    number: '07',
    name: 'Facial and Skincare',
    category: 'Skin & Nails',
    description:
      'Gentle, thorough facial treatments focused on deep cleansing, exfoliation, hydration, and balanced skin clarity.',
    highlights: ['Deep Pore Cleansing', 'Hydrating & Brightening Care', 'Soothing Facial Massage'],
  },
  {
    id: 'manicure-pedicure',
    number: '08',
    name: 'Manicure and Pedicure',
    category: 'Skin & Nails',
    description:
      'Restorative hand and foot grooming featuring cuticle care, exfoliation, soothing massage, and clean polish application.',
    highlights: ['Nail Shaping & Cuticle Care', 'Exfoliation & Hand/Foot Massage', 'Classic Polish Finish'],
  },
  {
    id: 'waxing-threading',
    number: '09',
    name: 'Waxing and Threading',
    category: 'Skin & Nails',
    description:
      'Careful facial threading and hygienic waxing services performed with attention to skin comfort and clean, refined results.',
    highlights: ['Precision Brow Shaping', 'Gentle Facial Threading', 'Hygienic Body Waxing'],
  },
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'gallery-salon-suite',
    title: 'Warm Luxury Salon Ambience',
    category: 'Salon & Spa',
    caption: 'Sunlit styling stations with arched champagne mirrors and blush seating inspiration.',
    imageSrc: '/src/assets/images/hero_salon_luxury_1796542928251.jpg',
    imageAlt: 'Sunlit women beauty salon interior with arched gold mirrors and blush chairs',
  },
  {
    id: 'gallery-bridal-look',
    title: 'Luminous Bridal Artistry',
    category: 'Makeup',
    caption: 'Soft champagne eyes, sculpted brows, and radiant skin finish for bridal celebrations.',
    imageSrc: '/src/assets/images/service_bridal_makeup_1796542928982.jpg',
    imageAlt: 'South Asian bridal makeup look with soft gold eyeshadow and delicate pearl jewelry',
  },
  {
    id: 'gallery-hair-waves',
    title: 'Glossy Layered Blow-Dry',
    category: 'Hair & Nails',
    caption: 'Soft volume, rich natural tone, and silky movement styled for everyday or evening wear.',
    imageSrc: '/src/assets/images/service_hair_styling_1796542930216.jpg',
    imageAlt: 'Woman with glossy dark brown layered waves styled in a sunlit salon',
  },
  {
    id: 'gallery-facial-ritual',
    title: 'Botanical Facial Rituals',
    category: 'Salon & Spa',
    caption: 'Calming serums, rose quartz tools, and fresh linens prepared for restorative skincare.',
    imageSrc: '/src/assets/images/service_facial_skincare_1796542929346.jpg',
    imageAlt: 'Luxury skincare facial setup with serum bottle, rose quartz roller, and blush towel',
  },
  {
    id: 'gallery-manicure-polish',
    title: 'Sheer Blush Manicure',
    category: 'Hair & Nails',
    caption: 'Clean cuticle care and refined neutral blush polish for timeless, groomed hands.',
    imageSrc: '/src/assets/images/service_manicure_pedicure_1796542930176.jpg',
    imageAlt: 'Neatly manicured hands with sheer blush pink nail polish on cream silk',
  },
  {
    id: 'gallery-hair-spa',
    title: 'Nourishing Hair Spa',
    category: 'Salon & Spa',
    caption: 'Conditioning oils, ceramic mask bowls, and gentle care for deeply hydrated hair.',
    imageSrc: '/src/assets/images/service_hair_spa_1796542931104.jpg',
    imageAlt: 'Botanical hair spa treatment tray with ceramic bowl, hair oil, comb, and blush towels',
  },
];

export function getAttockDayIndex(): number {
  try {
    const formatter = new Intl.DateTimeFormat('en-US', {
      timeZone: 'Asia/Karachi',
      weekday: 'short',
    });
    const weekday = formatter.format(new Date());
    const map: Record<string, number> = {
      Sun: 0,
      Mon: 1,
      Tue: 2,
      Wed: 3,
      Thu: 4,
      Fri: 5,
      Sat: 6,
    };
    return map[weekday] ?? new Date().getDay();
  } catch {
    return new Date().getDay();
  }
}
