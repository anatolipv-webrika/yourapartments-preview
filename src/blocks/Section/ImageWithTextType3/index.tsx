'use client'
import React from 'react'

import type { Media, Page, SectionBlock } from '@/payload-types'
import { GenericImage } from '@/components/Generic'
import RichText from '@/components/RichText'

export const ImageWithTextType3: React.FC<SectionBlock> = (props) => {
  const { heading, media, description } = props

  const file = media?.[0]?.file as Media

  const extraClassRef = props?.anchorLinkID ? `REF_${props.anchorLinkID}` : ''

  return (
    <section className={`${extraClassRef} w-full py-[48px] flex content_wrapper`}>
      <div className="w-full max-w-[1110px] mx-auto flex">
        <div className="w-full rounded-[12px] relative overflow-hidden flex flex-col py-[60px] px-[40px] md:py-[130px] md:px-[100px]">
          <div className="z-[3] absolute inset-0 bg-[#43382F]/40"></div>
          <GenericImage
            alt={file?.alt || ''}
            src={file?.url || ''}
            fill={true}
            wrapperClassName="w-full h-full absolute z-[1] inset-0"
            imageClassName="w-full h-full object-cover"
            sizes="(max-width: 768px) 100vw"
          />

          {!!heading && (
            <div className="m-auto relative z-[4]">
              <RichText
                className="font-baysoir-regular text-[40px] leading-[35px] md:leading-[55px] md:text-[60px] text-white text-center"
                data={heading}
              />
              {!!description && (
                <RichText
                  className="font-canela-regular text-[30px] text-white leading-[38px] text-center max-w-[350px] xl:max-w-[750px] mx-auto
                  mt-3 md:mt-6 lg:mt-8 xl:mt-10"
                  data={description}
                />
              )}
            </div>
          )}
        </div>
      </div>
    </section>
  )
}
