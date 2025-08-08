'use client'

import { getBlogsByFilters } from '@/actions'
import { useAppDispatch, useAppSelector } from '@/hooks/redux-hooks'
import { BlogPreviewCard } from '@/payload-types'
import {
  setBlogCards,
  setBlogCurrentPage,
  setIsBlogContentLoading,
  setTotalDocs,
} from '@/store/features/blogFilters'
import { usePathname, useSearchParams } from 'next/navigation'
import { PaginatedDocs } from 'payload'
import React, { useEffect } from 'react'
import GlobalLoader from '../Custom/GlobalLoader'

const BlogCardsWrapper = ({
  children,
  blogCards,
}: {
  children: React.ReactNode
  blogCards: PaginatedDocs<BlogPreviewCard>
}) => {
  const dispatch = useAppDispatch()
  const searchParams = useSearchParams()
  const pathname = usePathname()
  const isLoading = useAppSelector((state) => state.blogFilters.isBlogContentLoading)

  const getBlogCardsByLocationHandler = async (id: number) => {
    try {
      dispatch(setIsBlogContentLoading(true))
      const pathnameSplitted = pathname?.split('/')
      let pageToSet = pathnameSplitted?.[pathnameSplitted?.length - 1]
      //here need to check if pageToSet is a number
      const isNumber = Number.isInteger(Number(pageToSet))
      if (!isNumber) pageToSet = '1'
      const response = await getBlogsByFilters(id, Number(pageToSet))

      if (!response) return

      dispatch(setBlogCards(response.docs))
      dispatch(setTotalDocs(response.totalDocs))
      dispatch(setBlogCurrentPage(Number(pageToSet)))
    } catch (error) {
      console.error(error)
    } finally {
      dispatch(setIsBlogContentLoading(false))
    }
  }

  useEffect(() => {
    const locationFilter = searchParams.get('locationId')

    if (!locationFilter) {
      dispatch(setBlogCards(blogCards.docs))
      dispatch(setTotalDocs(blogCards.totalDocs))
      dispatch(setIsBlogContentLoading(false))
    } else {
      getBlogCardsByLocationHandler(Number(locationFilter))
    }
  }, [searchParams])

  return (
    <div className="min-h-screen">
      {isLoading ? (
        <div className="fixed inset-0 z-[50] min-h-screen bg-primaryCardGreen/20">
          <GlobalLoader color="#FFF" />
        </div>
      ) : (
        children
      )}
    </div>
  )
}

export default BlogCardsWrapper
