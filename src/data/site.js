import heroUrbanAvenue from '../assets/images/hero_sl_urban_avenue_1796973251858.jpg';
import heroCityTransit from '../assets/images/hero_sl_city_transit_1796973252542.jpg';
import tukTukRealImg from '../assets/images/wolet_tuktuk_real_1796974156808.jpg';
import motorbikeRealImg from '../assets/images/wolet_motorbike_real_1796974159116.jpg';
import carRealImg from '../assets/images/wolet_car_real_1796974157399.jpg';

export const SITE_CONFIG = {
  brand: 'WOLET',
  tagline: 'Your Smart Transit Partner',
  country: 'Sri Lanka',
  logoSrc: '/assets/aistudio/W_LET_Smart_Transit_Logo_0a3428b6.png',
  summary:
    'WOLET is a Sri Lankan mobility and transportation brand that connects passengers with convenient transportation options through independent driver-partners.',
  enquiryContact: {
    label: 'Enquiries',
    local: '077 692 6922',
    international: '+94 77 692 6922',
    telHref: 'tel:+94776926922',
    whatsappNumber: '94776926922',
    whatsappHref: 'https://wa.me/94776926922',
  },
  copyright: '© 2026 WOLET. All rights reserved.',
  contentPendingPlaceholder: 'Content to be provided by WOLET.',
};

export function buildWhatsAppLink(message = '') {
  if (!message) return SITE_CONFIG.enquiryContact.whatsappHref;
  return `${SITE_CONFIG.enquiryContact.whatsappHref}?text=${encodeURIComponent(message)}`;
}

export const OPERATING_LOCATIONS = [
  {
    id: 'colombo',
    name: 'Colombo',
    cityCode: 'Colombo, LK',
    statement: 'WOLET currently operates in Colombo.',
    description: 'Connecting passengers and independent driver-partners across Colombo.',
    landmarks: [
      { name: 'Colombo Fort', x: 145, y: 112 },
      { name: 'Kollupitiya', x: 162, y: 175 },
      { name: 'Bambalapitiya', x: 175, y: 230 },
      { name: 'Rajagiriya', x: 295, y: 168 },
      { name: 'Nugegoda', x: 292, y: 252 },
      { name: 'Dehiwala', x: 196, y: 300 },
    ],
  },
  {
    id: 'gampaha',
    name: 'Gampaha',
    cityCode: 'Gampaha, LK',
    statement: 'WOLET currently operates in Gampaha.',
    description: 'Connecting passengers and independent driver-partners across Gampaha.',
    landmarks: [
      { name: 'Gampaha Town', x: 255, y: 135 },
      { name: 'Kadawatha', x: 230, y: 245 },
      { name: 'Ja-Ela', x: 142, y: 175 },
      { name: 'Kiribathgoda', x: 215, y: 295 },
      { name: 'Minuwangoda', x: 205, y: 86 },
      { name: 'Ragama', x: 176, y: 222 },
    ],
  },
  {
    id: 'kalutara',
    name: 'Kalutara',
    cityCode: 'Kalutara, LK',
    statement: 'WOLET currently operates in Kalutara.',
    description: 'Connecting passengers and independent driver-partners across Kalutara.',
    landmarks: [
      { name: 'Kalutara Town', x: 158, y: 205 },
      { name: 'Panadura', x: 148, y: 84 },
      { name: 'Wadduwa', x: 150, y: 145 },
      { name: 'Horana', x: 295, y: 155 },
      { name: 'Beruwala', x: 176, y: 282 },
      { name: 'Bandaragama', x: 245, y: 105 },
    ],
  },
];

export const locations = OPERATING_LOCATIONS;

export const VEHICLE_CATEGORIES = [
  {
    id: 'tuk-tuk',
    name: 'Tuk Tuk',
    description: 'A convenient three-wheeler option for everyday journeys.',
    image: tukTukRealImg,
    alt: 'Royal blue and yellow three-wheeler Tuk Tuk on a Colombo street in Sri Lanka',
    href: '/services#tuk-tuk',
  },
  {
    id: 'motorbike',
    name: 'Motorbike',
    description: 'A motorcycle option for suitable passenger journeys.',
    image: motorbikeRealImg,
    alt: 'Royal blue commuter Motorbike parked on an urban avenue in Sri Lanka',
    href: '/services#motorbike',
  },
  {
    id: 'car',
    name: 'Car',
    description: 'For passengers who prefer travelling by car.',
    image: carRealImg,
    alt: 'Royal blue passenger Car driving along the Colombo coastal road in Sri Lanka',
    href: '/services#car',
  },
];

