'use client'
import React from 'react'
import type { Media, SectionBlock } from '@/payload-types'
import RichText from '@/components/RichText'
import { GenericImage } from '@/components/Generic'
import RichTextWithUl from '@/components/Custom/RichTextWithUl'

export const FAQ: React.FC<SectionBlock> = (props) => {
  const [visibleQuestions, setVisibleQuestions] = React.useState<number[]>([])

  const questionHandleClick = (index: number) => {
    if (visibleQuestions.includes(index)) {
      setVisibleQuestions(visibleQuestions.filter((i) => i !== index))
    } else {
      setVisibleQuestions([...visibleQuestions, index])
    }
  }

  const questions = props?.components?.map((component, index) => {
    const isFirstElement = index === 0
    return (
      <div
        className={`py-6 cursor-pointer ${!isFirstElement ? 'border-t-[2px] border-t-[#F0EBE4]' : ''}`}
        key={index}
        onClick={() => questionHandleClick(index as number)}
      >
        <div
          className={`relative question-icon ${visibleQuestions.includes(index) ? 'after:rotate-45' : ''}`}
        >
          <RichText
            data={component?.heading as any}
            className="uppercase text-[16px] text-[#43382F] font-[calibre-semibold] px-0 pr-[32px] landscape:pr-[unset]"
          />
        </div>
        <div
          className={`grid overflow-hidden transition-[grid-template-rows] duration-300 ease-linear w-full
          ${visibleQuestions.includes(index) ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'}
          `}
        >
          <div className={`min-h-0`}>
            <RichTextWithUl
              description={component?.description as any}
              className="text-[16px] text-[#43382F] px-0 py-4 [&_a]:underline [&_a]:text-[#43382F]"
            />
          </div>
        </div>
      </div>
    )
  })

  const extraClassRef = props?.anchorLinkID ? `REF_${props.anchorLinkID}` : ''

  const media = props?.media?.[0]?.file as Media

  return (
    <section className={`bg-white ${extraClassRef}`}>
      <div className="py-[32px] sm:py-[36px] md:py-[40px] lg:py-[44px] xl:py-[48px] 2xl:py-[52px] content_wrapper w-full lg:max-w-[650px]">
        <div className="flex justify-between items-center mb-[24px] sm:mb-[32px] md:mb-[40px] lg:mb-[48px]">
          <div className="flex justify-center items-center">
            <RichText
              className="text-[24px] mx-0 sm:text-[32px] md:text-[40px] lg:text-[48px] font-canela-regular
             text-[#43382f] my-auto"
              data={props.heading as any} //TODO ANY
            />
          </div>
          {!!props?.media?.[0] && (
            <div className="flex justify-center items-center">
              <GenericImage
                src={media.url || ''}
                alt={media.alt || ''}
                fill
                wrapperClassName="w-[40px] aspect-square relative"
                imageClassName="w-full h-full object-contain"
              />
            </div>
          )}
        </div>
        <div>{questions}</div>
      </div>
    </section>
  )
}
