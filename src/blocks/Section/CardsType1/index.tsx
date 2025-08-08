'use client'
import React from 'react'

import type { Media, SectionBlock } from '@/payload-types'
import RichText from '@/components/RichText'
import { GenericImage } from '@/components/Generic'
import { TEXT_CLASSNAMES } from '@/components/Tokens/Text'
import { CMSLink } from '@/components/Link'

export const CardsType1: React.FC<SectionBlock> = (props) => {
  const componentsContent = props?.components?.map((component, i) => {
    const file = component?.media?.[0]?.file as Media

    return (
      <li key={component?.id} className="w-full flex flex-col relative">
        <div className="absolute bottom-[-28px] left-0 right-0 z-[-1] bg-primaryOrange h-[75%]"></div>
        <div className="content_wrapper w-full flex flex-col relative h-full">
          {file?.url && (
            <GenericImage
              src={file?.url || ''}
              alt={file?.alt || ''}
              fill={true}
              wrapperClassName="w-full rounded-[12px] overflow-hidden mb-4 md:mb-10 relative h-[415px]"
              imageClassName="w-full h-full object-cover"
              sizes="(max-width: 768px) 100vw (max-width: 1200px) 50vw, 33vw"
              observe={true}
            />
          )}

          {component?.heading && (
            <div className="w-full">
              <RichText
                className="font-canela-regular text-[30px] text-[#43382f] text-center"
                data={component?.heading}
              />
            </div>
          )}

          {component?.description && (
            <div className="w-full">
              <RichText
                className="font-calibre-regular text-base text-[#43382f] text-center my-4 md:my-6"
                data={component?.description}
              />
            </div>
          )}

          {component.links && (
            <div className="w-full flex justify-center">
              {(component?.links || []).map(({ link }, i) => {
                return <CMSLink key={i} {...link} appearance={'linkWhite'} />
              })}
            </div>
          )}
        </div>
      </li>
    )
  })

  return (
    <section
      id={props.id as string}
      className="w-full min-h-screen relative py-[40px] xl:py-[80px] observe-me"
    >
      <div className="absolute inset-0 z-[1] flex-col items-stretch hidden lg:flex">
        <div className="bg-transparent flex-1"></div>
        <div className="bg-primaryOrange flex-1"></div>
      </div>

      {props?.extraText && (
        <div className="w-full relative z-[2]">
          <RichText
            className={`font-baysoir-regular ${TEXT_CLASSNAMES.heading_l_baysoir} text-[#43382f] text-center md:text-left`}
            data={props.extraText}
          />
        </div>
      )}

      {!!props?.components?.length && (
        <ul className="w-full max-w-[1280px] grid grid-cols-1 xl:grid-cols-3 gap-[72px] md:gap-[100px] xl:gap-[32px] relative z-[3] mt-[48px] mx-auto">
          {componentsContent}
        </ul>
      )}
    </section>
  )
}
