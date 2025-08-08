'use client'

import { useAppSelector } from '@/hooks/redux-hooks'
import React from 'react'

const BookingContentWrapper = ({ children }: { children: React.ReactNode }) => {
  const activeView = useAppSelector((state) => state.searchResult.activeView)

  return (
    <article
      className={`w-full flex flex-col transition-[max-width] duration-300 ease-linear ${
        activeView === 'map'
          ? 'max-w-[0%] opacity-0'
          : 'xl:max-w-[62%] 2xl:max-w-[55%] opacity-100 py-10 px-6'
      }`}
    >
      {children}
    </article>
  )
}

export default BookingContentWrapper
