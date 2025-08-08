'use client'
import React from 'react'
import Link from 'next/link'

import type { Media, Page, SectionBlock } from '@/payload-types'
import { GenericImage } from '@/components/Generic'
import RichText from '@/components/RichText'
import { generateHref, LinkObject } from '@/utilities/generateHref'

export const ImageWithTextType2: React.FC<SectionBlock> = (props) => {
  const { heading, media, description, links } = props
  const file = media?.[0]?.file as Media

  return (
    <section className="w-full py-[48px]">
      <div className="w-full content_wrapper flex">
        <div className="w-full rounded-[12px] relative overflow-hidden min-h-[210px] xl:min-h-[427px] flex flex-col">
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
            <div
              className="h-full relative z-[4] flex lg:items-center p-[48px] flex-col lg:flex-row"
              style={{
                background: 'rgba(67, 56, 47, .66)',
              }}
            >
              <RichText
                className="font-canela-regular text-[24px] sm:text-[28px] md:text-[32px] lg:text-[36px] text-white lg:w-1/2 mb-4 sm:mb-8 lg:mb-0"
                data={heading}
              />
              <div className="lg:w-1/2">
                {!!description && (
                  <RichText
                    className="[&>h3]:font-canela-regular text-white text-[20px] sm:[&>h3]:text-[22px] md:[&>h3]:text-[24px] lg:[&>h3]:text-[24px] [&>h3]:mb-4"
                    data={description}
                    enableGutter={false}
                  />
                )}
                {!!links && links.length > 0 && (
                  <Link
                    className="text-[#FEBD03] border-[1px] border-[#FEBD03] w-fit
                     hover:bg-[rgba(254,189,3,0.05)] rounded-[36px] mt-4 md:mt-8  block 
                     px-10 md:px-[72px] py-3 uppercase text-[20px] transition-all duration-300 ease-in-out text-center"
                    href={generateHref(links?.[0] as LinkObject)}
                  >
                    {links?.[0]?.link?.label}
                  </Link>
                )}
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  )
}
