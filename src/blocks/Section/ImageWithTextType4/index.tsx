'use client'
import React from 'react'
import Link from 'next/link'

import type { Media, Page, SectionBlock } from '@/payload-types'
import { GenericImage } from '@/components/Generic'
import RichText from '@/components/RichText'
import { generateHref, LinkObject } from '@/utilities/generateHref'
import { buttonVariants } from '@/components/ui/button'

export const ImageWithTextType4: React.FC<SectionBlock> = (props) => {
  const { heading, media, description, links } = props
  const file = media?.[0]?.file as Media

  const extraClassRef = props?.anchorLinkID ? `REF_${props.anchorLinkID}` : ''

  return (
    <section className={`${extraClassRef} w-full py-[40px] xl:py-[80px]`}>
      <div className="w-full content_wrapper flex">
        <div className="w-full rounded-[12px] relative overflow-hidden flex flex-col p-10">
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
            <div className="h-full relative z-[4] flex flex-col lg:flex-row ">
              <RichText
                className="font-canela-bold text-center md:text-left  text-[24px] sm:text-[28px] 
                md:text-[32px] lg:text-[36px] text-white lg:w-1/2 mb-4 sm:mb-8 lg:mb-0 xl:pr-3"
                data={heading}
              />
              <div className="lg:w-1/2">
                {!!description && (
                  <RichText
                    className="[&>h3]:font-canela-regular text-white text-[20px] sm:[&>h3]:text-[22px] md:[&>h3]:text-[24px] lg:[&>h3]:text-[24px] [&>h3]:mb-4"
                    data={description}
                  />
                )}
                {!!links && links.length > 0 && (
                  <div className="w-full flex justify-center md:justify-start items-center mt-8">
                    <Link
                      href={generateHref(links?.[0] as LinkObject)}
                      className={buttonVariants({
                        variant: 'linkWhite',
                        size: 'default',
                      })}
                    >
                      {links?.[0]?.link?.label}
                    </Link>
                  </div>
                )}
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  )
}
