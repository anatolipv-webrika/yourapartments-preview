'use client'
import { FlowerIcon } from '@/icons/iconsGeneral2'
import React from 'react'
import { RichTextWithUl } from '../Custom'

interface IFaqSection {
  title?: string | null
  questions?:
    | {
        question?: string | null
        answer?: {
          root: {
            type: string
            children: {
              type: string
              version: number
              [k: string]: unknown
            }[]
            direction: ('ltr' | 'rtl') | null
            format: 'left' | 'start' | 'center' | 'right' | 'end' | 'justify' | ''
            indent: number
            version: number
          }
          [k: string]: unknown
        } | null
        id?: string | null
      }[]
    | null
}

const FAQSection = (props: IFaqSection) => {
  const [visibleQuestions, setVisibleQuestions] = React.useState<number[]>([])

  const questionHandleClick = (index: number) => {
    if (visibleQuestions.includes(index)) {
      setVisibleQuestions(visibleQuestions.filter((i) => i !== index))
    } else {
      setVisibleQuestions([...visibleQuestions, index])
    }
  }
  const questionsList = props.questions?.map((question, index) => {
    return (
      <li
        className={`py-6 cursor-pointer border-t-[2px] border-t-[#F0EBE4]' : ''}`}
        key={index}
        onClick={() => questionHandleClick(index as number)}
      >
        <div
          className={`relative question-icon ${visibleQuestions.includes(index) ? 'after:rotate-45' : ''}`}
        >
          <p className="uppercase text-[16px] text-[#43382F] font-[calibre-semibold] px-0 pr-[32px] landscape:pr-[unset]">
            {question.question}
          </p>
        </div>

        <div
          className={`grid overflow-hidden transition-[grid-template-rows] duration-300 ease-linear w-full
          ${visibleQuestions.includes(index) ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'}
          `}
        >
          <div className={`min-h-0`}>
            <RichTextWithUl
              description={question?.answer as any}
              className="text-[16px] text-[#43382F] px-0 py-4 [&_a]:underline [&_a]:text-[#43382F]"
            />
          </div>
        </div>
      </li>
    )
  })
  return (
    <section
      data-anchor="faq"
      data-label="FAQs"
      className={`anchor_section scroll-mt-[95px] bg-primaryCream rounded-[8px] p-[24px] flex flex-col gap-[24px]`}
    >
      <div className="flex justify-between items-center">
        <h2 className="font-canela-medium text-[24px] leading-[29px] xl:text-[30px] xl:leading-[42px] text-primaryText">
          {props.title}
        </h2>

        <FlowerIcon styleClass="size-[35px] xl:size-[48px]" />
      </div>

      <ul className="">{questionsList}</ul>
    </section>
  )
}

export default FAQSection
