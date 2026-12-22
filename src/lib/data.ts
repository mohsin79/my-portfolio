export type Tag = string;

export interface ProjectLink { label: string; href: string; }
export interface Project {
  title: string; description: string; image: string; imageAlt: string;
  tags: Tag[]; links?: ProjectLink[]; footnote?: string; flagship?: boolean; highlight?: boolean; badges?: string[];
}

export const featuredProjects: Project[] = [
  {
    title: 'Luxury Residential Community Platform',
    description:
      'A bilingual English/Arabic platform for a luxury villa community in Saudi Arabia — a manager web app and an Expo app for residents, guards, technicians and cleaners, on one live data store. Explore the community in an orbitable 3D masterplan.',
    image: '/images/residential-community/masterplan.webp',
    imageAlt:
      '3D masterplan of a luxury villa community, with buildings, villas, roads, a pool, and panels for filters and units',
    tags: ['React', 'Expo', 'three.js', 'Neon'],
    links: [{ label: 'Case study', href: '/projects/residential-community-platform' }],
    highlight: true,
    badges: ['FEATURED', 'WEB + iOS + ANDROID'],
    footnote: 'Proof of concept · Saudi Arabia',
  },
  {
    title: 'Najednation — Luxury Saudi Fashion',
    description: "Ecommerce platform and iOS app for Saudi Arabia's Najed-heritage fashion brand. I lead the frontend architecture, reusable component system, API integration — and built the AI Fashion Assistant for conversational styling and product discovery.",
    image: '/images/najednation.webp', imageAlt: 'Najednation app screens',
    tags: ['React', 'React Native', 'Claude API', 'AI Chatbot'],
    links: [
      { label: 'Visit site', href: 'https://najednation.com/home' },
      { label: 'App Store', href: 'https://apps.apple.com/us/app/najednation/id6749664787' },
    ],
    flagship: true, badges: ['FLAGSHIP', 'WEB + iOS + AI'],
  },
  {
    title: 'Imran Fabrics',
    description: 'Ecommerce storefront for a fabrics brand — catalog, product discovery and responsive shopping experience built on a modern React stack.',
    image: '/images/imranfabrics.webp', imageAlt: 'Imran Fabrics website',
    tags: ['React', 'Next.js', 'Ecommerce'],
    links: [{ label: 'Visit site', href: 'https://imranfabrics.com/' }],
  },
  {
    title: 'ARIA — AI Workspace',
    description: 'Adaptive Resource Intelligence Assistant — an AI agent workspace that executes business tasks on request: client emails, documents, reports, and analytics across company tools.',
    image: '/images/aria.webp', imageAlt: 'ARIA AI workspace',
    tags: ['AI Agent', 'LLM', 'Claude API'],
    links: [{ label: 'Try it live', href: 'https://ai-agent-liart-six.vercel.app/' }],
  },
  {
    title: 'AI Business Automations',
    description: 'Lead qualification and client-onboarding pipelines: n8n and Zapier workflows powered by the Anthropic API — capturing inquiries, scoring leads against CRM data, and notifying sales instantly.',
    image: '/images/ai-automation.webp', imageAlt: 'AI automation pipeline',
    tags: ['n8n', 'Zapier', 'Anthropic API'],
    footnote: 'Internal — TM Technology',
  },
  {
    title: 'AI Virtual Try-On Platform',
    description:
      'Independent AI fashion-tech product. Shoppers upload their photo and any product photo — clothing, footwear, bags, jewellery and more — and see themselves wearing it in seconds. Includes a cross-platform mobile app, AI try-on pipeline, in-app credit packs, and embeddable storefront plugins.',
    image: '/images/ai-virtual-try-on/card.webp',
    imageAlt:
      'Abstract wireframe of an AI virtual try-on flow: a shopper photo, a product garment, and a phone showing the try-on result',
    tags: ['React Native', 'Supabase', 'RevenueCat', 'AI'],
    links: [{ label: 'Case study', href: '/projects/ai-virtual-try-on' }],
    footnote: 'Independent product · iOS + Android + storefront plugins',
  },
];

