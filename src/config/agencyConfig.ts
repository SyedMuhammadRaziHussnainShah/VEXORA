/**
 * VEXORA DIGITAL — Central Editable Agency Configuration
 * ---------------------------------------------------------------------------
 * Update business contact details, working hours, social media URLs, team
 * profiles, services, pricing packages, and portfolio projects in this single
 * file before publishing to Netlify or Cloudflare Pages.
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
  iconKey: 'developer' | 'qa' | 'relations' | 'outreach';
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
    'VEXORA DIGITAL is a remote-based digital solutions agency focused on helping businesses establish, strengthen, and grow their digital presence through creative design, modern technology, and professional digital services.',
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
    iconKey: 'qa',
    position: 'Quality Assurance Specialist',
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
  {
    id: 'abdul-rahman',
    index: '04',
    name: 'Abdul Rahman',
    initials: 'AB',
    iconKey: 'outreach',
    position: 'Sales Outreach Executive',
    responsibilities: [
      'Sending initial messages to potential clients',
      'Making introductory business calls',
      'Introducing VEXORA DIGITAL services',
      'Identifying interested prospects',
      'Following up with potential clients',
      'Coordinating interested prospects for website demonstrations and booking discussions',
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
    benefits: [
      'Builds immediate credibility with local and international visitors',
      'Clean responsive behavior across mobile, tablet, and desktop screens',
      'Structured navigation and inquiry flows designed to convert visitors',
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
    benefits: [
      'Consistent visual identity across websites, social channels, and print',
      'Memorable brand positioning that stands apart from generic templates',
      'Print-ready and web-ready asset formats for ongoing campaigns',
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
    benefits: [
      'Stronger organic search visibility through clean technical structure',
      'Clearer brand messaging aligned with target customer intent',
      'Coordinated social presence supporting ongoing lead generation',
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
    benefits: [
      'Eliminates technical friction when taking a new website live',
      'Encrypted HTTPS access for visitor trust and browser security',
      'Clean DNS and deployment workflows for fast updates',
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
    benefits: [
      'Showcases products clearly with structured categories and mobile usability',
      'Reduces checkout friction for customers browsing on phones',
      'Scalable storefront layout ready for expanding product lines',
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
    benefits: [
      'Built directly around your workflow instead of rigid off-the-shelf limits',
      'Interactive tools and calculators that serve your specific audience',
      'Direct collaboration from requirements scoping through QA testing',
    ],
    deliverableSummary: 'Bespoke scope aligned to your workflow and goals',
    visualVariant: 'custom',
  },
];

export const PRICING_PACKAGES: PricingPackage[] = [
  {
    id: 'basic-website',
    name: 'Basic Website',
    pkrPrice: 'PKR 15,000',
    usdPrice: '$99',
    summary: 'Clean single-page or starter online presence for new ventures and personal brands.',
    features: [
      'Responsive modern layout',
      'Essential brand & service sections',
      'WhatsApp & contact integration',
      'Basic on-page SEO metadata',
    ],
    recommendedService: 'Website Design & Development',
  },
  {
    id: 'business-website',
    name: 'Business Website',
    pkrPrice: 'PKR 25,000',
    usdPrice: '$149',
    summary: 'Multi-section corporate website built to present services clearly and capture inquiries.',
    features: [
      'Multi-page architecture',
      'Mobile & desktop QA verification',
      'Structured inquiry form',
      'Social media & contact links',
    ],
    recommendedService: 'Website Design & Development',
  },
  {
    id: 'premium-business',
    name: 'Premium Business',
    pkrPrice: 'PKR 35,000',
    usdPrice: '$199',
    summary: 'Our flagship agency package for growing businesses seeking international polish.',
    features: [
      'Custom UI/UX & luxury visual polish',
      'Full multi-page architecture & portfolio',
      'Complete SEO & Open Graph setup',
      'Priority QA testing across viewports',
    ],
    recommendedService: 'Website Design & Development',
    isPopular: true,
  },
  {
    id: 'ecommerce-website',
    name: 'E-Commerce Website',
    pkrPrice: 'PKR 50,000',
    usdPrice: '$299',
    summary: 'Structured online store designed to showcase products and streamline customer orders.',
    features: [
      'Product catalog & category filtering',
      'Shopping cart experience',
      'Mobile-first product pages',
      'Order inquiry or store setup',
    ],
    recommendedService: 'E-Commerce Solutions',
  },
  {
    id: 'custom-solution',
    name: 'Custom Solution',
    pkrPrice: 'PKR 80,000+',
    usdPrice: '$499+',
    summary: 'Tailored web applications, interactive workflows, and specialized digital builds.',
    features: [
      'Bespoke architecture & features',
      'Business-specific digital tools',
      'Dedicated technical scoping',
      'End-to-end QA & deployment guidance',
    ],
    recommendedService: 'Custom Digital Solutions',
  },
];

export const PRICING_DISCLOSURES = [
  'All listed prices are starting rates.',
  'Final quotations depend on specific project requirements and scope.',
  'Domain registration and web hosting are not included unless agreed separately.',
  'Custom integrations or specialized features may incur additional cost.',
] as const;

export const CONTACT_SERVICE_OPTIONS = [
  'Website Design & Development',
  'Branding & Graphic Design',
  'Digital Marketing & SEO',
  'Domain & Hosting Setup',
  'E-Commerce Solutions',
  'Custom Digital Solutions',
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
    deliverables: ['Responsive UI', 'Multi-Page Structure', 'SEO Metadata'],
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
