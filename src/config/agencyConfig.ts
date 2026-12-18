/**
 * VEXORA DIGITAL — Central Editable Agency Configuration
 * ---------------------------------------------------------------------------
 * Update business contact details, working hours, social media URLs, team
 * profiles, services, pricing packages, and portfolio projects in this single
 * file before publishing to Netlify or Cloudflare Pages.
 */

export type ServiceId =
  | 'website-design-development'
  | 'custom-website-development'
  | 'branding-graphic-design'
  | 'domain-hosting-setup';

export type PortfolioCategory =
  | 'All Projects'
  | 'Websites'
  | 'Branding'
  | 'Graphic Design'
  | 'Other Digital Solutions';

export type PricingMarket = 'pakistan' | 'international';

export interface ServiceItem {
  id: ServiceId;
  index: string;
  title: string;
  shortTitle: string;
  shortDescription: string;
  detailedDescription: string;
  features: string[];
  benefits: string[];
  deliverableSummary: string;
  visualVariant:
    | 'web'
    | 'branding'
    | 'hosting'
    | 'custom';
}

export interface TeamMember {
  id: string;
  index: string;
  name: string;
  initials: string;
  iconKey: 'developer' | 'member' | 'relations';
  position: string;
  photoUrl?: string;
  responsibilities: string[];
}

export interface PortfolioProject {
  id: string;
  name: string;
  category: Exclude<PortfolioCategory, 'All Projects'>;
  displayCategory?: string;
  projectType?: string;
  isConcept: boolean;
  conceptLabel?: string;
  description: string;
  imageUrl?: string;
  projectUrl: string;
  ctaLabel?: string;
  deliverables: string[];
  visualVariant: 'web' | 'branding' | 'graphic' | 'custom';
}

export interface PricingPackage {
  id: string;
  name: string;
  pkrPrice: string;
  usdPrice: string;
  summary: string;
  features: string[];
  recommendedService: string;
  isPopular?: boolean;
}

export const AGENCY_INFO = {
  name: 'VEXORA DIGITAL',
  tagline: 'BUILD • INNOVATE • GROW',
  slogan: 'Your Vision, Our Expertise.',
  businessType: 'Digital Solutions Agency',
  businessModel: 'Remote-Based Digital Agency',
  serviceAvailability: 'Pakistan — Serving Clients Online / Remotely',
  internationalRegions: ['Pakistan', 'USA', 'UK', 'UAE', 'Canada', 'Australia'],
  description:
    'VEXORA DIGITAL is a remote-based digital solutions agency focused on helping businesses establish, strengthen, and grow their digital presence through creative design, modern web engineering, and dependable digital services.',
  logoPath: '/assets/aistudio/Logo_ac5265d1.PNG',
  bannerPath: '/assets/aistudio/Banner_61f9aa6f.PNG',
  heroWorkspaceImage: '/src/assets/images/hero_digital_workspace_1797255301677.jpg',
  email: 'digitalvexora09@gmail.com',
  emailHref: 'mailto:digitalvexora09@gmail.com',
  whatsappDisplay: '+92 320 0020928',
  whatsappDigits: '923200020928',
  whatsappUrl: 'https://wa.me/923200020928',
  phoneDisplay: '+92 322 6883101',
  phoneHref: 'tel:+923226883101',
  workingHours: {
    weekdays: 'Monday – Saturday: 5:00 PM – 11:00 PM',
    sunday: 'Sunday: Closed',
    timezone: 'Pakistan Standard Time (PKT, UTC+5)',
    schedule: [
      { day: 'Monday', hours: '5:00 PM – 11:00 PM' },
      { day: 'Tuesday', hours: '5:00 PM – 11:00 PM' },
      { day: 'Wednesday', hours: '5:00 PM – 11:00 PM' },
      { day: 'Thursday', hours: '5:00 PM – 11:00 PM' },
      { day: 'Friday', hours: '5:00 PM – 11:00 PM' },
      { day: 'Saturday', hours: '5:00 PM – 11:00 PM' },
      { day: 'Sunday', hours: 'Closed' },
    ],
  },
  copyright: '© 2026 VEXORA DIGITAL. All Rights Reserved.',
} as const;

export const SOCIAL_LINKS = [
  {
    id: 'tiktok',
    label: 'TikTok',
    url: 'https://www.tiktok.com/@vexora.digital39',
  },
  {
    id: 'instagram',
    label: 'Instagram',
    url: 'https://www.instagram.com/its.syedray/',
  },
  {
    id: 'facebook',
    label: 'Facebook',
    url: 'https://www.facebook.com/profile.php?id=61552542475610',
  },
  {
    id: 'linkedin',
    label: 'LinkedIn',
    url: 'https://www.linkedin.com/in/syed-razi-shah-76172a326/',
  },
  {
    id: 'whatsapp',
    label: 'WhatsApp',
    url: AGENCY_INFO.whatsappUrl,
  },
] as const;

