/**
 * YOUR IDENTITY - start here.
 *
 * Everything that says who you are lives in this file: name, handle, photo,
 * socials, email and the Home headline. Every value below is a PLACEHOLDER.
 * Replace the text, or hand this file to your AI assistant and tell it what
 * to put in each field.
 *
 * Page-specific copy (projects, services, testimonials, FAQs) lives in the
 * other files in src/data/ and at the top of each view component.
 */

export type SocialLink = {
  label: string
  href: string
  iconPath: string
}

export type Stat = { value: string; label: string }

export type Profile = {
  name: string
  /** First name, used in "Hi, I'm ___." on About. */
  firstName: string
  handle: string
  /** Short role line under the handle on phones. */
  role: string
  /** Square image. An SVG, WebP or PNG with a transparent background looks best. */
  avatarSrc: string
  /** Tooltip / screen-reader label on the verified tick next to your name. */
  verifiedLabel: string
  /** Shown in the Home strip. null hides the strip and the green tick. */
  availability: string | null
  email: string
  location: string
  /** Three short proof facts shown on phones under the Home lede. */
  stats: Stat[]
  displayName: { line1: string; line2: string }
  hero: {
    body: string
    portraitSrc: string
    portraitAlt: string
  }
  socials: SocialLink[]
}

export const profile: Profile = {
  name: 'Jesua Labor',
  firstName: 'Jesua',
  handle: '@jesualabor',
  role: 'Software Developer',
  avatarSrc: '/avatar.webp',
  verifiedLabel: 'Open to opportunities',
  availability: 'Jobs and freelance projects · GMT+8',
  email: 'joshlabor10@gmail.com',
  location: 'Northern Mindanao, Philippines',
  stats: [{ value: '3 yrs', label: 'Experience' }],
  // The intro types this line, then flies it into the Home headline.
  // Keep it short: two halves, 5-8 words total.
  displayName: { line1: 'Build once.', line2: 'Runs forever.' },
  hero: {
    body: 'I build fast, reliable software that solves real problems.',
    portraitSrc: '/avatar.webp',
    portraitAlt: 'Portrait of Jesua Labor',
  },
  socials: [
    { label: 'Facebook profile', href: 'https://www.facebook.com/jesua.labor.7/', iconPath: '/icons/facebook.svg' },
    { label: 'LinkedIn profile', href: 'https://www.linkedin.com/in/jesua-labor-a6700a2a6/', iconPath: '/icons/linkedin.svg' },
    { label: 'GitHub profile', href: 'https://github.com/JesuaLabor/', iconPath: '/icons/github.svg' },
    { label: 'Discord profile', href: 'https://discord.com/channels/@me/1197837767556726875', iconPath: '/icons/discord.svg' },
  ],
}
