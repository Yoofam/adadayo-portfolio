/**
 * Affiliations and the "Building since" timeline.
 * All text lives here so the components stay presentational.
 */

export const affiliations = [
  {
    number: '01',
    organization: 'Crown Technologies',
    role: 'Founder',
    note: '',
    year: 'Present',
  },
  {
    number: '02',
    organization: 'Crown Telecoms',
    role: 'Founder',
    note: 'affordable data and airtime',
    year: 'Present',
  },
  {
    number: '03',
    organization: 'Bells University of Technology',
    role: 'Student',
    note: '',
    // PLACEHOLDER: confirm the graduation year.
    year: 'Class of 2028',
  },
];

// Kept separate from affiliations so the resume page has an editable Education section.
export const education = [
  {
    school: 'Bells University of Technology',
    qualification: 'Student',
    // PLACEHOLDER: confirm the graduation year.
    year: 'Class of 2028',
    note: '',
  },
];

export const timeline = [
  {
    year: '2023',
    label: 'The beginning',
    items: ['HTML', 'CSS', 'JavaScript'],
    note: 'First static pages, layouts and small DOM experiments.',
    tag: '',
  },
  {
    year: '2024',
    label: 'Getting serious',
    items: ['React', 'Tailwind CSS'],
    note: 'Component thinking, responsive UI and a sharper eye for type.',
    tag: '',
  },
  {
    year: '2025',
    label: 'Going full-stack',
    items: ['Node.js', 'REST APIs'],
    note: 'Wired frontends to real data and shipped first live products.',
    tag: '',
  },
  {
    year: '2026',
    label: 'Now',
    items: ['Next.js', 'App Router', 'Design systems'],
    // PLACEHOLDER: update with what you are currently building.
    note: 'Building calm, useful tools with a strong editorial point of view.',
    tag: 'Now',
  },
];
