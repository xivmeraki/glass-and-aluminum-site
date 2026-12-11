export interface ImageSlotConfig {
  slotName: string;
  src: string;
  aspectRatio: '16/9' | '4/3';
  alt: string;
  prompt: string;
}

export const IMAGES = {
  hero: {
    slotName: 'Hero',
    src: '/images/hero.webp',
    aspectRatio: '16/9',
    alt: 'Bright modern Filipino home exterior with large sliding aluminum-framed glass doors and windows, daylight, tropical plants',
    prompt:
      'Bright modern Filipino home exterior with large sliding aluminum-framed glass doors and windows, daylight, tropical plants',
  },
  windowsDoors: {
    slotName: 'Windows & Doors',
    src: '/images/windows-doors.webp',
    aspectRatio: '4/3',
    alt: 'Newly installed white aluminum sliding window in a Philippine living room, sunlight streaming in',
    prompt:
      'Newly installed white aluminum sliding window in a Philippine living room, sunlight streaming in',
  },
  showerEnclosure: {
    slotName: 'Shower Enclosure',
    src: '/images/shower-enclosure.webp',
    aspectRatio: '4/3',
    alt: 'Frameless clear glass shower enclosure in a modern white-tiled bathroom, chrome hardware',
    prompt:
      'Frameless clear glass shower enclosure in a modern white-tiled bathroom, chrome hardware',
  },
  glassRailing: {
    slotName: 'Glass Railing',
    src: '/images/glass-railing.webp',
    aspectRatio: '4/3',
    alt: 'Tempered glass railing on a second-floor balcony, stainless steel posts, blue sky',
    prompt:
      'Tempered glass railing on a second-floor balcony, stainless steel posts, blue sky',
  },
  storefront: {
    slotName: 'Storefront',
    src: '/images/storefront.webp',
    aspectRatio: '4/3',
    alt: 'Small commercial storefront with floor-to-ceiling glass panels and an aluminum door frame',
    prompt:
      'Small commercial storefront with floor-to-ceiling glass panels and an aluminum door frame',
  },
  customMirror: {
    slotName: 'Custom Mirror',
    src: '/images/custom-mirror.webp',
    aspectRatio: '4/3',
    alt: 'Large custom wall mirror with a thin silver frame in a bright bedroom',
    prompt: 'Large custom wall mirror with a thin silver frame in a bright bedroom',
  },
  aluminumCabinet: {
    slotName: 'Aluminum Cabinet',
    src: '/images/aluminum-cabinet.webp',
    aspectRatio: '4/3',
    alt: 'Aluminum and glass kitchen cabinet doors in a modern Filipino kitchen',
    prompt: 'Aluminum and glass kitchen cabinet doors in a modern Filipino kitchen',
  },
  beforeWindow: {
    slotName: 'Before',
    src: '/images/before-window.webp',
    aspectRatio: '4/3',
    alt: 'Old, cracked, rusty window frame with broken glass, weathered and dull',
    prompt: 'Old, cracked, rusty window frame with broken glass, weathered and dull',
  },
  afterWindow: {
    slotName: 'After',
    src: '/images/after-window.webp',
    aspectRatio: '4/3',
    alt: 'Same window position with a brand-new aluminum-framed glass window, clean and bright',
    prompt:
      'Same window position with a brand-new aluminum-framed glass window, clean and bright',
  },
  teamInstallation: {
    slotName: 'Team',
    src: '/images/team-installation.webp',
    aspectRatio: '16/9',
    alt: 'Two glaziers in work shirts installing a large glass panel at a residential site',
    prompt:
      'Two glaziers in work shirts installing a large glass panel at a residential site',
  },
} as const satisfies Record<string, ImageSlotConfig>;

export const SITE_CONFIG = {
  businessName: 'ML Glass and Aluminum',
  wordmark: 'ML Glass & Aluminum',
  tagline: 'Clear Work. Solid Finish.',
  locationShort: 'Tayabas City, Quezon',
  address: '123 Rizal Avenue, Brgy. Poblacion, Tayabas City, Quezon 4327',
  phone: '0917 123 4567',
  email: 'mlglassaluminum@gmail.com',
  facebookDisplay: 'facebook.com/mlglassandaluminum',
  facebookUrl: 'https://facebook.com/mlglassandaluminum',
  messengerUrl: 'https://m.me/mlglassandaluminum',
  hours: 'Mon-Sat 8:00 AM - 5:00 PM, Sunday closed',
  copyrightYear: 2026,
  IMAGES,
} as const;

export interface NavLinkItem {
  id: string;
  label: string;
  href: string;
}

export const NAV_LINKS: NavLinkItem[] = [
  { id: 'services', label: 'Services', href: '#services' },
  { id: 'why-us', label: 'Why Us', href: '#why-us' },
  { id: 'projects', label: 'Projects', href: '#projects' },
  { id: 'process', label: 'Process', href: '#process' },
  { id: 'reviews', label: 'Reviews', href: '#reviews' },
  { id: 'faq', label: 'FAQ', href: '#faq' },
  { id: 'contact', label: 'Contact', href: '#contact' },
];

