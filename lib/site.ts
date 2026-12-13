/** The production origin: canonical URLs, the sitemap and Open Graph resolve against it.
 *  A fixed constant, not an env var: previews must still point search engines here. */
export const siteUrl = 'https://avi-koenig.dev'

/** The cutting-optimization case study. Home links to it from the featured band and the
 *  cutting card. */
export const caseStudyPath = '/case-studies/cutting-optimization'

/** Contact links (Home, Sheet 08). The phone number is E.164 in both links: tel: and wa.me
 *  dial it as written. The visible text is in messages/en.json. */
export const contact = {
  email: 'mailto:owner@avi-koenig.dev',
  linkedin: 'https://www.linkedin.com/in/avi-koenig/',
  github: 'https://github.com/Avi-E-Koenig',
  whatsapp: 'https://wa.me/972546912072',
  phone: 'tel:+972546912072',
} as const
