import { MetadataRoute } from 'next'

const BASE_URL = 'https://www.casecompass.io'

function entry(
  path: string,
  opts: { changeFrequency?: MetadataRoute.Sitemap[number]['changeFrequency']; priority?: number } = {},
): MetadataRoute.Sitemap[number] {
  const { changeFrequency = 'monthly', priority = 0.8 } = opts
  return {
    url: `${BASE_URL}${path}`,
    changeFrequency,
    priority,
  }
}

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    // Core
    entry('/', { changeFrequency: 'weekly', priority: 1 }),
    entry('/about', { changeFrequency: 'monthly', priority: 0.85 }),

    // Flagship products
    entry('/intakeos', { changeFrequency: 'weekly', priority: 0.98 }),
    entry('/intakeos/rebrand', { changeFrequency: 'monthly', priority: 0.85 }),
    entry('/torvana', { changeFrequency: 'weekly', priority: 0.98 }),
    entry('/torvana/imaging-centers'),
    entry('/torvana/orthopedics'),
    entry('/torvana/surgery-centers'),
    entry('/torvana/pain-management'),
    entry('/dwellex/eviction-attorneys'),
    entry('/dwellex/property-managers'),
    entry('/dwellex', { changeFrequency: 'weekly', priority: 0.98 }),

    // Intake software comparisons
    entry('/compare/intakeos-vs-lead-docket'),
    entry('/compare/intakeos-vs-lawmatics'),

    // Solutions
    entry('/solutions/waypoint', { changeFrequency: 'weekly', priority: 0.95 }),
    entry('/solutions/agent-platform', { changeFrequency: 'weekly', priority: 0.92 }),
    entry('/solutions/referrals', { changeFrequency: 'monthly', priority: 0.9 }),
    entry('/solutions/esign', { changeFrequency: 'monthly', priority: 0.9 }),
    entry('/solutions/mass-torts', { changeFrequency: 'monthly', priority: 0.9 }),
    entry('/solutions/workers-comp', { changeFrequency: 'monthly', priority: 0.85 }),

    // Integrations & connectors
    entry('/integrations', { changeFrequency: 'monthly', priority: 0.85 }),
    entry('/connectors/claude', { changeFrequency: 'monthly', priority: 0.75 }),

    // High-intent landing pages
    entry('/lp/mdl-intake', { changeFrequency: 'monthly', priority: 0.92 }),
    entry('/lp/social-media', { changeFrequency: 'monthly', priority: 0.88 }),
    entry('/lp/hair-relaxer', { changeFrequency: 'monthly', priority: 0.88 }),
    entry('/lp/roblox', { changeFrequency: 'monthly', priority: 0.82 }),

    // Trust / content
    entry('/security', { changeFrequency: 'monthly', priority: 0.7 }),
    entry('/changelog', { changeFrequency: 'weekly', priority: 0.55 }),
    entry('/privacy', { changeFrequency: 'yearly', priority: 0.35 }),
  ]
}
