import { getCollection } from 'astro:content';

// Editable site content: name, hero, About and Contact live here.

export const site = {
  name: 'Mateo Ormeño',
  title: 'Mateo Ormeño — Marketing, Growth & Analytics',
  description:
    'Portfolio of Mateo Ormeño: marketing, growth and data analytics case studies.',

  hero: {
    category: 'Marketing / Business / Markets / Data',
    headline: 'Finding signal in complexity', // the Copper period is added automatically
    lead: "I'm curious about what makes customers choose, businesses grow, and markets move.",
    text: 'I turn that curiosity into research, analysis, and better-informed decisions.',
    cta: 'Explore my work',
  },

  about: {
    // **double asterisks** mark bold terms
    bio: [
      "I'm a communications graduate with professional experience in **digital marketing, growth analytics, trading, data management and process automation**. What ties these experiences together is my curiosity about how things work, what drives results, and how data can help us make better decisions.",
      "I enjoy working on problems that require both **business thinking and technical skills**, from understanding customer behavior and improving marketing performance to building research tools, designing relational databases and automating business processes. I'm particularly interested in roles where I can **turn data into meaningful insights and practical business solutions**.",
    ],
    details: [
      { label: 'Background', items: ['Communications — Universidad de Lima', 'Graduated in the top third of my class.'] },
      {
        label: 'Focus Areas',
        items: [
          'Marketing & Growth Analytics',
          'Business & Data Analytics',
          'Data Management & Process Automation',
        ],
      },
      {
        label: 'Technical Skills',
        columns: 2, // two columns of items on wide screens
        items: [
          'Python · Pandas · Jupyter',
          'SQL · PostgreSQL',
          'Excel · Power BI',
          'Google Ads · Meta Ads',
          'Backtesting · Statistical Analysis',
          'Google Apps Script · APIs',
        ],
      },
      { label: 'Languages', items: ['Spanish — Native', 'English — Advanced'] },
    ],
  },

  contact: {
    text: 'Interested in discussing analytics, growth, or business opportunities? Feel free to reach out.',
    // Leave a value empty ('') until it is real. Empty links are hidden in the
    // production build and marked "not configured" during local development.
    links: [
      { label: 'Email', href: 'mailto:ormcabmateo@gmail.com' }, // e.g. 'mailto:you@example.com'
      { label: 'LinkedIn', href: 'https://www.linkedin.com/in/mateo-manuel-ormeño-caballero-a87b54190/' }, // e.g. 'https://www.linkedin.com/in/your-profile/'
      { label: 'GitHub', href: 'https://github.com/mateoormenocab' }, // e.g. 'https://github.com/your-username'
    ],
  },
};

// Selected Work is split into these groups, in this order. A case picks one with `group` in its Markdown.
export const workGroups = [
  { id: 'business-marketing', title: 'Business & Marketing', description: '', columns: 3 },
  {
    id: 'finance',
    title: 'Quantitative Finance Research',
    columns: 3, // cards per row on wide screens
    description:
      'A three-stage research pipeline built at Technotankers: find, combine and export trading strategies.',
  },
] as const;

// Prefixes internal paths with the configured `base` (needed on GitHub Pages
// project sites, e.g. username.github.io/repository/).
export function url(path = '') {
  const base = import.meta.env.BASE_URL.replace(/\/$/, '');
  return `${base}/${path.replace(/^\//, '')}`;
}

// Case studies sorted by `order`. Drafts are included only in `npm run dev`.
export async function getProjects() {
  const projects = await getCollection(
    'projects',
    ({ data }) => import.meta.env.DEV || !data.draft,
  );
  return projects.sort((a, b) => a.data.order - b.data.order);
}