export const NAVIGATION = {
  topBarLocationText: 'Serving Colombo · Gampaha · Kalutara',
  aboutLinks: [
    { label: 'Who We Are', to: '/about#who-we-are' },
    { label: 'Our Brand Values', to: '/about#brand-values' },
  ],
  locationLinks: OPERATING_LOCATIONS.map((loc) => ({
    label: loc.name,
    to: `/locations#${loc.id}`,
  })),
  headerCta: {
    label: 'Become a Driver-Partner',
    to: '/driver-partners',
  },
  footerQuickLinks: [
    { label: 'Home', to: '/' },
    { label: 'About', to: '/about' },
    { label: 'Services', to: '/services' },
    { label: 'Passengers', to: '/passengers' },
    { label: 'Driver-Partners', to: '/driver-partners' },
    { label: 'Contact', to: '/contact' },
  ],
  policyLinks: [
    { label: 'Privacy Policy', to: '/policies/privacy' },
    { label: 'Terms of Use', to: '/policies/terms' },
    { label: 'Service Information', to: '/policies/service-information' },
  ],
};

export const HERO_SLIDES = [
  {
    id: 'brand-intro',
    headline: 'WOLET — Your Smart Transit Partner',
    subline:
      'Connecting passengers with transportation options through independent driver-partners.',
    image: heroUrbanAvenue,
    alt: 'Tree-lined coastal urban avenue in Sri Lanka',
    visualType: 'photo',
  },
  {
    id: 'vehicle-choices',
    headline: 'Three ways to travel',
    subline: 'Choose a Tuk Tuk, Motorbike or Car.',
    image: heroCityTransit,
    alt: 'Daylight urban street intersection in Sri Lanka',
    visualType: 'photo',
  },
  {
    id: 'operating-areas',
    headline: 'Now in Colombo, Gampaha and Kalutara',
    subline: 'Our current operating areas.',
    image: null,
    alt: 'Western coast map highlighting Colombo, Gampaha, and Kalutara',
    visualType: 'coast-svg',
  },
];

export const HOME_SECTIONS = {
  vehiclesHeading: 'Choose How You Travel',
  vehiclesSubheading:
    'Three straightforward vehicle categories connecting passengers with independent driver-partners.',
  brandValues: [
    {
      id: 'simple',
      title: 'Simple',
      description: 'Clear transportation choices designed for everyday travel.',
    },
    {
      id: 'accessible',
      title: 'Accessible',
      description: 'Practical options across Tuk Tuk, Motorbike, and Car categories.',
    },
    {
      id: 'convenient',
      title: 'Convenient',
      description: 'Connecting passengers and independent driver-partners smoothly.',
    },
    {
      id: 'connected',
      title: 'Connected',
      description: 'Focused on urban mobility across Colombo, Gampaha, and Kalutara.',
    },
  ],
  whoWeAre: {
    heading: 'Welcome to WOLET',
    paragraphs: [
      'WOLET is a Sri Lankan mobility and transportation brand built to connect passengers with convenient transportation options through independent driver-partners.',
      'Currently serving Colombo, Gampaha, and Kalutara, WOLET focuses on clear vehicle categories across Tuk Tuk, Motorbike, and Car travel.',
    ],
    ctaLabel: 'About WOLET',
    ctaTo: '/about',
  },
  howItWorks: {
    heading: 'How WOLET Works',
    subheading: 'A straightforward connection between passengers and independent driver-partners.',
    steps: [
      {
        number: '01',
        title: 'Choose your vehicle type',
        description: 'Select between Tuk Tuk, Motorbike, or Car based on your journey.',
      },
      {
        number: '02',
        title: 'Get connected with an independent driver-partner',
        description: 'WOLET connects passengers with independent transportation providers.',
      },
      {
        number: '03',
        title: 'Travel within our operating areas',
        description: 'Available across our confirmed areas in Colombo, Gampaha, and Kalutara.',
      },
    ],
  },
  locationsBanner: {
    heading: 'Currently operating in Colombo, Gampaha and Kalutara.',
    buttonLabel: 'View Locations',
    buttonTo: '/locations',
  },
  splitAudience: {
    passengers: {
      heading: 'For Passengers',
      description:
        'WOLET connects passengers with convenient Tuk Tuk, Motorbike, and Car transportation options through independent driver-partners across Colombo, Gampaha, and Kalutara.',
      buttonLabel: 'Passenger Information',
      to: '/passengers',
    },
    driverPartners: {
      heading: 'For Driver-Partners',
      description: 'Interested in joining WOLET as an independent driver-partner?',
      buttonLabel: 'Learn More',
      to: '/driver-partners',
    },
  },
  whyWolet: {
    heading: 'Why WOLET',
    cards: [
      {
        id: 'choices',
        title: 'Clear transportation choices',
        description:
          'Three straightforward vehicle categories — Tuk Tuk, Motorbike, and Car — tailored for everyday travel.',
      },
      {
        id: 'local',
        title: 'Local focus on our operating areas',
        description:
          'Dedicated to serving passengers and independent driver-partners in Colombo, Gampaha, and Kalutara.',
      },
      {
        id: 'communication',
        title: 'Simple, honest communication',
        description:
          'We share confirmed details clearly and welcome enquiries on 077 692 6922 via call or WhatsApp.',
      },
    ],
  },
  ctaBand: {
    text: 'Have an enquiry? Talk to the WOLET team.',
    buttonLabel: 'Call 077 692 6922',
    whatsappLabel: 'WhatsApp 077 692 6922',
  },
};

