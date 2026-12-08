/**
 * VEXORA DIGITAL — Central Editable Agency Configuration
 * ---------------------------------------------------------------------------
 * Update business contact details, working hours, social media URLs, team
 * profiles, services, and portfolio projects in this single file before
 * publishing to Netlify or Cloudflare Pages.
 */

export type ServiceId =
  | 'website-design-development'
  | 'branding-graphic-design'
  | 'digital-marketing-seo'
  | 'domain-hosting-setup'
  | 'ecommerce-solutions'
  | 'custom-digital-solutions';

export type PortfolioCategory =
  | 'All Projects'
  | 'Websites'
  | 'Branding'
  | 'Graphic Design'
  | 'Other Digital Solutions';

export interface ServiceItem {
  id: ServiceId;
  index: string;
  title: string;
  shortTitle: string;
  shortDescription: string;
  detailedDescription: string;
  features: string[];
  deliverableSummary: string;
  visualVariant:
    | 'web'
    | 'branding'
    | 'marketing'
    | 'hosting'
    | 'ecommerce'
    | 'custom';
}

export interface TeamMember {
  id: string;
  index: string;
  name: string;
  initials: string;
  position: string;
  photoUrl?: string;
  responsibilities: string[];
}

export interface PortfolioProject {
  id: string;
  name: string;
  category: Exclude<PortfolioCategory, 'All Projects'>;
  isConcept: boolean;
  description: string;
  imageUrl?: string;
  projectUrl: string;
  deliverables: string[];
  visualVariant: 'web' | 'branding' | 'graphic' | 'custom';
}