export const moreProjects: Project[] = [
  {
    title: 'ERP Windows App',
    description: 'Enterprise desktop system covering inventory, finance, HR and operations — stable workflows and maintainable UI patterns for daily business use.',
    image: '/images/proj-erp.webp', imageAlt: 'ERP Windows application',
    tags: ['Windows', 'ERP', 'Dashboards'], footnote: 'Enterprise — TM Technology',
  },
  {
    title: 'Prison Management System',
    description: 'Role- and permission-driven Windows application for records, visitation, transfers and audited operational workflows.',
    image: '/images/proj-prison.webp', imageAlt: 'Prison management system',
    tags: ['Windows', 'Role-based access', 'Records'], footnote: 'Enterprise — TM Technology',
  },
  {
    title: 'Trading Risk Assessment',
    description: 'High-traffic React platform for options and stock trading risk — live exposure, thresholds and analysis for trading workflows.',
    image: '/images/proj-trading.webp', imageAlt: 'Trading risk assessment platform',
    tags: ['React', 'Redux', 'Fintech'], footnote: 'Logiciel Services',
  },
  {
    title: 'Family Wellness Platform',
    description: 'Web and mobile wellness product — shared goals, activity tracking and family-oriented engagement at scale.',
    image: '/images/proj-wellness.webp', imageAlt: 'Family wellness platform',
    tags: ['React', 'React Native', 'Wellness'], footnote: 'Web + Mobile',
  },
];

export const aiShowcase = [
  { n: '01', title: 'AI Fashion Assistant', text: 'Conversational styling & product discovery inside the Najednation shopping experience.' },
  { n: '02', title: 'Company AI Agent', text: 'Emails clients, generates documents & reports, and surfaces analytics across business tools.' },
  { n: '03', title: 'Lead Qualification', text: 'n8n + Anthropic API pipeline that scores inquiries against CRM data and alerts sales instantly.' },
  { n: '04', title: 'Client Onboarding', text: 'Zapier + Claude workflow syncing Sheets & Airtable — handoff records and status tracking, hands-free.' },
];

export const experience = [
  {
    role: 'Tech Lead — TM Technology', period: 'Feb 2025 — Present · Riyadh, Saudi Arabia', current: true,
    bullets: [
      'Lead a team of 6, owning architecture, standards and release readiness for AI-powered mobile, web, desktop & automation products.',
      "Drive Najednation's ecommerce app & web platform, including the AI Fashion Assistant.",
      'Build company-wide AI agents and n8n/Zapier/Claude automations; mentor developers and run code reviews.',
    ],
  },
  {
    role: 'Senior Software Engineer / Technical Lead — Logiciel Services', period: 'Nov 2021 — Jan 2025 · Karachi, Pakistan', current: false,
    bullets: [
      'Led a team of 8 engineers delivering a high-traffic web app and a risk-assessment product for options & stock trading.',
      'Architected React + Redux frontends with RESTful integrations; owned SDLC end to end.',
      'Mentored engineers, ran Agile ceremonies, and raised release quality with Cypress & unit testing.',
    ],
  },
  {
    role: 'Frontend Developer — Aim Solutions', period: 'Oct 2020 — Nov 2021 · Karachi, Pakistan', current: false,
    bullets: [
      'Grew from intern to frontend developer building dynamic web interfaces with Angular, Vue and React.',
      'Shipped responsive components and performance improvements alongside senior engineers.',
    ],
  },
];

export const skillGroups = [
  { title: 'FRONTEND', items: ['React.js', 'Redux', 'TypeScript', 'Angular', 'Vue.js', 'HTML5 / CSS3', 'Performance'] },
  { title: 'MOBILE', items: ['React Native', 'Cross-platform apps', 'Ecommerce UX', 'API-driven workflows'] },
  { title: 'AI & AUTOMATION', items: ['Claude / Anthropic API', 'AI agents', 'n8n', 'Zapier', 'Prompt engineering', 'Chatbots'] },
  { title: 'ENTERPRISE & DESKTOP', items: ['Windows apps', 'ERP systems', 'Admin dashboards', 'Role-based workflows'] },
  { title: 'QUALITY & APIS', items: ['RESTful APIs', 'Cypress', 'Unit & integration testing', 'Code reviews'] },
  { title: 'LEADERSHIP', items: ['Agile / Scrum', 'Sprint planning', 'Mentoring', 'Stakeholder comms', 'SDLC ownership'] },
];

export const marqueeItems = ['React.js', 'React Native', 'TypeScript', 'Claude API', 'n8n', 'Zapier', 'Redux', 'Angular', 'Vue.js', 'Cypress', 'AI Agents', 'Airtable'];

export const typedRoles = ['think for themselves.', 'sell at scale.', 'ship on every platform.', 'automate the busywork.'];

export const contact = {
  email: 'mohsin97.mk97@gmail.com',
  linkedin: 'https://linkedin.com/in/mohsin97/',
  github: 'https://github.com/mohsin79',
  cv: '/cv.pdf',
};
