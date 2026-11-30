export interface ProductCategory {
  id: string;
  name: string;
  tagline: string;
  description: string;
  image: string;
  alt: string;
  status: string;
}

export interface Milestone {
  year: string;
  title: string;
  detail: string;
}

export const BRAND = {
  name: 'BabyPanda',
  legalOrigin: 'BabyPanda Store (LLP)',
  positioning: 'Beyond Products. Towards Possibilities.',
  heroHeadline: 'A better way to live.',
  heroAccent: 'A brighter way to build.',
  heroSubcopy:
    'Thoughtful sustainable products, digital possibilities and emerging technology — brought together under one vision.',
  guidingPrinciple: 'Process, participate, and promote.',
  email: 'info@babypandastore.com',
  phoneDisplay: '+91 8116711721',
  phoneHref: 'tel:+918116711721',
  location: 'India',
} as const;

export const BAMBOO_PRODUCTS: ProductCategory[] = [
  {
    id: 'bamboo-essentials',
    name: 'Bamboo Essentials',
    tagline: 'Everyday care, thoughtfully made',
    description:
      'Practical, bamboo-based everyday alternatives designed to make the shift to eco-friendly living smoother and budget-friendly.',
    image:
      'https://images.unsplash.com/photo-1607613009820-a29f7bb81c04?auto=format&fit=crop&w=1000&q=85',
    alt: 'Natural bamboo toothbrushes arranged in a minimal setting',
    status: 'Coming Soon',
  },
  {
    id: 'reusable-bottles',
    name: 'Reusable Bottles',
    tagline: 'Refill. Reuse. Repeat.',
    description:
      'Signature bamboo-clad insulated bottle designed for daily hydration with a lighter footprint.',
    image:
      'https://images.unsplash.com/photo-1602143407151-7111542de6e8?auto=format&fit=crop&w=1000&q=85',
    alt: 'Minimalist reusable water bottle in a natural setting',
    status: 'Coming Soon',
  },
  {
    id: 'conscious-apparel',
    name: 'Conscious Apparel',
    tagline: 'Comfort with a considered point of view',
    description:
      'Apparel and lifestyle pieces shaped by our ongoing research into bamboo fibers and natural, breathable materials.',
    image:
      'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=1000&q=85',
    alt: 'Minimalist conscious apparel crafted from natural materials',
    status: 'Coming Soon',
  },
];

export const HERO_COLLECTION_IMAGE =
  'https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?auto=format&fit=crop&w=1200&q=85';

export const DIGITAL_OFFERINGS = [
  {
    title: 'Digital Downloads',
    description:
      'Practical, ready-to-use digital files crafted to simplify everyday work and creative workflows.',
  },
  {
    title: 'Creative Resources',
    description:
      'Thoughtfully structured templates, guides, and digital assets built with clarity and purpose.',
  },
  {
    title: 'Digital Products',
    description:
      'Growing suite of accessible digital tools extending BabyPanda beyond physical materials.',
  },
] as const;

export const TERRAFORGE = {
  badge: 'Featured Initiative · Digital Products',
  name: 'TerraForge',
  headline: 'Spatial technology for the real world.',
  description:
    'A technology initiative exploring augmented reality, 3D visualisation and spatial technology to create practical solutions for the real world — from architecture and construction to planning and sustainability.',
  areas: [
    {
      title: 'AR Visualisation',
      detail: 'Bring digital ideas into physical spaces.',
    },
    {
      title: '3D Experiences',
      detail: 'Explore and interact with spatial models.',
    },
    {
      title: 'Architecture & Planning',
      detail: 'New ways to understand places and spaces.',
    },
    {
      title: 'Sustainability',
      detail: 'Technology for environmental solutions.',
    },
  ],
  visualUrl:
    'https://images.unsplash.com/photo-1634017839464-5c339ebe3cb4?auto=format&fit=crop&w=1200&q=85',
  visualAlt:
    'Abstract spatial 3D environment representing TerraForge augmented reality exploration',
} as const;

export const STORY_CONTENT = {
  eyebrow: 'Our Story',
  headline: 'Rooted in sustainability. Open to possibility.',
  paragraphs: [
    'BabyPanda Store started its journey in 2020, right in the middle of the Covid era, when the idea of shifting to an eco-friendly lifestyle felt both important and challenging. What began as a small LLP has grown steadily despite early struggles, driven by a simple belief: sustainable living should be easy and accessible for everyone.',
    'Over time, the founders realized that the market had a clear gap — there weren’t enough sustainable products that were both thoughtfully made and budget-friendly. This realization, rooted in their own attempts to switch to greener habits, pushed them to focus mainly on bamboo-based products, bamboo fibers, and other natural materials.',
    'Centered around the guiding idea "process, participate, and promote", BabyPanda Store aims to make the shift to eco-friendly living smoother by starting with the basics people use every day — and expanding into digital innovation and spatial technology.',
  ],
  values: [
    {
      code: '01',
      title: 'Process',
      detail: 'Developing better-quality sustainable materials from bamboo.',
    },
    {
      code: '02',
      title: 'Participate',
      detail: 'Making everyday eco-friendly habits practical and accessible.',
    },
    {
      code: '03',
      title: 'Promote',
      detail: 'Sharing thoughtful products, digital tools, and future-ready ideas.',
    },
  ],
} as const;

export const MILESTONES: Milestone[] = [
  {
    year: '2020',
    title: 'Founded During the Covid Era',
    detail:
      'BabyPanda Store began as a small LLP with a mission to make sustainable living practical, well-designed, and budget-friendly.',
  },
  {
    year: '2023',
    title: 'Incubated at IIEST Shibpur (TCGTBI)',
    detail:
      'Reached a major milestone through incubation at the Tagore Centre for Green Technology Business Incubation at IIEST Shibpur.',
  },
  {
    year: 'Support',
    title: 'BEC 84 Angel Fund & CBDE-DEW',
    detail:
      'Supported by the BEC 84 Angel Fund and part of the CBDE-DEW capacity-building program.',
  },
  {
    year: 'Mentorship',
    title: 'Academic & Research Guidance',
    detail:
      'Mentored by Dr. Mita Tarafdar (BEC 84, IIEST Shibpur) and Dr. Shantanu Roy (Department of Community Science and Technology, IIEST Shibpur).',
  },
];

export const RND_INFO = {
  eyebrow: 'Research & Development',
  headline: 'Bamboo fiber extraction at IIEST Shibpur.',
  description:
    'Alongside its product development efforts, BabyPanda Store is working on R&D for bamboo fiber extraction in the Department of Community Science and Technology labs at IIEST Shibpur.',
  outcomeNote:
    'This research is an important step toward creating better-quality sustainable materials and expanding the possibilities of bamboo-based products in the long run.',
  pillars: [
    'Bamboo fiber extraction process research in university laboratory facilities',
    'Department of Community Science and Technology labs, IIEST Shibpur',
    'Guided by faculty mentorship from Dr. Shantanu Roy and Dr. Mita Tarafdar',
    'Focused on improving long-term quality and versatility of bamboo-based materials',
  ],
} as const;

