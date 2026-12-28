/**
 * WHICH SECTIONS ARE LIVE. true shows a section, false hides it everywhere:
 * navigation, Home, and its own page (which then answers "not found").
 * Turn one on once its placeholder content is replaced.
 */
export const sections: Record<'showcase' | 'testimonials' | 'credentials' | 'aiBuilds', boolean> = {
  /** The Showcase page. */
  showcase: false,
  /** The Testimonials page, its Home card and the quote on phones. */
  testimonials: false,
  /** Credentials on Home and the credential on About. */
  credentials: false,
  /** AI Builds on Home and the matching systems card on Projects. */
  aiBuilds: false,
}

/** False for a link whose page is switched off above. */
export const isRouteLive = (to: string) =>
  (to !== '/showcase' || sections.showcase) && (to !== '/testimonials' || sections.testimonials)