export const WHY_CHOOSE_FEATURES = [
  {
    index: '01',
    title: 'Client-Focused Approach',
    description:
      'We understand your goals and develop solutions according to your requirements.',
  },
  {
    index: '02',
    title: 'Quality-Driven Work',
    description:
      'We focus on delivering professional, functional, and reliable digital experiences.',
  },
  {
    index: '03',
    title: 'Modern Technology',
    description:
      'We embrace modern tools, technologies, and creative approaches.',
  },
  {
    index: '04',
    title: 'Reliable Communication',
    description:
      'We value transparency, clear communication, and professional client relationships.',
  },
] as const;

export const WORKING_PROCESS = [
  {
    step: '01',
    title: 'Discovery & Requirements',
    description:
      'We listen to your goals, target audience, and technical needs to define a clear scope and timeline.',
  },
  {
    step: '02',
    title: 'UI/UX & Brand Direction',
    description:
      'We structure clean layouts, visual hierarchy, and brand assets tailored to your industry.',
  },
  {
    step: '03',
    title: 'Development & QA Testing',
    description:
      'We engineer responsive pages and perform dedicated QA testing across desktop and mobile viewports.',
  },
  {
    step: '04',
    title: 'Deployment & Handover',
    description:
      'We configure domains, SSL, and hosting workflows so your launch runs smoothly from day one.',
  },
] as const;

export const CORE_VALUES = [
  {
    index: '01',
    title: 'Innovation',
    description:
      'Applying modern web architecture, thoughtful interfaces, and fresh creative thinking to every project.',
  },
  {
    index: '02',
    title: 'Integrity',
    description:
      'Honest timelines, transparent project scoping, and straightforward communication at every stage.',
  },
  {
    index: '03',
    title: 'Quality',
    description:
      'Dedicated functionality testing, responsive verification, and clean execution before any launch.',
  },
  {
    index: '04',
    title: 'Client Satisfaction',
    description:
      'Aligning every deliverable with your business goals and supporting you through deployment.',
  },
] as const;

export const TEAM_MEMBERS: TeamMember[] = [
  {
    id: 'syed-razi',
    index: '01',
    name: 'Syed Razi Hussnain Shah',
    initials: 'SR',
    iconKey: 'developer',
    position: 'Web Developer & Founder',
    responsibilities: [
      'Website design and development',
      'Website customization',
      'Technical implementation',
      'Project deployment and final delivery',
    ],
  },
  {
    id: 'arman',
    index: '02',
    name: 'Arman',
    initials: 'AR',
    iconKey: 'member',
    position: 'QA Tester',
    responsibilities: [
      'Website functionality testing',
      'Desktop and mobile testing',
      'Quality checks',
      'Identifying and reporting technical issues',
    ],
  },
  {
    id: 'umar-islam',
    index: '03',
    name: 'Umar Islam',
    initials: 'UI',
    iconKey: 'relations',
    position: 'Client Relations & Business Development Executive',
    responsibilities: [
      'Finding potential business clients',
      'Researching business opportunities',
      'Providing business and contact information',
      'Managing client relationships',
      'Supporting business development and deal coordination',
    ],
  },
];

