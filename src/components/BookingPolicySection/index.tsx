'use client'
import React, { useEffect, useState } from 'react'
import { GenericImage } from '../Generic'
import {
  BackArrowIcon,
  CloseModalIcon,
  DogIcon,
  GuestsIcon,
  HandsKeyIcon,
  NoSmokingIcon,
} from '@/icons/iconsGeneral2'
import RichText from '../RichText'

interface IBookingPolicySection {
  title?: string | null
  highlights?:
    | {
        title?: string | null
        icon?: ('checkInOut' | 'guests' | 'noSmoking' | 'pets') | null
        id?: string | null
      }[]
    | null
  content?: {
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
}
const BookingPolicySection = (props: IBookingPolicySection) => {
  const [isModalOpen, setIsModalOpen] = useState(false)

  const openModal = () => {
    setIsModalOpen(true)
  }

  const closeModal = () => {
    setIsModalOpen(false)
  }

  const iconMapper = {
    checkInOut: <HandsKeyIcon color="#43382F" styleClass="size-[20px] xl:size-[32px]" />,
    guests: <GuestsIcon styleClass="size-[20px] xl:size-[32px]" />,
    noSmoking: <NoSmokingIcon styleClass="size-[20px] xl:size-[32px]" />,
    pets: <DogIcon styleClass="size-[20px] xl:size-[32px]" />,
  }

  const highlightsListContent = props.highlights?.map((item, index) => {
    return (
      <li
        key={`bp-h-i-${index}`}
        className="flex flex-row xl:flex-col gap-[16px] xl:gap-[10px] items-center w-full xl:w-[130px]"
      >
        <div className="bg-[#d3e1e6] flex items-center justify-center rounded-[4px] xl:rounded-[16px] p-[6px] xl:p-[13px] w-fit xl:rotate-[45deg] xl:[&_svg]:rotate-[-45deg]">
          {iconMapper[item.icon as 'checkInOut' | 'guests' | 'noSmoking' | 'pets']}
        </div>

        <p className="font-calibre-regular text-primaryText text-[18px] leading-[100%] text-center">
          {item.title}
        </p>
      </li>
    )
  })

  useEffect(() => {
    if (isModalOpen) {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = ''
    }
  }, [isModalOpen])

  return (
    <section
      data-anchor="booking-policy"
      data-label="Booking Policy"
      className="anchor_section scroll-mt-[95px] relative rounded-[8px]  p-[24px] flex flex-col gap-[24px]"
    >
      <GenericImage
        src="/images/bg-dusty_biege.png"
        alt="background"
        fill
        wrapperClassName="absolute inset-0 object-cover rounded-[8px] overflow-hidden"
      />

      <h2 className="relative font-canela-medium text-[24px] xl:text-[30px] leading-[29px] xl:leading-[42px] text-primaryText">
        {props.title}
      </h2>

      <div className="relative flex flex-col gap-[16px]">
        <p className="font-calibre-medium text-[20px] leading-[100%] text-primatyText">Highlight</p>

        <ul className="flex flex-col xl:flex-row gap-[16px] xl:pt-[6px] pb-[24px] border-b border-[#BEC4BF] ">
          {highlightsListContent}
        </ul>

        <div className="flex flex-col gap-[16px]">
          <p className="font-calibre-medium text-[20px] leading-[100%] text-primatyText">
            Things to know
          </p>

          {!!props.content && (
            <div className="relative max-h-[135px] overflow-hidden">
              <RichText
                className="font-calibre-regular text-[18px] leading-[27px] text-primaryText "
                data={props.content}
                enableGutter={false}
                enableProse={false}
              />

              <div className="pointer-events-none absolute h-[35px] bottom-0 left-0 right-0 bg-[#f6f1ec] opacity-70"></div>
            </div>
          )}
        </div>

        <button
          onClick={openModal}
          className=" border border-primaryText w-fit font-calibre-semibold text-primaryText text-[20px] leading-[100%] tracking-[2px] px-[48px] py-[16px] rounded-full"
        >
          <p>SHOW&nbsp;ALL</p>
        </button>
      </div>

      {/* modal wrapper */}
      <div
        onClick={closeModal}
        className={`fixed inset-0 flex justify-center xl:py-[64px] items-end xl:items-center bg-[#000000CC] z-[120] transition-[opacity,transform] duration-700 ease-in-out ${
          isModalOpen
            ? 'opacity-100 translate-y-[0] xl:translate-y-[unset] xl:translate-x-[0]'
            : 'pointer-events-none opacity-0 translate-y-[100%] xl:translate-y-[unset] xl:translate-x-[100%]'
        }`}
      >
        {/* modal */}
        <div
          onClick={(e) => e.stopPropagation()}
          className="w-full xl:w-[650px] h-[100svh] xl:h-[calc(100%-128px)] bg-primaryWhite xl:rounded-[16px] pb-[32px]"
        >
          {/* modal heading */}
          <div className="w-full py-[16px] border-b-[#B4AAA1] border-b mb-[32px] text-center relative">
            <h3 className="font-canela-regular text-[20px] leading-[24px] xl:text-[30px] xl:leading-[42px] text-primaryText">
              Booking Policy
            </h3>

            <button
              onClick={closeModal}
              className="absolute top-[16px] left-[15px] xl:top-[25px] xl:right-[28px] rounded-full p-[4px] "
            >
              <CloseModalIcon styleClass="hidden xl:block size-[24px]" />
              <BackArrowIcon styleClass=" xl:hidden size-[20px]" />
            </button>
          </div>

          {/* modal content */}
          <div className="w-full h-[calc(100%-128px)] px-[24px] overflow-y-scroll hide_scroll_bar ">
            {/* highlights */}
            {/* <div className="flex flex-col gap-[16px] px-[24px] py-[32px] ">
              <p className="font-canela-regular text-[20px] leading-[100%] text-primaryText">
                Highlights
              </p>

              <ul className="grid grid-cols-2 gap-[16px] ">{[...standardAmenitiesModalList]}</ul>
            </div> */}

            {!!props.content && (
              <RichText
                data={props.content}
                enableGutter={false}
                enableProse={false}
                className="font-calibre-regular text-[18px] leading-[27px] text-primaryText px-[24px] pb-[32px] "
              />
            )}
          </div>
        </div>
      </div>
    </section>
  )
}

export default BookingPolicySection
