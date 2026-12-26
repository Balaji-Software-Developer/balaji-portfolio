/**
 * ╔══════════════════════════════════════════════════════════════╗
 * ║  THE ONLY FILE YOU NEED TO EDIT FOR TEXT CONTENT             ║
 * ║  (images live in /public – see README.md)                    ║
 * ╚══════════════════════════════════════════════════════════════╝
 */

/* ───────────── 1. BASIC INFO ───────────── */
export const SITE = {
  name: 'Balaji', // shown in navbar, footer, hero, about
  pageTitle: 'Balaji S – Software Developer & Data Analyst', // browser tab title
  role: 'Software Developer & Data Analyst', // footer subtitle
  email: 'balaji.connect.in@gmail.com',
  // digits only, with country code, no + or spaces
  phone: '917397343328',
  phoneDisplay: '+91 73973 43328', // how the number is shown on the page
  whatsappMessage: 'Hi Balaji, I visited your portfolio and would like to get in touch.',
  resume: '/Balaji_S_Resume.pdf', // file in client/public
  available: true,
};

/* ───────────── 2. HERO (top of page) ───────────── */
export const HERO = {
  eyebrow: 'SOFTWARE DEVELOPER • DATA ANALYST',
  headline: 'BALAJI S', // big text, use CAPS
  roles: ['CRM INTEGRATION', 'POWER BI & DATA'] as [string, string],
  tagline: 'I build API integrations, Data pipelines and Power BI dashboards, as well as Full stack MERN applications.',
  primaryButton: 'EXPLORE MY WORK',
  secondaryButton: 'Get In Touch',
  image: '/assets/hero-red-bg1.jpeg', // 1920x1080, subject on the RIGHT side
  imageAlt: 'Balaji S – Software Developer',
  imagePosition: '69% top', // CSS object-position fallback (used when 3D is off)
  // Where your face sits in the hero image, from 0 to 1.
  // focusX: 0 = left edge, 1 = right edge. focusY: 0 = show the top of the image, 0.5 = centre.
  // If your head is cut off at the top, lower focusY (e.g. 0.1). If there is too much space above, raise it.
  focusX: 0.69,
  focusY: 0.15,
};

/* ───────────── 3. LOADING SCREEN ───────────── */
export const LOADER = {
  statement: 'THE DEVELOPER WHO TURNS DATA INTO DECISIONS',
  redWords: ['DATA', 'DECISIONS'], // words highlighted in red
};

/* ───────────── 4. ABOUT ───────────── */
export const ABOUT = {
  eyebrow: 'Software Developer · Data Analyst · Chennai',
  portrait: '/media/profile1.jpeg', // 4:5 portrait photo
  portraitAlt: 'Portrait of Balaji S',
  // Which part of the photo stays visible: 'X% Y%' (0% = left/top, 100% = right/bottom)
  portraitPosition: '78% 20%',
  portraitCaption: 'Software Developer', // small red text under the name on the photo
     paragraphs: [
    "I'm Balaji, a Software Development Associate at mByom in Chennai. I build Zoho CRM API integrations and AI-powered automations.",
    "I automate workflows with Power Automate and Apps Script, and turn data into SQL pipelines and Power BI dashboards. Outside work I build MERN apps with Gemini and Grok AI. BCA graduate, pursuing an MCA at the University of Madras. Open to Software Developer, Automation and Data Analyst roles.",
  ],
  technologies: ['Zoho CRM', 'Power Automate', 'APIs', 'Power BI', 'Tableau', 'MERN Stack'],
  focus: ['System integrations', 'Business process automation', 'AI-powered workflows', 'Data analytics & reporting', 'Full-stack web development'],
};

/* ───────────── 5. SOCIAL LINKS (footer) ───────────── */
export const SOCIALS = [
  { id: 'github', label: 'GitHub', href: 'https://github.com/Balaji-Software-Developer' },
  { id: 'linkedin', label: 'LinkedIn', href: 'https://www.linkedin.com/in/balaji-software-developer/' },
] as const;

/* ───────────── 6. TECHNICAL SKILLS (6 cards look best) ───────────── */
export const SKILL_CARDS: { name: string; category: string; level: string }[] = [
  { name: 'CRM & API Integration', category: 'Zoho Bigin · REST APIs · Postman', level: 'Advanced' },
  { name: 'SQL & ETL', category: 'MySQL · Query tuning · Scheduled jobs', level: 'Advanced' },
  { name: 'Power BI & Analytics', category: 'DAX · Microsoft Fabric · Tableau', level: 'Advanced' },
  { name: 'Full-Stack Development', category: 'React.js · Node.js · Express.js', level: 'Proficient' },
  { name: 'Python Analysis', category: 'Trend analysis · Google Maps API', level: 'Proficient' },
  { name: 'Workflow Automation', category: 'Apps Script · Power Automate', level: 'Proficient' },
];

/* ───────────── 6b. TECH STACK STRIP (logos under the skills) ───────────── */
export const TECH_STACK: string[] = [
  'React', 'JavaScript', 'Node.js', 'Express', 'Python', 'MySQL', 'MongoDB',
  'Firebase', 'Power BI', 'Tableau', 'Zoho CRM', 'Postman', 'Apps Script', 'GitHub',
];

