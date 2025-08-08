'use client'
import React, { useEffect } from 'react'

import type { SectionBlock } from '@/payload-types'
import { BookingFilterCard } from '@/blocks/Component/BookingFilterCard'
import Filters from './Filters'
import { useAppDispatch, useAppSelector } from '@/hooks/redux-hooks'
import { setFilteredCardsIds } from '@/store/features/filters'

export const BookingFiltersSection: React.FC<SectionBlock> = (props) => {
  const dispatch = useAppDispatch()

  const filteredIds = useAppSelector((state) => state.filters.filteredCardsIds)

  useEffect(() => {
    const allIds = props?.components?.map((component) => component?.id)
    dispatch(setFilteredCardsIds(allIds))
  }, [dispatch])

  const componentsContent = props?.components
    ?.filter((component) => {
      return filteredIds.includes(component?.id as string)
    })
    .map((component, i) => {
      return <BookingFilterCard key={component?.id} {...component} index={i} />
    })

  return (
    <section
      id={props?.id as string}
      className="observe-me w-full py-[40px] xl:py-[80px] relative flex flex-col"
    >
      <div className="content_wrapper_mobile-full flex flex-col gap-[52px]">
        <Filters {...props} />

        <ul className="w-full flex flex-col gap-[52px]">{componentsContent}</ul>
      </div>
    </section>
  )
}
