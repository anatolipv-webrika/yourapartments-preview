'use client'
import React from 'react'

import type { Media, SectionBlock } from '@/payload-types'
import RichText from '@/components/RichText'
import RichTextWithUl from '@/components/Custom/RichTextWithUl'
import { TEXT_CLASSNAMES } from '@/components/Tokens/Text'

export const TextSection: React.FC<SectionBlock> = (props) => {
  const extraClassRef = props?.anchorLinkID ? `REF_${props.anchorLinkID}` : ''

  return (
    <section
      id={props.id as string}
      className={`${extraClassRef} w-full py-[40px] xl:py-[80px] relative flex flex-col observe-me`}
    >
      <div className="content_wrapper flex flex-col xl:flex-row gap-10 xl:gap-0 xl:justify-between">
        <div className="flex flex-col gap-10">
          {props?.heading && (
            <RichText
              className={`${TEXT_CLASSNAMES.heading_l_canela} text-center text-primaryText`}
              data={props.heading}
            />
          )}

          {props?.description && (
            <RichTextWithUl
              description={props.description}
              className="font-calibre-regular 
              text-[18px] text-primaryText  [&>ol]:!list-inside [&>ol]:!list-decimal [&>ol]:!pl-6 [&>h4]:text-[24px] [&>h4]:font-canela-bold [&>h4]:text-primaryText [&>h4]:mb-2"
            />
          )}
        </div>
      </div>
    </section>
  )
}