export type ServiceIconKey =
  | 'window'
  | 'door'
  | 'shower'
  | 'railing'
  | 'storefront'
  | 'mirror'
  | 'cabinet'
  | 'repair';

export interface ServiceItem {
  id: string;
  title: string;
  description: string;
  icon: ServiceIconKey;
}

export const SERVICES: ServiceItem[] = [
  {
    id: 'windows',
    title: 'Windows & Sliding Windows',
    description:
      'Smooth-gliding aluminum frames with clear, tinted, or frosted glass built for ventilation and weather sealing.',
    icon: 'window',
  },
  {
    id: 'doors',
    title: 'Doors (Swing, Sliding, Aluminum Frame)',
    description:
      'Heavy-duty swing, patio sliding, and screen doors fitted with durable hinges, locks, and powder-coated profiles.',
    icon: 'door',
  },
  {
    id: 'shower',
    title: 'Shower Enclosures & Glass Partitions',
    description:
      'Frameless and semi-frameless tempered glass shower enclosures with rust-resistant stainless hardware.',
    icon: 'shower',
  },
  {
    id: 'railings',
    title: 'Glass Railings & Balustrades',
    description:
      'Tempered safety glass railings with stainless steel spigots or posts for balconies, stairs, and terraces.',
    icon: 'railing',
  },
  {
    id: 'storefronts',
    title: 'Storefronts & Commercial Glass',
    description:
      'Floor-to-ceiling display glazing, office partitions, and commercial entrance doors tailored for local shops.',
    icon: 'storefront',
  },
  {
    id: 'mirrors',
    title: 'Mirrors (Custom & Wall)',
    description:
      'Precision-cut vanity, full-length, and framed decorative wall mirrors with clean beveled or polished edges.',
    icon: 'mirror',
  },
  {
    id: 'cabinets',
    title: 'Aluminum Cabinets & Partitions',
    description:
      'Moisture-resistant, termite-proof aluminum kitchen cabinets, pantry doors, and modular interior dividers.',
    icon: 'cabinet',
  },
  {
    id: 'repairs',
    title: 'Repairs & Glass Replacement',
    description:
      'Fast replacement of cracked panes, worn rollers, misaligned tracks, hinges, and weathered rubber seals.',
    icon: 'repair',
  },
];

export const WHY_US_POINTS = [
  {
    title: 'Free estimates.',
    detail: 'Clear written quotations with zero obligation before any work begins.',
  },
  {
    title: 'Custom measurements.',
    detail: 'Every frame and glass panel is measured on-site for an exact architectural fit.',
  },
  {
    title: 'Quality materials.',
    detail: 'Thick aluminum sections, tempered safety glass, and corrosion-resistant hardware.',
  },
  {
    title: 'Neat and on-time installation.',
    detail: 'Respectful site cleanup, sealed edges, and dependable scheduling across Quezon.',
  },
  {
    title: 'Honest and fair pricing.',
    detail: 'Straightforward material breakdowns with no surprise charges on completion.',
  },
] as const;

export const STATS_ITEMS = [
  {
    value: '10+',
    label: 'Years Experience',
    detail: 'Glass and aluminum fabrication and installation.',
  },
  {
    value: '500+',
    label: 'Projects Completed',
    detail: 'For homes, shops, offices, and commercial spaces.',
  },
  {
    value: '100%',
    label: 'Free Estimates',
    detail: 'Site measurements in Tayabas and nearby Quezon towns.',
  },
  {
    value: 'Local',
    label: 'Tayabas Team',
    detail: 'Serving residential and commercial customers across Quezon.',
  },
] as const;

export interface GalleryItem {
  id: string;
  image: ImageSlotConfig;
  caption: string;
  category: string;
}

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'gallery-windows',
    image: IMAGES.windowsDoors,
    caption: 'Windows & Sliding Windows, Tayabas City',
    category: 'Residential Windows',
  },
  {
    id: 'gallery-shower',
    image: IMAGES.showerEnclosure,
    caption: 'Frameless Shower Enclosure, Tayabas City',
    category: 'Bathroom Glass',
  },
  {
    id: 'gallery-railing',
    image: IMAGES.glassRailing,
    caption: 'Glass Railing Installation, Quezon',
    category: 'Balcony & Stairs',
  },
  {
    id: 'gallery-storefront',
    image: IMAGES.storefront,
    caption: 'Commercial Storefront, Tayabas City',
    category: 'Commercial Glazing',
  },
  {
    id: 'gallery-mirror',
    image: IMAGES.customMirror,
    caption: 'Custom Wall Mirror, Quezon',
    category: 'Custom Mirrors',
  },
  {
    id: 'gallery-cabinet',
    image: IMAGES.aluminumCabinet,
    caption: 'Aluminum Kitchen Cabinet, Tayabas City',
    category: 'Kitchen & Cabinetry',
  },
];

export interface ProcessStep {
  stepNumber: string;
  title: string;
  description: string;
  icon: 'inquiry' | 'measure' | 'quote' | 'fabricate' | 'install';
}

