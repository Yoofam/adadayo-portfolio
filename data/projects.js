/**
 * Project content.
 * Edit here to change the home list and the /work/[slug] detail pages.
 * Values marked PLACEHOLDER still need real copy or links.
 */
export const projects = [
  {
    slug: 'princek-logs-marketplace',
    name: 'PrinceK Logs Marketplace',
    year: '2025',
    status: 'Live',
    // PLACEHOLDER: swap in a one-line description of what the store sells.
    description:
      'A storefront experience for browsing and buying PrinceK logs, built for speed and a no-fuss checkout.',
    tech: ['Next.js', 'Tailwind CSS', 'JavaScript'],
    // Supplied live URL.
    liveUrl: 'https://princeklogs.orizon.run/#store',
    // PLACEHOLDER: real repository URL.
    githubUrl: 'https://github.com/Yoofam/princek-logs-marketplace',
    // Live capture saved from the supplied demo URL.
    thumbnail: '/images/projects/princek-logs.jpg',
    screenshots: ['/images/projects/princek-logs.jpg'],
  },
  {
    slug: 'devcv',
    name: 'DevCV',
    year: '2026',
    status: 'Live',
    // PLACEHOLDER: refine this summary.
    description:
      'A developer-focused CV tool that turns a career into a clean, shareable page.',
    tech: ['Next.js', 'React', 'Tailwind CSS'],
    // Supplied live URL.
    liveUrl: 'https://devcv.orizon.run/',
    // PLACEHOLDER: real repository URL.
    githubUrl: 'https://github.com/Yoofam/devcv',
    // Live capture saved from the supplied demo URL.
    thumbnail: '/images/projects/devcv.jpg',
    screenshots: ['/images/projects/devcv.jpg'],
  },
  {
    slug: 'aura-video-ascii',
    name: 'aura-video-ascii',
    year: '2024',
    status: 'Live',
    description:
      'A Python tool that converts the viral aura video into ASCII art, frame by frame.',
    tech: ['Python', 'OpenCV', 'ASCII'],
    // PLACEHOLDER: add a live demo URL if one exists.
    liveUrl: '',
    // PLACEHOLDER: real repository URL.
    githubUrl: 'https://github.com/Yoofam/aura-video-ascii',
    thumbnail: '/images/projects/aura-video-ascii.jpg',
    screenshots: ['/images/projects/aura-video-ascii.jpg'],
  },
];

/** Convenience helpers used by the home list and project detail pages. */
export function getProjectBySlug(slug) {
  return projects.find((project) => project.slug === slug);
}

export function getAdjacentProjects(slug) {
  const index = projects.findIndex((project) => project.slug === slug);
  if (index === -1) return { previous: null, next: null };
  return {
    previous: index > 0 ? projects[index - 1] : null,
    next: index < projects.length - 1 ? projects[index + 1] : null,
  };
}
