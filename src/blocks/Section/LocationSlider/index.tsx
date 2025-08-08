'use client'
import React from 'react'
import RichText from '@/components/RichText'
import type { SectionBlock } from '@/payload-types'
import Image from 'next/image'
import { SampleNextArrow, SamplePrevArrow } from '@/components/Custom/SliderArrows'
import Slider from 'react-slick'
import 'slick-carousel/slick/slick.css'
import 'slick-carousel/slick/slick-theme.css'
import Link from 'next/link'
import { GenericImage } from '@/components/Generic'
import { buttonVariants } from '@/components/ui/button'
import { generateHref, LinkObject } from '@/utilities/generateHref'

export const LocationSlider: React.FC<SectionBlock> = (props) => {
  const settings = {
    slidesToShow: 3,
    slidesToScroll: 3,
    arrows: true,
    nextArrow: (
      <SampleNextArrow customClasses="translate-x-[-90px] md:translate-x-[-100px] md:portrait:translate-x-[-100px] 2xl:translate-x-[unset]" />
    ),
    prevArrow: (
      <SamplePrevArrow customClasses="translate-x-[90px] md:translate-x-[100px] md:portrait:translate-x-[100px] 2xl:translate-x-[unset]" />
    ),
    responsive: [
      {
        breakpoint: 1280,
        settings: {
          slidesToShow: 1,
          slidesToScroll: 1,
          arrows: true,
        },
      },
      {
        breakpoint: 580,
        settings: {
          slidesToShow: 1,
          slidesToScroll: 1,
          arrows: true,
        },
      },
    ],
  }
  const slides = props?.components?.map((component, index) => {
    return (
      <div key={index} className="px-4 !flex flex-col items-center gap-0 md:gap-8 xl:gap-0">
        <GenericImage
          src={
            typeof component?.media?.[0]?.file === 'object' && 'url' in component.media[0].file
              ? component.media[0].file.url || '/fallback-image.jpg'
              : '/fallback-image.jpg'
          }
          alt={
            typeof component?.media?.[0]?.file === 'object' && 'alt' in component.media[0].file
              ? component.media[0].file.alt || 'Slide Image'
              : 'Slide Image'
          }
          fill
          sizes="33vw"
          wrapperClassName="slide h-[415px] w-full md:w-1/2 xl:w-full relative rounded-[8px] overflow-hidden mb-[52px] shadow-md"
          imageClassName="w-full h-full object-cover"
          observe={true}
        />

        <div className="text-center w-full md:w-1/2 xl:w-full">
          {!!component?.heading && (
            <RichText
              data={component?.heading}
              enableGutter={false}
              className="text-[30px] font-canela-regular text-white"
            />
          )}
          {!!component?.description && (
            <RichText
              data={component?.description}
              enableGutter={false}
              className="mt-4 xl:mt-6 text-[18px] text-white line-clamp-3"
            />
          )}
          {!!component?.links?.[0] && (
            <Link
              href={generateHref(component?.links[0] as LinkObject)}
              className={`mt-[30px] block w-fit mx-auto font-calibre-semibold !text-[20px] ${buttonVariants(
                {
                  variant: 'linkWhite',
                  size: 'default',
                },
              )}`}
            >
              {component?.links[0]?.link?.label}
            </Link>
          )}
        </div>
      </div>
    )
  })

  const extraClassRef = props?.anchorLinkID ? `REF_${props.anchorLinkID}` : ''

  return (
    <section
      id={props?.id as string}
      className={`${extraClassRef} observe-me py-[32px] sm:py-[36px] md:py-[40px] lg:py-[44px] xl:py-[48px] 2xl:py-[52px]`}
    >
      {!!props?.heading && (
        <div className="text-center mx-auto content_wrapper">
          <RichText
            data={props?.heading}
            className="font-canela-regular text-[24px] sm:text-[32px] md:text-[40px] lg:text-[48px] text-[#43382f]"
          />
        </div>
      )}
      <div className="py-[32px] sm:py-[36px] md:py-[40px] lg:py-[44px] xl:py-[48px] 2xl:py-[52px] relative">
        <div
          className={`${slides && slides?.length <= 3 ? 'bg-primaryCardGreen' : 'bg-[#72B9B9]'} h-[66%] md:h-[75%] xl:h-[66%] absolute bottom-0 left-0 w-full z-1`}
        ></div>
        <div className="z-2 relative content_wrapper !max-w-[1100px] mx-auto">
          {slides && slides.length <= 3 ? (
            <>
              <div className="w-full grid-cols-1 lg:grid-cols-3 gap-4 hidden lg:grid">
                {slides.slice(0, 3)}
              </div>
              <div className="w-full lg:hidden">
                <Slider {...settings}>{slides}</Slider>
              </div>
            </>
          ) : (
            <Slider {...settings}>{slides}</Slider>
          )}
        </div>
      </div>
    </section>
  )
}
