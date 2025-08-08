'use client'
import React, { useEffect, useState } from 'react'

import { ArrowUpIcon } from 'lucide-react'

const isBrowser = typeof window !== 'undefined'

const ScrollToTop = () => {
  const [isHydrated, setIsHydrated] = useState(false)

  useEffect(() => {
    setIsHydrated(true)
  })

  if (!isHydrated) {
    return null
  }

  return (
    <button
      className="absolute top-[-62px] right-[16px] w-[52px] aspect-square flex justify-center items-center z-[3] bg-primaryYellow rounded-[16px] rotate-[45deg]"
      onClick={() => {
        if (isBrowser) window.scrollTo({ top: 0, behavior: 'smooth' })
      }}
    >
      <div className="rotate-[-45deg]">
        <ArrowUpIcon />
      </div>
    </button>
  )
}

export default ScrollToTop
