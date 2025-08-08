'use client'
import React from 'react'

import type { Media, Page, SectionBlock } from '@/payload-types'
import { GenericImage } from '@/components/Generic'
import RichText from '@/components/RichText'

export const CardsType2: React.FC<SectionBlock> = (props) => {
  const componentsContent = props?.components?.map((component, i) => {
    const file = component?.media?.[0]?.file as Media

    return (
      <li key={component?.id} className="w-full flex flex-col px-4 md:px-[30px]">
        {file?.url && (
          <GenericImage
            src={file?.url || ''}
            alt={file?.alt || ''}
            fill={true}
            wrapperClassName="w-full overflow-hidden mb-4 relative h-[100px]"
            imageClassName="w-full h-full object-contain"
            sizes="(max-width: 768px) 100vw (max-width: 1200px) 50vw, 33vw"
            unoptimized={true}
          />
        )}

        {component?.heading && (
          <div className="w-full">
            <RichText
              className="font-canela-regular text-[18px] text-[#43382f] text-center"
              data={component?.heading}
            />
          </div>
        )}

        {component?.description && (
          <div className="w-full">
            <RichText
              className="font-calibre-regular text-base text-[#43382f] text-center mt-6"
              data={component?.description}
            />
          </div>
        )}
      </li>
    )
  })

  const border = !props?.backgroundColorHex ? 'border-[1px] border-black' : ''

  const extraClassRef = props?.anchorLinkID ? `REF_${props.anchorLinkID}` : ''

  return (
    <section className="w-full py-[40px] xl:py-[80px] fle">
      <div
        className={`${extraClassRef} content_wrapper py-[60px] px-2 md:px-[30px] flex flex-col gap-8 ${border} rounded-[12px]`}
        style={{ backgroundColor: props?.backgroundColorHex || '#FFFFFF00' }}
      >
        {props?.heading && (
          <div className="w-full relative z-[2] max-w-[90%] mx-auto">
            <RichText
              className="font-canela-regular text-[40px] leading-[120%] text-[#43382f] text-center"
              data={props.heading}
              enableGutter={false}
            />
          </div>
        )}
        {!!props?.components?.length && (
          <ul className="w-full content_wrapper grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-[32px] relative z-[3]">
            {componentsContent}
          </ul>
        )}
      </div>
    </section>
  )
}
