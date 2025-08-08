import type { Metadata } from 'next/types'

import { Pagination } from '@/components/Pagination'
import configPromise from '@payload-config'
import { getPayload } from 'payload'
import React, { Suspense } from 'react'
import { BlogHero } from '@/heros/BlogHero'
import { PageRange } from '@/components/PageRange'
import { BlogFilters } from '@/components/Custom'
import { Location } from '@/payload-types'
import { BlogCardsWrapper } from '@/components/Wrappers'
import BlogList from '@/components/Custom/BlogList'

export const dynamic = 'force-static'
export const revalidate = 600

export default async function Page() {
  const payload = await getPayload({ config: configPromise })

  const media = await payload.findByID({
    collection: 'media',
    id: 314,
    overrideAccess: false,
    depth: 0,
  })

  const blogCards = await payload.find({
    collection: 'blog-preview-cards',
    depth: 1,
    limit: 10,
  })

  //make set of parent locations
  // const parentLocations = new Set(blogCards.docs.map((doc) => doc.parentLocation))
  const parentLocations = await payload.find({
    collection: 'locations',
    limit: 100,
    draft: false,
    select: {
      title: true,
      meta: true,
    },
    where: {
      _status: {
        equals: 'published',
      },
      parent: {
        equals: null,
      },
    },
  })

  return (
    <div className="w-full">
      <BlogHero media={media} />
      <Suspense>
        <BlogCardsWrapper blogCards={blogCards}>
          <Suspense>
            <BlogFilters filterByLocations={parentLocations.docs as Location[]} />
          </Suspense>

          <div className="content_wrapper mb-8">
            <PageRange collection="blog" limit={10} />
          </div>

          <BlogList />

          <div className="content_wrapper">
            {blogCards.totalPages > 1 && blogCards.page && (
              <Suspense>
                <Pagination />
              </Suspense>
            )}
          </div>
        </BlogCardsWrapper>
      </Suspense>
    </div>
  )
}

export function generateMetadata(): Metadata {
  return {
    title: `Your Apartment Blog`,
  }
}