export const AGENCY_INFO = {
  name: 'VEXORA DIGITAL',
  tagline: 'BUILD • INNOVATE • GROW',
  slogan: 'Your Vision, Our Expertise.',
  businessType: 'Digital Solutions Agency',
  businessModel: 'Remote-Based Digital Agency',
  serviceAvailability: 'Pakistan — Serving Clients Online / Remotely',
  description:
    'VEXORA DIGITAL is a remote-based digital solutions agency focused on helping businesses establish, strengthen, and grow their digital presence through creative design, modern technology, and professional digital services.',
  logoPath: '/assets/aistudio/Logo_ac5265d1.PNG',
  bannerPath: '/assets/aistudio/Banner_61f9aa6f.PNG',
  email: 'digitalvexora09@gmail.com',
  emailHref: 'mailto:digitalvexora09@gmail.com',
  whatsappDisplay: '+92 320 0020928',
  whatsappDigits: '923200020928',
  whatsappUrl: 'https://wa.me/923200020928',
  phoneDisplay: '+92 322 6883101',
  phoneHref: 'tel:+923226883101',
  workingHours: {
    weekdays: 'Monday – Saturday: 11:00 AM – 7:00 PM',
    sunday: 'Sunday: Closed',
    timezone: 'Pakistan Standard Time (PKT, UTC+5)',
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
    position: 'Founder & Web Developer',
    responsibilities: [
      'Website design and development',
      'Technical implementation',
      'Project direction',
      'Digital solutions',
    ],
  },
  {
    id: 'arman',
    index: '02',
    name: 'Arman',
    initials: 'AR',
    position: 'Quality Assurance (QA) Tester',
    responsibilities: [
      'Website functionality testing',
      'Bug identification',
      'Mobile responsiveness testing',
      'Quality assurance',
    ],
  },
  {
    id: 'umar-islam',
    index: '03',
    name: 'Umar Islam',
    initials: 'UI',
    position: 'Client Relations & Business Development Executive',
    responsibilities: [
      'Client communication',
      'Understanding project requirements',
      'Client negotiations and coordination',
      'Business development',
      'Client relationship management',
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
      'Responsive business websites, landing pages, and custom web builds engineered for clarity and speed.',
    detailedDescription:
      'We create modern, responsive, and professional websites that represent your brand and deliver excellent user experiences.',
    features: [
      'Business Websites',
      'Landing Pages',
      'Portfolio Websites',
      'Responsive Web Design',
      'Website Redesign',
      'Custom Website Development',
    ],
    deliverableSummary: 'Multi-device responsive build with clean semantic code',
    visualVariant: 'web',
  },
  {
    id: 'branding-graphic-design',
    index: '02',
    title: 'Branding & Graphic Design',
    shortTitle: 'Branding & Design',
    shortDescription:
      'Cohesive visual identities, logos, promotional banners, and social graphics tailored to your audience.',
    detailedDescription:
      'We develop creative visual identities and professional graphics that help businesses communicate their brand effectively.',
    features: [
      'Logo Design',
      'Brand Identity',
      'Social Media Graphics',
      'Promotional Banners',
      'Marketing Materials',
    ],
    deliverableSummary: 'Complete brand kit and high-resolution digital assets',
    visualVariant: 'branding',
  },
  {
    id: 'digital-marketing-seo',
    index: '03',
    title: 'Digital Marketing & SEO',
    shortTitle: 'Marketing & SEO',
    shortDescription:
      'Structured search visibility, content planning, and social media strategy to strengthen your online reach.',
    detailedDescription:
      'We help businesses strengthen their online visibility through digital marketing strategies and search engine optimization.',
    features: [
      'SEO Optimization',
      'Social Media Marketing',
      'Digital Content Strategy',
      'Online Brand Presence',
    ],
    deliverableSummary: 'On-page SEO structure and targeted digital campaign plan',
    visualVariant: 'marketing',
  },
  {
    id: 'domain-hosting-setup',
    index: '04',
    title: 'Domain & Hosting Setup',
    shortTitle: 'Domain & Hosting',
    shortDescription:
      'End-to-end domain configuration, hosting setup, SSL security, and reliable deployment workflows.',
    detailedDescription:
      'We assist businesses with domain configuration, hosting setup, website deployment, and online accessibility.',
    features: [
      'Domain Setup',
      'Hosting Configuration',
      'Website Deployment',
      'SSL / HTTPS Setup',
    ],
    deliverableSummary: 'Live production domain with HTTPS and DNS configuration',
    visualVariant: 'hosting',
  },
  {
    id: 'ecommerce-solutions',
    index: '05',
    title: 'E-Commerce Solutions',
    shortTitle: 'E-Commerce',
    shortDescription:
      'Clean online storefronts with structured product catalogs and smooth shopping cart experiences.',
    detailedDescription:
      'We create professional online shopping experiences that help businesses showcase products and manage their digital stores.',
    features: [
      'Online Store Development',
      'Product Display',
      'Shopping Cart Integration',
      'E-Commerce Website Design',
    ],
    deliverableSummary: 'Conversion-ready storefront with organized product views',
    visualVariant: 'ecommerce',
  },
  {
    id: 'custom-digital-solutions',
    index: '06',
    title: 'Custom Digital Solutions',
    shortTitle: 'Custom Solutions',
    shortDescription:
      'Tailored web tools and interactive experiences scoped around your exact operational requirements.',
    detailedDescription:
      'We provide tailored digital solutions according to specific business requirements and project objectives.',
    features: [
      'Custom Web Solutions',
      'Business-Specific Digital Tools',
      'Interactive Web Experiences',
      'Custom Project Development',
    ],
    deliverableSummary: 'Bespoke scope aligned to your workflow and goals',
    visualVariant: 'custom',
  },
];

export const CONTACT_SERVICE_OPTIONS = [
  'Website Design & Development',
  'Branding & Graphic Design',
  'Digital Marketing & SEO',
  'Domain & Hosting Setup',
  'E-Commerce Solutions',
  'Custom Digital Solutions',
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
 * are completed. Demonstration items are explicitly marked `isConcept: true`.
 */
export const PORTFOLIO_PROJECTS: PortfolioProject[] = [
  {
    id: 'concept-corporate-web',
    name: 'Corporate Web Architecture Showcase',
    category: 'Websites',
    isConcept: true,
    description:
      'A responsive multi-page corporate website concept featuring structured service navigation, balanced typography, and mobile-first inquiry workflows.',
    projectUrl: '',
    deliverables: ['Responsive UI', 'Multi-Page Structure', 'SEO Metadata'],
    visualVariant: 'web',
  },
  {
    id: 'concept-brand-identity',
    name: 'Modern Brand Identity & Visual Kit',
    category: 'Branding',
    isConcept: true,
    description:
      'A cohesive visual identity demonstration showcasing logo guidelines, color hierarchy, and digital stationery built for clarity across screens.',
    projectUrl: '',
    deliverables: ['Logo System', 'Color Palette', 'Brand Guidelines'],
    visualVariant: 'branding',
  },
  {
    id: 'concept-campaign-graphics',
    name: 'Digital Launch Campaign Graphics',
    category: 'Graphic Design',
    isConcept: true,
    description:
      'Promotional banner and social campaign visual set designed to communicate core service offerings cleanly without visual clutter.',
    projectUrl: '',
    deliverables: ['Promotional Banners', 'Social Creatives', 'Launch Kit'],
    visualVariant: 'graphic',
  },
];