export const SERVICES_LIST: ServiceItem[] = [
  {
    id: 'website-design-development',
    index: '01',
    title: 'Website Design & Development',
    shortTitle: 'Web Design & Dev',
    shortDescription:
      'Responsive business websites, landing pages, and portfolio sites built for clarity, speed, and trust.',
    detailedDescription:
      'We create modern, responsive, and professional websites that represent your brand and deliver reliable user experiences across every screen size.',
    features: [
      'Business Websites',
      'Landing Pages',
      'Portfolio Websites',
      'Responsive Web Design',
      'Website Redesign',
    ],
    benefits: [
      'Builds immediate credibility with local and international visitors',
      'Clean responsive behavior across mobile, tablet, and desktop screens',
      'Structured navigation and inquiry flows designed to convert visitors',
    ],
    deliverableSummary: 'Multi-device responsive build with clean semantic code',
    visualVariant: 'web',
  },
  {
    id: 'custom-website-development',
    index: '02',
    title: 'Custom Website Development',
    shortTitle: 'Custom Websites',
    shortDescription:
      'Tailored websites engineered around your project size, specialized features, and business workflow.',
    detailedDescription:
      'Every business has unique requirements. We build custom websites scoped specifically to your desired functionality, interactive experiences, and operational goals.',
    features: [
      'Bespoke Architecture & Layouts',
      'Custom Interactive Features',
      'Business-Specific Workflows',
      'Dedicated Technical Scoping',
    ],
    benefits: [
      'Built directly around your requirements rather than rigid templates',
      'Scalable structure tailored to your project size and complexity',
      'End-to-end collaboration from planning through QA verification',
    ],
    deliverableSummary: 'Tailored web build scoped to your exact business requirements',
    visualVariant: 'custom',
  },
  {
    id: 'branding-graphic-design',
    index: '03',
    title: 'Branding & Graphic Design',
    shortTitle: 'Branding & Design',
    shortDescription:
      'Cohesive visual identities, logos, promotional banners, and social graphics tailored to your audience.',
    detailedDescription:
      'We develop creative visual identities and professional graphics that help businesses communicate their brand cleanly and consistently.',
    features: [
      'Logo Design',
      'Brand Identity Systems',
      'Social Media Graphics',
      'Promotional Banners',
      'Brand Collateral & Visual Assets',
    ],
    benefits: [
      'Consistent visual identity across websites, social channels, and print',
      'Memorable brand positioning that stands apart from generic templates',
      'Web-ready and print-ready asset formats for ongoing campaigns',
    ],
    deliverableSummary: 'Complete brand kit and high-resolution digital assets',
    visualVariant: 'branding',
  },
  {
    id: 'domain-hosting-setup',
    index: '04',
    title: 'Domain & Hosting Setup',
    shortTitle: 'Domain & Hosting',
    shortDescription:
      'End-to-end domain configuration, hosting setup, SSL security, and reliable deployment workflows.',
    detailedDescription:
      'We handle domain configuration, hosting setup, website deployment, and ongoing technical readiness so your launch is smooth and transparent.',
    features: [
      'Domain Setup & DNS Routing',
      'Hosting Configuration',
      'Website Deployment',
      'SSL / HTTPS Security Setup',
    ],
    benefits: [
      'Eliminates technical friction when taking a new website live',
      'Encrypted HTTPS access for visitor trust and browser security',
      'Transparent renewal guidance communicated clearly ahead of year two',
    ],
    deliverableSummary: 'Live production domain with HTTPS and DNS configuration',
    visualVariant: 'hosting',
  },
];

export const PRICING_PACKAGES: PricingPackage[] = [
  {
    id: 'basic-website',
    name: 'Basic Website',
    pkrPrice: 'PKR 25,000',
    usdPrice: '$179',
    summary:
      'Clean starter online presence for new businesses and personal brands, with first-year domain and hosting included.',
    features: [
      'First-year domain & hosting included',
      'Responsive modern layout',
      'Essential brand & service sections',
      'WhatsApp & contact inquiry integration',
      'Desktop & mobile QA check',
    ],
    recommendedService: 'Website Design & Development',
  },
  {
    id: 'business-website',
    name: 'Business Website',
    pkrPrice: 'PKR 40,000',
    usdPrice: '$279',
    summary:
      'Multi-section company website built to showcase services professionally and capture client inquiries.',
    features: [
      'First-year domain & hosting included',
      'Multi-page responsive architecture',
      'Structured inquiry form & WhatsApp flow',
      'Social media & contact links',
      'Mobile & desktop QA verification',
    ],
    recommendedService: 'Website Design & Development',
  },
  {
    id: 'premium-business',
    name: 'Premium Business Website',
    pkrPrice: 'PKR 60,000',
    usdPrice: '$399',
    summary:
      'Our flagship website package for established and growing businesses seeking international visual polish.',
    features: [
      'First-year domain & hosting included',
      'Custom UI/UX & luxury brand polish',
      'Full multi-page architecture & portfolio',
      'SSL configuration & social share metadata',
      'Priority QA testing across viewports',
    ],
    recommendedService: 'Website Design & Development',
    isPopular: true,
  },
  {
    id: 'custom-website',
    name: 'Custom Website',
    pkrPrice: 'Custom Quote',
    usdPrice: 'Custom Quote',
    summary:
      'Every business has unique requirements. We create tailored websites based on your project size, desired features, functionality, and specific business needs. Get a personalized quotation for your project.',
    features: [
      'Tailored scope based on project size',
      'Custom features & functionality',
      'Domain & hosting aligned to specifications',
      'Dedicated QA testing & deployment',
    ],
    recommendedService: 'Custom Website Development',
  },
];

export const PRICING_DISCLOSURES = [
  'Basic, Business, and Premium Business package prices include first-year domain registration and hosting, subject to the package specifications and hosting requirements.',
  'No unexpected mandatory domain or hosting fees are added at checkout for included fixed packages.',
  'Standard domain and hosting renewal charges apply after the first year and are communicated transparently to clients.',
  'Custom Website quotations and specialized third-party integrations are scoped transparently based on your exact project requirements.',
] as const;