export const ABOUT_CONTENT = {
  title: 'About WOLET',
  whoWeAreHeading: 'Who We Are',
  whoWeAreBody:
    'WOLET is a Sri Lankan mobility and transportation brand that connects passengers with convenient transportation options through independent driver-partners across Colombo, Gampaha, and Kalutara.',
  goalHeading: 'Our Goal',
  goalBody:
    'To provide clear, accessible vehicle options — Tuk Tuk, Motorbike, and Car — connecting local passengers and independent driver-partners across our operating areas.',
  beliefHeading: 'What We Believe',
  beliefStatement: 'Transportation should be simple, accessible and convenient',
  personalityHeading: 'Our Brand Personality',
  personalityTraits: [
    'Professional',
    'Friendly',
    'Confident',
    'Accessible',
    'Modern',
    'Trust-conscious',
    'Customer-focused',
  ],
};

export const SERVICES_CONTENT = {
  heading: 'Our Services',
  subheading:
    'WOLET offers connections across three vehicle categories in Colombo, Gampaha, and Kalutara.',
  availabilityNote: 'Availability may vary.',
};

export const PASSENGERS_CONTENT = {
  heading: 'For Passengers',
  intro:
    'WOLET is a Sri Lankan mobility brand that connects passengers with convenient transportation options through independent driver-partners.',
  placeholder: 'Further passenger service information will be published by WOLET.',
};

export const DRIVER_PARTNERS_CONTENT = {
  heading: 'For Driver-Partners',
  intro:
    'Independent driver-partners provide transportation across our three vehicle categories — Tuk Tuk, Motorbike, and Car — within Colombo, Gampaha, and Kalutara.',
  placeholder: 'Driver-partner requirements will be published by WOLET.',
  formHeading: 'Register your interest',
  formSubheading:
    'Share your details below to express interest as an independent driver-partner.',
};

export const LOCATIONS_CONTENT = {
  heading: 'Operating Locations',
  subheading: 'Confirmed areas currently served by WOLET in Sri Lanka.',
  note: 'We only list confirmed operating areas.',
};

export const CONTACT_CONTENT = {
  heading: 'Contact WOLET',
  subheading: 'Reach our team for enquiries or send a message below.',
  cardTitle: 'Enquiries',
  cardDescription:
    'Call or message our team on WhatsApp directly at 077 692 6922.',
};

export const POLICIES_CONTENT = {
  privacy: {
    title: 'Privacy Policy',
    body: 'Content to be provided by WOLET.',
  },
  terms: {
    title: 'Terms of Use',
    body: 'Content to be provided by WOLET.',
  },
  'service-information': {
    title: 'Service Information',
    body: 'Content to be provided by WOLET.',
  },
};

export const ROUTE_SEO = {
  '/': {
    title: 'WOLET — Your Smart Transit Partner | Colombo, Gampaha, Kalutara',
    description:
      'WOLET is a Sri Lankan mobility brand connecting passengers with Tuk Tuk, Motorbike, and Car options through independent driver-partners in Colombo, Gampaha, and Kalutara.',
  },
  '/about': {
    title: 'About WOLET — Your Smart Transit Partner',
    description:
      'Learn who WOLET is, our belief that transportation should be simple, accessible and convenient, and our brand values.',
  },
  '/services': {
    title: 'Services — Tuk Tuk, Motorbike & Car | WOLET',
    description:
      'Explore WOLET vehicle categories in Sri Lanka: Tuk Tuk, Motorbike, and Car options in Colombo, Gampaha, and Kalutara.',
  },
  '/passengers': {
    title: 'Passengers — Plan Your Journey | WOLET',
    description:
      'Plan passenger trips across Colombo, Gampaha, and Kalutara with Tuk Tuk, Motorbike, and Car options from WOLET.',
  },
  '/driver-partners': {
    title: 'Driver-Partners — Register Your Interest | WOLET',
    description:
      'Information for independent driver-partners across Tuk Tuk, Motorbike, and Car categories in Colombo, Gampaha, and Kalutara.',
  },
  '/locations': {
    title: 'Operating Locations — Colombo, Gampaha & Kalutara | WOLET',
    description:
      'WOLET currently operates in Colombo, Gampaha, and Kalutara, Sri Lanka.',
  },
  '/contact': {
    title: 'Contact — Enquiries | WOLET',
    description:
      'Contact WOLET for enquiries on 077 692 6922 via call or WhatsApp, or submit an online enquiry.',
  },
  '/policies/privacy': {
    title: 'Privacy Policy | WOLET',
    description: 'Privacy Policy for WOLET — Your Smart Transit Partner.',
  },
  '/policies/terms': {
    title: 'Terms of Use | WOLET',
    description: 'Terms of Use for WOLET — Your Smart Transit Partner.',
  },
  '/policies/service-information': {
    title: 'Service Information | WOLET',
    description: 'Service Information for WOLET — Your Smart Transit Partner.',
  },
};
