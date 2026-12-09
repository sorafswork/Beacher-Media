export type ServiceCategory = 'all' | 'brand' | 'performance' | 'digital';

export interface ServiceItem {
  id: string;
  number: string;
  title: string;
  category: Exclude<ServiceCategory, 'all'>;
  categoryLabel: string;
  summary: string;
  deliverables: string[];
  outcome: string;
  featured?: boolean;
}

export interface AgencyPillar {
  id: 'strategy' | 'creativity' | 'technology';
  label: string;
  headline: string;
  description: string;
  highlights: string[];
}

export const AGENCY_CONTACT = {
  brandName: 'Beacher Media Works',
  tagline: "From Your Passion to People's Hearts.",
  footerTagline: 'Creative Thinking. Strategic Marketing. Meaningful Growth.',
  phoneDisplay: '98400 13535',
  phoneHref: 'tel:+919840013535',
  whatsappHref: 'https://wa.me/919840013535',
  logoPath: '/assets/aistudio/Beacher_Media_Works_Logo_8d2f009e.png',
};

export const HERO_PILLARS: AgencyPillar[] = [
  {
    id: 'strategy',
    label: 'Strategy',
    headline: 'Audience-first market positioning',
    description:
      'Every campaign begins with sharp positioning, channel selection, and clear messaging designed to earn trust and drive measurable growth.',
    highlights: ['Brand Positioning', 'Media Planning', 'Conversion Funnels'],
  },
  {
    id: 'creativity',
    label: 'Creativity',
    headline: 'Visual storytelling that stops the scroll',
    description:
      'From identity systems to video production, we craft distinctive creative work that turns business passion into lasting audience connection.',
    highlights: ['Visual Identity', 'Video Production', 'Campaign Art Direction'],
  },
  {
    id: 'technology',
    label: 'Technology',
    headline: 'Digital experiences built to convert',
    description:
      'Fast websites, search visibility, performance tracking, and direct WhatsApp customer journeys engineered for modern buying behavior.',
    highlights: ['Web Engineering', 'Technical SEO', 'WhatsApp Automation'],
  },
];

export const ABOUT_METRICS = [
  {
    value: '50+',
    label: 'Team Members',
    detail: 'Strategists, designers, filmmakers, media buyers, and engineers under one roof.',
  },
  {
    value: '16+',
    label: 'Years Experience',
    detail: 'Over a decade and a half shaping enduring brands across digital and traditional touchpoints.',
  },
];

export const SERVICES_LIST: ServiceItem[] = [
  {
    id: 'social-media-management',
    number: '01',
    title: 'Social Media Management',
    category: 'brand',
    categoryLabel: 'Brand & Creative',
    summary:
      'Consistent, voice-true channel stewardship that builds active communities and turns everyday feeds into brand equity.',
    deliverables: ['Content Calendars', 'Community Engagement', 'Monthly Channel Analytics'],
    outcome: 'Sustained audience growth and higher organic reach across priority platforms.',
    featured: true,
  },
  {
    id: 'digital-advertising',
    number: '02',
    title: 'Digital Advertising',
    category: 'performance',
    categoryLabel: 'Performance & Ads',
    summary:
      'Precision-targeted paid campaigns across search, social, and display networks engineered for qualified attention and efficient spend.',
    deliverables: ['Meta & Google Ads', 'Audience Segmentation', 'Creative Split Testing'],
    outcome: 'Lower acquisition costs with measurable return on every media rupee.',
  },
  {
    id: 'branding-creative-design',
    number: '03',
    title: 'Branding & Creative Design',
    category: 'brand',
    categoryLabel: 'Brand & Creative',
    summary:
      'Distinctive visual identities, brand guidelines, and campaign design systems crafted so your business looks unmistakable everywhere.',
    deliverables: ['Brand Identity Systems', 'Campaign Visuals', 'Packaging & Print Collateral'],
    outcome: 'Cohesive brand recall from first impression to repeat purchase.',
    featured: true,
  },
  {
    id: 'content-creation-marketing',
    number: '04',
    title: 'Content Creation & Marketing',
    category: 'brand',
    categoryLabel: 'Brand & Creative',
    summary:
      'Editorial copywriting, visual stories, and educational assets tailored to earn authority and move prospects toward action.',
    deliverables: ['Campaign Copywriting', 'Editorial Storytelling', 'Multi-Format Assets'],
    outcome: 'Meaningful engagement that educates buyers and builds preference.',
  },
  {
    id: 'video-production-editing',
    number: '05',
    title: 'Video Production & Editing',
    category: 'brand',
    categoryLabel: 'Brand & Creative',
    summary:
      'End-to-end commercial films, short-form reels, and crisp post-production built to hold attention across screens.',
    deliverables: ['Brand Films & Reels', 'Motion Graphics', 'Color & Sound Finishing'],
    outcome: 'High-retention visual storytelling tailored for modern video feeds.',
  },
  {
    id: 'seo-online-visibility',
    number: '06',
    title: 'SEO & Online Visibility',
    category: 'digital',
    categoryLabel: 'Digital & Direct',
    summary:
      'Technical optimization, search intent architecture, and local discovery strategies that put your brand in front of active buyers.',
    deliverables: ['Technical Site Audits', 'Search Intent Strategy', 'Local SEO & Maps'],
    outcome: 'Compounding organic search traffic from high-intent prospects.',
  },
  {
    id: 'website-development',
    number: '07',
    title: 'Website Development',
    category: 'digital',
    categoryLabel: 'Digital & Direct',
    summary:
      'Fast, responsive, conversion-focused websites designed from the ground up to reflect your brand standard and capture leads.',
    deliverables: ['Custom UI & Architecture', 'Responsive Engineering', 'Speed & Core Web Vitals'],
    outcome: 'A reliable digital flagship engineered to turn visitors into inquiries.',
    featured: true,
  },
  {
    id: 'lead-generation',
    number: '08',
    title: 'Lead Generation',
    category: 'performance',
    categoryLabel: 'Performance & Ads',
    summary:
      'Structured acquisition funnels, landing pages, and offer positioning built to deliver steady, sales-ready inquiries.',
    deliverables: ['Conversion Landing Pages', 'Lead Capture Funnels', 'CRM Handoff Flows'],
    outcome: 'Predictable pipeline volume aligned with your sales capacity.',
  },
  {
    id: 'performance-marketing',
    number: '09',
    title: 'Performance Marketing',
    category: 'performance',
    categoryLabel: 'Performance & Ads',
    summary:
      'Full-funnel attribution, ongoing bid optimization, and conversion tracking focused strictly on revenue-linked outcomes.',
    deliverables: ['Full-Funnel Attribution', 'ROAS Optimization', 'Conversion Rate Audits'],
    outcome: 'Clear visibility into what drives revenue and how to scale it.',
  },
  {
    id: 'whatsapp-marketing',
    number: '10',
    title: 'WhatsApp Marketing',
    category: 'digital',
    categoryLabel: 'Digital & Direct',
    summary:
      'Direct, conversational customer outreach, broadcast campaigns, and automated inquiry flows on the channel your customers check first.',
    deliverables: ['Broadcast Campaigns', 'Click-to-WhatsApp Flows', 'Automated Lead Routing'],
    outcome: 'Faster response times and higher lead-to-conversation conversion.',
  },
];
