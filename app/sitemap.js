import { readDb } from '@/lib/jsonDb'
import { BLOG_POSTS } from '@/data/blogs'
import { siteUrl } from '@/lib/site'

export default async function sitemap() {
  const baseUrl = siteUrl

  // Static routes with SEO-optimized priorities & change frequencies
  const staticRoutes = [
    { url: `${baseUrl}`, lastModified: '2026-12-24', changeFrequency: 'daily', priority: 1.0 },
    { url: `${baseUrl}/about`, lastModified: '2026-12-24', changeFrequency: 'weekly', priority: 0.9 },
    { url: `${baseUrl}/solutions`, lastModified: '2026-12-24', changeFrequency: 'weekly', priority: 0.9 },
    { url: `${baseUrl}/services`, lastModified: '2026-12-24', changeFrequency: 'weekly', priority: 0.9 },
    { url: `${baseUrl}/services/4kw-solar-system`, lastModified: '2026-12-24', changeFrequency: 'weekly', priority: 0.9 },
    { url: `${baseUrl}/services/10kw-solar-system`, lastModified: '2026-12-24', changeFrequency: 'weekly', priority: 0.9 },
    { url: `${baseUrl}/solar-panel-installation-chennai`, lastModified: '2026-12-24', changeFrequency: 'weekly', priority: 0.9 },
    { url: `${baseUrl}/residential-solar-chennai`, lastModified: '2026-12-24', changeFrequency: 'weekly', priority: 0.9 },
    { url: `${baseUrl}/commercial-solar-chennai`, lastModified: '2026-12-24', changeFrequency: 'weekly', priority: 0.9 },
    { url: `${baseUrl}/industrial-solar-chennai`, lastModified: '2026-12-24', changeFrequency: 'weekly', priority: 0.9 },
    { url: `${baseUrl}/3kw-solar-system-chennai`, lastModified: '2026-12-24', changeFrequency: 'weekly', priority: 0.9 },
    { url: `${baseUrl}/5kw-solar-system-chennai`, lastModified: '2026-12-24', changeFrequency: 'weekly', priority: 0.9 },
    { url: `${baseUrl}/solar-panel-price-chennai`, lastModified: '2026-12-24', changeFrequency: 'weekly', priority: 0.9 },
    { url: `${baseUrl}/solar-subsidy-chennai`, lastModified: '2026-12-24', changeFrequency: 'weekly', priority: 0.9 },
    { url: `${baseUrl}/pm-surya-ghar-chennai`, lastModified: '2026-12-24', changeFrequency: 'weekly', priority: 0.9 },
    { url: `${baseUrl}/solar-net-metering-tamil-nadu`, lastModified: '2026-12-24', changeFrequency: 'weekly', priority: 0.9 },
    { url: `${baseUrl}/best-solar-company-chennai`, lastModified: '2026-12-24', changeFrequency: 'weekly', priority: 0.9 },
    { url: `${baseUrl}/rooftop-solar-chennai`, lastModified: '2026-12-24', changeFrequency: 'weekly', priority: 0.9 },
    { url: `${baseUrl}/solar-epc-chennai`, lastModified: '2026-12-24', changeFrequency: 'weekly', priority: 0.9 },
    { url: `${baseUrl}/100kw-solar-plant-cost`, lastModified: '2026-12-24', changeFrequency: 'weekly', priority: 0.85 },
    { url: `${baseUrl}/solar-company-near-me-chennai`, lastModified: '2026-12-24', changeFrequency: 'weekly', priority: 0.85 },
    { url: `${baseUrl}/solar-maintenance-chennai`, lastModified: '2026-12-24', changeFrequency: 'weekly', priority: 0.85 },
    { url: `${baseUrl}/projects`, lastModified: '2026-12-24', changeFrequency: 'weekly', priority: 0.9 },
    { url: `${baseUrl}/blog`, lastModified: '2026-12-24', changeFrequency: 'weekly', priority: 0.9 },
    { url: `${baseUrl}/faqs`, lastModified: '2026-12-24', changeFrequency: 'monthly', priority: 0.7 },
    { url: `${baseUrl}/contact`, lastModified: '2026-12-24', changeFrequency: 'monthly', priority: 0.7 },
    { url: `${baseUrl}/terms`, lastModified: '2026-12-24', changeFrequency: 'yearly', priority: 0.3 },
    { url: `${baseUrl}/privacy`, lastModified: '2026-12-24', changeFrequency: 'yearly', priority: 0.3 },
  ]

  // Dynamic blog article routes
  const blogRoutes = BLOG_POSTS.map((post) => ({
    url: `${baseUrl}/blog/${post.slug}`,
    lastModified: post.publishedAt || new Date().toISOString(),
    changeFrequency: 'monthly',
    priority: 0.8,
  }))

  // Dynamic project routes — each project gets its own indexed URL
  let projectRoutes = []
  try {
    const db = await readDb()
    if (Array.isArray(db.projects) && db.projects.length) {
      projectRoutes = db.projects.map((project) => ({
        url: `${baseUrl}/projects/${project.id}`,
        lastModified: project.updatedAt || project.createdAt || new Date().toISOString(),
        changeFrequency: 'monthly',
        priority: 0.8,
      }))
    }
  } catch {
    // Silently fall back to static-only sitemap
  }

  return [...staticRoutes, ...blogRoutes, ...projectRoutes]
}
