'use client'
import React from 'react'

import type { Media, SectionBlock } from '@/payload-types'
import RichText from '@/components/RichText'
import { GenericImage } from '@/components/Generic'
import { TEXT_CLASSNAMES } from '@/components/Tokens/Text'
import RichTextWithUl from '@/components/Custom/RichTextWithUl'
import { SerializedEditorState } from '@payloadcms/richtext-lexical/lexical'

export const InfoAndImage: React.FC<SectionBlock> = (props) => {
  const media = props?.media?.[0]?.file as Media

  const extraClassRef = props?.anchorLinkID ? `REF_${props.anchorLinkID}` : ''

  return (
    <section
      id={props.id as string}
      className={`${extraClassRef} w-full py-[40px] xl:py-[80px] relative flex flex-col observe-me`}
    >
      {props.extraText && (
        <RichText
          className="font-baysoir-regular text-[40px] xl:text-[60px] text-center text-primaryText mb-8 xl:mb-[60px]"
          data={props.extraText}
        />
      )}
      <div className="content_wrapper flex flex-col xl:flex-row gap-10 xl:gap-0 xl:justify-between">
        <div className="flex flex-col gap-10 w-full xl:pr-10">
          {props?.heading && (
            <RichText
              data={props?.heading}
              className={`font-canela-regular ${TEXT_CLASSNAMES.heading_l_canela} text-primaryText text-center xl:text-left`}
            />
          )}

          {props?.description && (
            <RichTextWithUl
              description={props.description}
              className="font-calibre-regular text-[18px] text-primaryText text-center xl:text-left"
            />
          )}
        </div>

        <div className="w-full xl:max-w-[60%]">
          <GenericImage
            src={media?.url || ''}
            alt={media?.alt || ''}
            fill={true}
            wrapperClassName="w-full h-full min-h-[500px] aspect-[7/5] rounded-[12px] overflow-hidden relative"
            imageClassName="w-full h-full object-cover"
            sizes="(max-width: 768px) 100vw"
            observe={true}
          />
        </div>
      </div>
    </section>
  )
}
