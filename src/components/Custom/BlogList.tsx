'use client'

import { SliderType1 } from '@/blocks/Section/SliderType1'
import { useAppSelector } from '@/hooks/redux-hooks'
import { SectionBlock } from '@/payload-types'
import React from 'react'

const BlogList = () => {
  const filteredCards = useAppSelector((state) => state.blogFilters.filteredCards)

  const cardContent = filteredCards.map((doc) => {
    return <SliderType1 key={doc.id} {...(doc as unknown as SectionBlock)} />
  })

  return <div className="w-full content_wrapper_mobile-full flex flex-col">{cardContent}</div>
}

export default BlogList