export const PROCESS_STEPS: ProcessStep[] = [
  {
    stepNumber: '01',
    title: 'Inquiry',
    description: 'Send your project idea via our quote form, call, or Messenger.',
    icon: 'inquiry',
  },
  {
    stepNumber: '02',
    title: 'Free Site Visit & Measurement',
    description: 'Our team visits your site in Tayabas or nearby towns to take exact measurements.',
    icon: 'measure',
  },
  {
    stepNumber: '03',
    title: 'Quote & Design Approval',
    description: 'Review glass thickness, frame finish, hardware options, and transparent pricing.',
    icon: 'quote',
  },
  {
    stepNumber: '04',
    title: 'Fabrication',
    description: 'Your custom frames and glass panels are cut and assembled at our shop.',
    icon: 'fabricate',
  },
  {
    stepNumber: '05',
    title: 'Installation & Final Check',
    description: 'Clean installation, smooth track alignment, weather sealing, and walkthrough.',
    icon: 'install',
  },
];

export interface TestimonialItem {
  id: string;
  name: string;
  location: string;
  projectType: string;
  quote: string;
}

export const TESTIMONIALS: TestimonialItem[] = [
  {
    id: 'review-1',
    name: 'Ramon Villanueva',
    location: 'Tayabas City, Quezon',
    projectType: 'Aluminum Kitchen Cabinets',
    quote:
      'We had our old kitchen cabinets replaced with aluminum and glass cabinets. The measurements were accurate, and the finished cabinets look clean and are easy to maintain. Very satisfied with the result.',
  },
  {
    id: 'review-2',
    name: 'Patricia Mendoza',
    location: 'Lucban, Quezon',
    projectType: 'Tempered Glass Balcony Railing',
    quote:
      'We requested a glass railing for our balcony and appreciated how they explained the measurements and installation. The finished work looks neat and gives the area a more open feel.',
  },
  {
    id: 'review-3',
    name: 'Daniel Bautista',
    location: 'Tayabas City, Quezon',
    projectType: 'Glass Replacement & Window Repair',
    quote:
      'One of our window panels needed replacing, and they handled it properly. They were easy to coordinate with, and the replacement fit well. Good service and no unnecessary complications.',
  },
  {
    id: 'review-4',
    name: 'Angela Castillo',
    location: 'Candelaria, Quezon',
    projectType: 'Custom Wall Mirror',
    quote:
      'We wanted a custom mirror for our bedroom, and they were able to accommodate the size we needed. The frame and finish turned out nicely. The whole process was straightforward.',
  },
  {
    id: 'review-5',
    name: 'Marisol Reyes',
    location: 'Brgy. Wakas, Tayabas City',
    projectType: 'Sliding Windows & Screen Doors',
    quote:
      'They came on time for the measurement, explained the frame thickness clearly, and finished installing all six living room windows neatly in one day.',
  },
  {
    id: 'review-6',
    name: 'Jerome Alcantara',
    location: 'Lucena City, Quezon',
    projectType: 'Commercial Storefront Glass',
    quote:
      'Clean silicone work and solid aluminum doors for our ground-floor shop. Pricing matched the quotation with no sudden add-ons.',
  },
  {
    id: 'review-7',
    name: 'Elena De Guzman',
    location: 'Sariaya, Quezon',
    projectType: 'Frameless Shower Enclosure & Mirror',
    quote:
      'Very careful with our bathroom tiles during installation. The glass enclosure slides smoothly and does not leak at the edges.',
  },
];

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'faq-estimate',
    question: 'Is the estimate really free?',
    answer:
      'Yes. Site visits, measurements within Tayabas City and nearby Quezon towns, and written quotations are 100% free with no obligation to proceed.',
  },
  {
    id: 'faq-timeline',
    question: 'How long does a typical installation take?',
    answer:
      'Standard window or mirror replacements usually take 3 to 5 working days from measurement to installation. Tempered glass projects such as frameless shower enclosures, railings, or full storefronts typically take 7 to 14 working days.',
  },
  {
    id: 'faq-residential-commercial',
    question: 'Do you work on both homes and commercial buildings?',
    answer:
      'Yes. We fabricate and install for residential houses, renovations, apartments, offices, clinics, cafes, and retail storefronts.',
  },
  {
    id: 'faq-areas',
    question: 'What areas do you serve?',
    answer:
      'Our shop is in Brgy. Poblacion, Tayabas City, and we regularly serve Lucena City, Pagbilao, Sariaya, Lucban, and nearby municipalities across Quezon Province.',
  },
  {
    id: 'faq-custom',
    question: 'Can you do custom sizes and designs?',
    answer:
      'Yes. All our windows, doors, aluminum cabinets, mirrors, and glass partitions are custom-fabricated to match your opening dimensions and preferred frame color such as white, brown, black, or analok.',
  },
  {
    id: 'faq-repairs',
    question: 'Do you offer repairs and glass replacement?',
    answer:
      'Yes. We replace cracked or broken glass panes, damaged sliding window rollers, misaligned door closers, worn weatherstrips, and broken locks.',
  },
];
