'use client'
import React from 'react'

import type { SectionBlock } from '@/payload-types'
import RichText from '@/components/RichText'
import { TEXT_CLASSNAMES } from '@/components/Tokens/Text'

export const HeadingSection: React.FC<SectionBlock> = (props) => {
  return (
    <section className="w-full py-[40px] xl:py-[80px] relative flex">
      <div className="content_wrapper flex">
        {props?.heading && (
          <RichText
            data={props?.heading}
            className={`font-canela-regular ${TEXT_CLASSNAMES.heading_l_canela} text-center`}
          />
        )}
      </div>
    </section>
  )
}
