/*
 * Personal details used across the site. Edit here, not in the components.
 * Leave a field as null to hide it everywhere (nothing is shown for a missing link).
 */
export const site = {
  name: 'Aidan Erguner',
  fullName: 'Aidan Can Erguner',
  url: 'https://aidanerguner.com',
  title: 'Aidan Erguner',
  description:
    'Aidan Erguner is a mechanical engineering student at Worcester Polytechnic Institute. Projects, research and engineering write-ups.',
  locale: 'en',
  email: 'aidan.erguner@gmail.com' as string | null,
  github: 'https://github.com/viostat' as string | null,
  /** e.g. 'https://www.linkedin.com/in/your-handle' */
  linkedin: null as string | null,
  /** Put the PDF in /public and set e.g. '/aidan-erguner-resume.pdf' */
  resume: null as string | null,
  /** Put a photo in src/assets/ and import it in about.astro; this flag only reserves the space. */
  showPhoto: false,
  places: 'Worcester, MA · Istanbul',
};

export type NavItem = { href: string; label: string; collection?: 'notes' };

/** Items with a `collection` only appear once that collection has published entries. */
export const nav: NavItem[] = [
  { href: '/work/', label: 'Work' },
  { href: '/projects/', label: 'Projects' },
  { href: '/research/', label: 'Research' },
  { href: '/notes/', label: 'Notes', collection: 'notes' },
  { href: '/about/', label: 'About' },
];
