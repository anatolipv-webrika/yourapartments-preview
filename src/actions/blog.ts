// need to make server action that takes filtered blogs
'use server'

import { getPayload, PaginatedDocs } from 'payload'
import configPromise from '@payload-config'
import { BlogPreviewCard } from '@/payload-types'

type ResponseType = {
  docs: PaginatedDocs<BlogPreviewCard>['docs']
  totalDocs: number
}

export async function getBlogsByFilters(filterId: number, page: number): Promise<ResponseType> {
  try {
    const payload = await getPayload({ config: configPromise })

    const blogCards = await payload.find({
      collection: 'blog-preview-cards',
      depth: 1,
      limit: 10,
      page: page,
      where: {
        parentLocation: {
          equals: filterId,
        },
      },
    })

    return {
      docs: blogCards.docs,
      totalDocs: blogCards.totalDocs,
    }
  } catch (error) {
    console.error(error)
    return {
      docs: [],
      totalDocs: 0,
    }
  }
}
