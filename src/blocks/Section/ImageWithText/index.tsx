'use client'
import React from 'react'

import type { Media, SectionBlock } from '@/payload-types'
import { GenericImage } from '@/components/Generic'
import RichText from '@/components/RichText'

export const ImageWithText: React.FC<SectionBlock> = (props) => {
  const { heading, media, description } = props

  const file = media?.[0]?.file as Media

  return (
    <section
      id={props.id as string}
      className="w-full py-[40px] xl:py-[80px] flex max-w-[1110px] mx-auto"
    >
      <div className="w-full content_wrapper flex">
        <div className="w-full rounded-[12px] relative overflow-hidden min-h-[240px] xl:min-h-[427px] flex flex-col py-[40px] md:py-[unset]">
          <div className="z-[3] absolute inset-0 bg-black/40"></div>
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
                className="font-canela-regular text-[24px] text-white xl:text-[48px] text-center px-8 text-pretty"
                data={heading}
              />
              {!!description && (
                <RichText
                  className="font-canela-regular text-[24px] 
                  text-white leading-[38px] xl:text-[30px] text-center max-w-[60%] md:max-w-[750px] mx-auto mt-6 md:mt-10 opacity-75"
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
