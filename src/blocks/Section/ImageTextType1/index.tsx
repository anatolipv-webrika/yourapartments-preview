'use client'
import React from 'react'

import type { Media, SectionBlock } from '@/payload-types'
import RichText from '@/components/RichText'
import { GenericImage } from '@/components/Generic'
import Link from 'next/link'
import { generateHref, LinkObject } from '@/utilities/generateHref'

export const ImageTextType1: React.FC<SectionBlock> = (props) => {
  const file = props?.media?.[0]?.file as Media
  const listing = props?.links?.map((link, i) => {
    return (
      <li
        key={i}
        data-after={i + 1}
        className="mb-[5px] flex pl-8 relative before:absolute gap-1 before:content-[''] before:size-[17px] before:top-[3px] before:left-[5px] before:rounded-[3px] before:border-[1px] before:border-[#BF7160] lg:before:border-white before:rotate-[45deg]
        after:content-[attr(data-after)] after:absolute after:top-1/2 after:left-[10px] after:-translate-y-1/2 after:leading-[1] after:text-[12px] after:text-[#BF7160] lg:after:text-[#43382F]"
      >
        <Link
          className="text-[#007bff] hover:underline font-bold"
          href={generateHref(link as LinkObject)}
        >
          {link?.link?.label || ''}
        </Link>
      </li>
    )
  })

  const extraClassRef = props?.anchorLinkID ? `REF_${props.anchorLinkID}` : ''

  return (
    <section
      className={`${extraClassRef} content_wrapper pb-[48px] md:landscape:pb-[350px] lg:landscape:pb-[300px] xl:landscape:pb-[250px] 2xl:landscape:pb-[200px]`}
    >
      <div className="flex flex-col lg:flex-row-reverse relative flex-end">
        <div className="w-full lg:w-[66%] relative">
          {file?.url && (
            <GenericImage
              src={file?.url || ''}
              alt={file?.alt || ''}
              fill={true}
              wrapperClassName="w-full h-full overflow-hidden  relative aspect-square xl:min-h-[550px] xl:aspect-[8.5/7] rounded-[12px]"
              imageClassName="w-full h-full object-cover"
              sizes="(max-width: 768px) 100vw (max-width: 1200px) 66vw"
            />
          )}
        </div>
        <div
          className="w-full md:w-[41%] lg:w-[50%] rounded-[8px] lg:bg-[#F0C7BD] lg:absolute lg:top-[100px] lg:left-0
        px-0 p-8 lg:px-[48px] lg:py-[80px] xl:px-[52px] xl:py-[88px] 2xl:px-[56px] 2xl:py-[96px]"
        >
          {!!props?.heading && (
            <RichText
              data={props?.heading}
              className="font-canela-regular text-[24px] sm:text-[32px] px-0 lg:text-[48px] text-[#43382f]"
            />
          )}
          {!!props?.description && (
            <RichText
              data={props?.description}
              enableGutter={false}
              className="text-[18px] text-[#43382F] mt-4 lg:mt-6  xl:mt-10"
            />
          )}
          <ul className="mt-2">{listing}</ul>
        </div>
      </div>
    </section>
  )
}
