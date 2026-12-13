import type { MetadataRoute } from 'next'
import { caseStudyPath, siteUrl } from '@/lib/site'

/** English URLs only (spec #33). Add a page here when it ships. */
export default function sitemap(): MetadataRoute.Sitemap {
  return [{ url: `${siteUrl}/` }, { url: `${siteUrl}${caseStudyPath}` }]
}
