import { getServerSideSitemap } from 'next-sitemap'
import { getPayload } from 'payload'
import config from '@payload-config'
import { unstable_cache } from 'next/cache'
import { Location } from '@/payload-types'

const getPropertiesSitemap = unstable_cache(
  async () => {
    const payload = await getPayload({ config })
    const SITE_URL =
      process.env.NEXT_PUBLIC_SERVER_URL ||
      process.env.VERCEL_PROJECT_PRODUCTION_URL ||
      'https://www.yourapartment.com/'

    const results = await payload.find({
      collection: 'properties',
      overrideAccess: false,
      draft: false,
      depth: 1,
      limit: 1000,
      pagination: false,
      where: {
        _status: {
          equals: 'published',
        },
      },
      select: {
        slug: true,
        updatedAt: true,
        locationParent: true,
      },
    })

    const dateFallback = new Date().toISOString()

    const sitemap = results.docs
      ? results.docs
          .filter((property) => Boolean(property?.slug))
          .map((property) => {
            const parent = property.locationParent as Location
            return {
              loc: `${SITE_URL}/locations/${parent?.slug}/${property?.slug}`,
              lastmod: property.updatedAt || dateFallback,
            }
          })
      : []

    return sitemap
  },
  ['properties-sitemap'],
  {
    tags: ['properties-sitemap'],
  },
)

export async function GET() {
  const sitemap = await getPropertiesSitemap()

  return getServerSideSitemap(sitemap)
}