export const CONTACT_SERVICE_OPTIONS = [
  'Website Design & Development',
  'Custom Website Development',
  'Branding & Graphic Design',
  'Domain & Hosting Setup',
  'Other',
] as const;

export const COUNTRY_OPTIONS = [
  'Pakistan',
  'United States (USA)',
  'United Kingdom (UK)',
  'United Arab Emirates (UAE)',
  'Canada',
  'Australia',
  'Other',
] as const;

export const PORTFOLIO_CATEGORIES: PortfolioCategory[] = [
  'All Projects',
  'Websites',
  'Branding',
  'Graphic Design',
  'Other Digital Solutions',
];

/**
 * Editable Portfolio Projects
 * Replace or append items below with live client project links & images as they
 * are completed. Concept / demonstration items are explicitly marked `isConcept: true`.
 */
export const PORTFOLIO_PROJECTS: PortfolioProject[] = [
  {
    id: 'noire-construction',
    name: 'NOIRÉ CONSTRUCTION',
    category: 'Websites',
    displayCategory: 'Website Design & Development',
    isConcept: true,
    conceptLabel: 'Concept / Demo Project',
    description:
      'A premium luxury construction company website concept featuring a sophisticated black and gold design, responsive layouts, professional service pages and architectural project showcases.',
    imageUrl: '/src/assets/images/noire_construction_preview_1797255302333.jpg',
    projectUrl: 'https://noireconstruction.razi85512.workers.dev/',
    ctaLabel: 'View Live Demo',
    deliverables: ['Luxury Black & Gold UI', 'Responsive Layouts', 'Architectural Showcases'],
    visualVariant: 'web',
  },
  {
    id: 'noire-bistro',
    name: 'NOIRÉ BISTRO',
    category: 'Websites',
    displayCategory: 'Restaurant & Café Website',
    projectType: 'Premium Restaurant Website',
    isConcept: true,
    conceptLabel: 'Concept / Demo Project',
    description:
      'A sophisticated restaurant and café website concept featuring elegant burgundy and champagne styling, an interactive digital menu, beautiful food photography, an image gallery and a reservation inquiry experience.',
    imageUrl: '/src/assets/images/noire_bistro_preview_1797411488237.jpg',
    projectUrl: 'https://damositerestaurant.razi85512.workers.dev/',
    ctaLabel: 'View Live Demo',
    deliverables: [
      'Premium Restaurant Homepage',
      'About Us Page',
      'Interactive Food Menu',
      'Restaurant Gallery',
      'Reservation Inquiry Form',
      'WhatsApp Inquiry Integration',
      'Responsive Mobile Design',
    ],
    visualVariant: 'web',
  },
  {
    id: 'concept-corporate-web',
    name: 'Corporate Web Architecture Showcase',
    category: 'Websites',
    displayCategory: 'Website Design & Development',
    isConcept: true,
    conceptLabel: 'Concept Project',
    description:
      'A responsive multi-page corporate website concept featuring structured service navigation, balanced typography, and mobile-first inquiry workflows.',
    imageUrl: '/src/assets/images/concept_web_architecture_1797255302107.jpg',
    projectUrl: '',
    ctaLabel: 'View Project',
    deliverables: ['Responsive UI', 'Multi-Page Structure', 'Mobile-First Architecture'],
    visualVariant: 'web',
  },
  {
    id: 'concept-brand-identity',
    name: 'Modern Brand Identity & Visual Kit',
    category: 'Branding',
    displayCategory: 'Branding & Graphic Design',
    isConcept: true,
    conceptLabel: 'Concept Project',
    description:
      'A cohesive visual identity demonstration showcasing logo guidelines, color hierarchy, and digital stationery built for clarity across screens.',
    imageUrl: '/src/assets/images/concept_brand_identity_1797255304680.jpg',
    projectUrl: '',
    ctaLabel: 'View Project',
    deliverables: ['Logo System', 'Color Palette', 'Brand Guidelines'],
    visualVariant: 'branding',
  },
  {
    id: 'concept-campaign-graphics',
    name: 'Digital Launch Campaign Graphics',
    category: 'Graphic Design',
    displayCategory: 'Graphic Design',
    isConcept: true,
    conceptLabel: 'Concept Project',
    description:
      'Promotional banner and social campaign visual set designed to communicate core service offerings cleanly without visual clutter.',
    projectUrl: '',
    ctaLabel: 'View Project',
    deliverables: ['Promotional Banners', 'Social Creatives', 'Launch Kit'],
    visualVariant: 'graphic',
  },
];
