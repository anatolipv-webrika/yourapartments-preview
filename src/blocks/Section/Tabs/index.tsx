'use client'
import React from 'react'

import type { SectionBlock } from '@/payload-types'

export const Tabs: React.FC<SectionBlock> = (props) => {
  const content = props?.links?.map((link, index) => {
    return (
      <button
        className="text-[18px] hover:text-[#F29D7E] font-canela-medium text-primaryText"
        key={index}
        onClick={() => {
          if (link?.link?.url === '#getInTouch') {
            const element = document.querySelector('.REF_FORM')

            if (!element) return

            element.classList.add('scroll-mt-20')

            element?.scrollIntoView({ behavior: 'smooth', block: 'start' })

            return
          }

          const targetString =
            link?.link?.url?.[0] === '#'
              ? `.REF_${link?.link?.url?.slice(1)}`
              : `.REF_${link?.link?.url}`

          const target = document?.querySelector(targetString)

          if (target) {
            target.classList.add('scroll-mt-20')

            target.scrollIntoView({ behavior: 'smooth', block: 'start' })
          }
        }}
      >
        {link?.link?.label}
      </button>
    )
  })
  return (
    <section
      id={props.id as string}
      className="hidden md:flex justify-center gap-[60px] items-center border-y-[#C1AE9D] border-y-[1px] py-6 max-w-[1320px] w-[calc(100%-128px)] mx-auto my-[44px]"
    >
      {content}
    </section>
  )
}
