import type { Metadata } from 'next/types'

import { PageRange } from '@/components/PageRange'
import { Pagination } from '@/components/Pagination'
import configPromise from '@payload-config'
import { getPayload } from 'payload'
import React, { Suspense } from 'react'
import { notFound } from 'next/navigation'
import { BlogHero } from '@/heros/BlogHero'
import { BlogFilters } from '@/components/Custom'
import { BlogCardsWrapper } from '@/components/Wrappers'
import BlogList from '@/components/Custom/BlogList'

export const revalidate = 600

type Args = {
  params: Promise<{
    pageNumber: string
  }>
}

export default async function Page({ params: paramsPromise }: Args) {
  const { pageNumber } = await paramsPromise
  const payload = await getPayload({ config: configPromise })

  const media = await payload.findByID({
    collection: 'media',
    id: 314,
    overrideAccess: false,
    depth: 0,
  })

  const sanitizedPageNumber = Number(pageNumber)

  if (!Number.isInteger(sanitizedPageNumber)) notFound()

  const blogCards = await payload.find({
    collection: 'blog-preview-cards',
    depth: 1,
    limit: 10,
    page: sanitizedPageNumber,
  })

  const parentLocations = await payload.find({
    collection: 'locations',
    depth: 1,
    limit: 100,
  })

  return (
    <div className="w-full">
      <BlogHero media={media} />

      <Suspense>
        <BlogCardsWrapper blogCards={blogCards}>
          <Suspense>
            <BlogFilters filterByLocations={Array.from(parentLocations.docs)} />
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

export async function generateMetadata({ params: paramsPromise }: Args): Promise<Metadata> {
  const { pageNumber } = await paramsPromise
  return {
    title: `Your Apartments | Blog | ${pageNumber || ''}`,
  }
}

export async function generateStaticParams() {
  const payload = await getPayload({ config: configPromise })
  const { totalDocs } = await payload.count({
    collection: 'blog-preview-cards',
  })

  const totalPages = Math.ceil(totalDocs / 10)

  const pages: { pageNumber: string }[] = []

  for (let i = 1; i <= totalPages; i++) {
    pages.push({ pageNumber: String(i) })
  }

  return pages
}
