'use client'
import React from 'react'
import RichText from '@/components/RichText'
import Image from 'next/image'
import type { Media, SectionBlock } from '@/payload-types'
import { GenericImage } from '@/components/Generic'

export const TextSectionType1: React.FC<SectionBlock> = (props) => {
  const file = props?.media?.[0]?.file as Media
  return (
    <section className="content_wrapper py-[48px] sm:py-[56px] md:py-[64px] lg:py-[72px] xl:py-[80px] 2xl:py-[96px]">
      {props?.media?.[0]?.file ? (
        <div className="mb-10 mx-auto w-fit">
          <GenericImage
            src={file?.url || ''}
            alt={file?.alt || 'Section Image'}
            fill={true}
            wrapperClassName="w-[150px] xl:w-[300px] aspect-square relative"
            imageClassName="w-full h-full object-contain"
          />
        </div>
      ) : null}
      <div className="text-center mx-auto">
        {!!props?.heading && (
          <RichText
            data={props?.heading}
            className="font-canela-regular text-[24px] sm:text-[32px] md:text-[40px] px-0 lg:text-[48px] text-[#43382f]"
          />
        )}
        {!!props?.description && (
          <RichText
            data={props?.description}
            enableGutter={false}
            className="font-calibre-regular text-[26px] text-[#43382F] opacity-75 mt-4 md:mt-6 lg:mt-8 xl:mt-10"
          />
        )}
      </div>
    </section>
  )
}
