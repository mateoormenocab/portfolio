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
    bio: [
      "I'm a communications graduate with a background in digital marketing and a growing specialization in data and business analytics.",
      'My interests lie at the intersection of strategy, customer behavior, and quantitative research. I enjoy using structured analysis to understand complex problems and develop practical, data-informed solutions.',
    ],
    details: [
      { label: 'Background', items: ['Communications — Universidad de Lima'] },
      { label: 'Focus Areas', items: ['Marketing & Growth', 'Business & Data Analytics'] },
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
