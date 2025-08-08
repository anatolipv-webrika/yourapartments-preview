'use client'
import React from 'react'
import Image from 'next/image'
import RichText from '@/components/RichText'
import Link from 'next/link'

import type { SectionBlock } from '@/payload-types'
import { GenericImage } from '@/components/Generic'
import { generateHref, LinkObject } from '@/utilities/generateHref'

export const ImageTextIcons: React.FC<SectionBlock> = (props) => {
  const icons = props?.components?.map((component, index) => {
    return (
      <div key={index} className="col-span-1 p-[10px] lg:p-[30px]">
        <Image
          key={index}
          src={
            typeof component?.media?.[0]?.file === 'object' && 'url' in component.media[0].file
              ? component.media[0].file.url || '/fallback-image.jpg'
              : '/fallback-image.jpg'
          }
          alt={
            typeof component?.media?.[0]?.file === 'object' && 'alt' in component.media[0].file
              ? component.media[0].file.alt || 'Icon Image'
              : 'Icon Image'
          }
          width={100}
          height={100}
          className="w-[43px] h-[43px] object-contain mb-[5px] lg:mb-5 mx-auto"
        />
        {!!component?.heading && (
          <RichText
            data={component?.heading}
            enableGutter={false}
            className="text-[18px] font-canela-regular text-center mt-2 landscape:mt-[unset]"
          />
        )}
      </div>
    )
  })

  const extraClassRef = props?.anchorLinkID ? `REF_${props.anchorLinkID}` : ''

  return (
    <section
      className={`${extraClassRef} my-[40px] xl:my-[80px] observe-me`}
      id={props.id as string}
    >
      <div
        className={`content_wrapper flex flex-col ${props?.reverseSectionColumns ? 'lg:flex-row-reverse' : 'lg:flex-row'} 
        items-center gap-[60px] lg:gap-20 xl:gap-[120px] relative z-[3]`}
      >
        <div className="basis-1/2  xl:basis-[60%]  self-stretch rounded-[8px] relative w-full flex items-center">
          {!!props?.links && props.links.length > 0 && (
            <Link
              href={generateHref(props?.links[0] as LinkObject)}
              className="absolute top-[-20px] right-[16px] bg-[#FEBD03] border-[#FEBD03] font-bold leading-[18px] uppercase rounded-[36px] border-[1px] px-[32px] py-4 text-[18px]"
            >
              {props?.links[0]?.link.label}
            </Link>
          )}
          <GenericImage
            src={
              typeof props?.media?.[0]?.file === 'object' && 'url' in props.media[0].file
                ? props.media[0].file.url || '/fallback-image.jpg'
                : '/fallback-image.jpg'
            }
            alt={
              typeof props?.media?.[0]?.file === 'object' && 'alt' in props.media[0].file
                ? props.media[0].file.alt || 'Section Image'
                : 'Section Image'
            }
            wrapperClassName="rounded-[8px] relative w-full h-full overflow-hidden min-h-[350px]"
            imageClassName="object-cover"
            fill={true}
            observe={true}
            priority={true}
          />
        </div>
        <header className="basis-1/2 xl:basis-[40%]  text-[#43382F] xl:pb-20">
          {!!props?.heading && (
            <RichText
              data={props?.heading}
              enableGutter={false}
              className="text-[32px] sm:text-[40px] lg:text-[48px] font-canela-regular [&>h2>br]:hidden lg:[&>h2>br]:block portrait:text-center landscape:text-left"
            />
          )}
          {!!props?.description && (
            <RichText
              data={props?.description}
              enableGutter={false}
              className="my-4 sm:mt-5 lg:mt-6 xl:mt-[28px] 2xl:mt-[32px] text-[18px] portrait:text-center landscape:text-left text-primaryText/80"
            />
          )}
        </header>
      </div>
      <div className="bg-[#AACBB4] py-[30px] md:pt-[90px] md:pb-[65px] xl:translate-y-[-50px] relative z-[2]">
        <div className="content_wrapper gap-8 landscape:gap-[unset] grid grid-cols-1 lg:grid-cols-4">
          {icons}
        </div>
      </div>
    </section>
  )
}