/* ───────────── 7. PROJECTS ─────────────
 * Thumbnails: put project-<n>-1.jpg, -2.jpg, -3.jpg in /public/assets/thumbnails/
 * (card cycles through 1-3). Set poster to the "-1.jpg" file.
 * Add liveUrl / repoUrl to show "View Live" / "View Code" buttons. */
export interface Project {
  id: string;
  title: string;
  category: string;
  subtitle: string;
  videoUrl?: string;
  embedUrl?: string;
  driveUrl?: string;
  liveUrl?: string;
  repoUrl?: string;
  kind?: 'video' | 'software';
  poster?: string;
  description?: string;
  tags?: string[];
}

export const PORTFOLIO_PROJECTS: Project[] = [
  {
    id: 'watchub-ott',
    kind: 'software',
    title: 'WatcHub',
    subtitle: 'OTT streaming platform',
    category: 'Full-Stack',
    poster: '/assets/thumbnails/project-1-1.jpg',
    description:
      'An OTT platform for streaming and downloading video in HD and 4K. I built the backend services for authentication, data management and multi-device playback.',
    tags: ['React.js', 'Node.js', 'MongoDB', 'JavaScript'],
  },
  {
    id: 'livebuy',
    kind: 'software',
    title: 'LiveBuy',
    subtitle: 'Live shopping with an AI chatbot',
    category: 'Full-Stack · AI',
    poster: '/assets/thumbnails/project-2-1.jpg',
    description:
      'A live shopping platform for dresses, watches and shoes. Shoppers get an AI chatbot through the Grok AI API and can chat with friends while they browse.',
    tags: ['React.js', 'Node.js', 'MongoDB', 'Grok AI API'],
  },
  {
    id: 'crm-automation-bi',
    kind: 'software',
    title: 'CRM Data Automation',
    subtitle: 'Bigin sync, ETL and Power BI reports',
    category: 'Work · mByom',
    poster: '/assets/thumbnails/project-3-1.jpg',
    description:
      'Scripts that auto-fetch Zoho Bigin data and sync it across systems, with SQL/ETL jobs that produce weekly district and region reports. The results feed Power BI dashboards built with DAX and published through Microsoft Fabric.',
    tags: ['Zoho Bigin', 'SQL', 'Power BI', 'Apps Script'],
  },
  {
    id: 'task-management-tool',
    kind: 'software',
    title: 'Task Management Tool',
    subtitle: 'Internal tool for team work',
    category: 'Full-Stack',
    poster: '/assets/thumbnails/project-4-1.jpg',
    description:
      'An internal tool where teams manage tasks, meetings, timings, reviews, calls, chat and status updates in one place.',
    tags: ['React.js', 'Node.js', 'MongoDB'],
  },
  {
    id: 'catering-website',
    kind: 'software',
    title: 'Catering Website',
    subtitle: 'Freelance business site',
    category: 'Freelance',
    poster: '/assets/thumbnails/project-5-1.jpg',
    description:
      'A catering business website with email and WhatsApp automation, so enquiries reach the owner straight away. Images are served through Cloudinary.',
    tags: ['React.js', 'Firebase', 'Cloudinary'],
  },
  {
    id: 'python-mapping-analysis',
    kind: 'software',
    title: 'Python Mapping Analysis',
    subtitle: 'Nearby-company finder',
    category: 'Data · Python',
    poster: '/assets/thumbnails/project-6-1.jpg',
    description:
      'A mapping tool I built on my own to find nearby companies, calculate distances and map pincodes, using the Google Maps API with a React front end.',
    tags: ['Python', 'Google API', 'React.js'],
  },
];

/* ───────────── 8. WHAT I DO (service rows) ─────────────
 * priceLabel / price show as the small label + chip on the right of each row. */
export const SERVICES_PRICING = [
  { id: 'service-1', title: 'ZOHO CRM & API Integrations', priceLabel: 'Tools', price: 'CRM · REST', featured: true },
  { id: 'service-4', title: 'Full-Stack Web Applications', priceLabel: 'Stack', price: 'MERN', featured: false },
  { id: 'service-3', title: 'Power BI Dashboards', priceLabel: 'Tools', price: 'DAX · Fabric', featured: false },
  { id: 'service-2', title: 'SQL / ETL & Automated Reports', priceLabel: 'Tools', price: 'SQL · Apps Script', featured: false },
  { id: 'service-5', title: 'Troubleshooting & UAT', priceLabel: 'Tools', price: 'DevTools · Postman', featured: false },
] as const;

/* ───────────── 9. HEADLINE NUMBERS (under hero) ─────────────
 * note: small grey line under the label (leave it '' to hide it). */
export const CLIENT_STATS = [
  { id: 'stat-1', value: 3, suffix: '+', label: 'Years at mByom', note: 'Backend Intern → Software Developer' },
  { id: 'stat-2', value: 6, suffix: '', label: 'Projects built', note: 'Full-stack · Data & automation · Freelance' },
  { id: 'stat-3', value: 14, suffix: '+', label: 'Technologies', note: 'React · Node.js · Python · SQL · Power BI' },
] as const;

/* Derived – do not edit */
export const WHATSAPP_URL = `https://wa.me/${SITE.phone}?text=${encodeURIComponent(SITE.whatsappMessage)}`;
