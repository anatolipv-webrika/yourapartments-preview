'use client'
import React from 'react'
import RichText from '@/components/RichText'

import type { SectionBlock } from '@/payload-types'
import MapComponent from '@/components/Custom/Map'
import ImageReveal from '@/components/Custom/ImageReveal'

export const MapSectionType1: React.FC<SectionBlock> = (props) => {
  const extraClassRef = props?.anchorLinkID ? `REF_${props.anchorLinkID}` : ''

  return (
    <section
      id={props.id as string}
      className={`${extraClassRef} content_wrapper py-[32px] sm:py-[36px] md:py-[40px] lg:py-[44px] xl:py-[48px] 2xl:py-[52px] observe-me`}
    >
      <div className="flex flex-col md:flex-row-reverse relative justify-end">
        <div className=" w-full md:w-[66%] relative h-[70vw] md:h-full md:absolute md:top-0 md:right-0 z-1 overflow-hidden">
          <ImageReveal />
          <MapComponent
            className="w-full h-full"
            location={props?.extraText ? props.extraText : ''}
          />
        </div>
        <div
          className="w-full md:w-[41%] rounded-[8px] bg-[#597461] text-white
       py-[32px] sm:py-[48px] md:py-[64px] lg:py-[80px] xl:py-[82px] px-[32px] z-2 relative md:my-[100px]"
        >
          {!!props?.heading && (
            <RichText data={props?.heading} className="text-[40px] font-canela-regular mb-4 px-0" />
          )}
          {!!props?.description && (
            <RichText
              data={props?.description}
              className="[&>h3]:text-[20px] [&>h3]:font-bold [&>h3]:font-calibre-semibold [&>p>a]:underline px-0"
            />
          )}
        </div>
      </div>
    </section>
  )
}
