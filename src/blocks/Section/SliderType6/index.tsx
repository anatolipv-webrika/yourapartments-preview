'use client'
import React from 'react'

import type { SectionBlock } from '@/payload-types'
import RichText from '@/components/RichText'
import Image from 'next/image'
import { SampleNextArrow, SamplePrevArrow } from '@/components/Custom/SliderArrows'
import Slider from 'react-slick'
import 'slick-carousel/slick/slick.css'
import 'slick-carousel/slick/slick-theme.css'
import Link from 'next/link'
import { GenericImage } from '@/components/Generic'
import { generateHref, LinkObject } from '@/utilities/generateHref'

export const SliderType6: React.FC<SectionBlock> = (props) => {
  const settings = {
    slidesToShow: 3.1,
    slidesToScroll: 1,
    centerPadding: '50px',
    centerMode: true,
    arrows: true,
    nextArrow: (
      <SampleNextArrow customClasses="!right-0 hidden md:!right-[80px] md:block" color="#FEBD03" />
    ),
    prevArrow: (
      <SamplePrevArrow customClasses="!left-0 hidden md:!left-[80px] md:block" color="#FEBD03" />
    ),
    responsive: [
      {
        breakpoint: 1536,
        settings: {
          slidesToShow: 2.1,
          slidesToScroll: 1,
          arrows: true,
        },
      },
      {
        breakpoint: 1024,
        settings: {
          slidesToShow: 1,
          slidesToScroll: 1,
          centerMode: false,
          arrows: true,
        },
      },
      {
        breakpoint: 768,
        settings: {
          slidesToShow: 1,
          slidesToScroll: 1,
          centerMode: true,
          arrows: false,
          centerPadding: '16px',
        },
      },
    ],
  }
  const slides = props?.components?.map((component, index) => {
    return (
      <Link
        href={generateHref(component?.links?.[0] as LinkObject)}
        key={index}
        className="px-2 md:px-4 !flex flex-col md:flex-row lg:flex-col items-center gap-0 md:gap-8 xl:gap-0"
      >
        <div
          className="slide min-h-[500px] h-[35vw] w-full lg:w-full relative rounded-[8px] overflow-hidden before:z-10
        before:absolute before:w-full before:h-full  before:top-0 before:left-0"
        >
          <div className='absolute inset-0 z-[10] pointer-events-none bg-gradient-to-b from-transparent via-transparent to-primaryText'>

          </div>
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
            wrapperClassName="w-full h-full relative"
            imageClassName="w-full h-full object-cover"
            observe={true}
          />
          <div
            className="w-full h-full absolute top-0 left-0 z-20 text-white flex flex-col justify-end pb-4 bg-[#43382F]/30 hover:bg-[#43382F]/60 
          transition-all duration-300 ease-in-out px-5"
          >
            {!!component?.heading && (
              <RichText data={component.heading} className="text-[24px] xl:text-[30px] font-canela-regular mb-4 xl:mb-6 w-full text-left " />
            )}
            {!!component?.description && (
              <RichText data={component.description} className="text-[18px] text-white/90 xl:text-[20px] font-canela-regular w-full text-left" />
            )}
            <img
              src="/arrow-right-white.svg"
              alt="Arrow Right"
              className="w-4 absolute bottom-[25px] right-[30px]"
            />
          </div>
        </div>
      </Link>
    )
  })

  const extraClassRef = props?.anchorLinkID ? `REF_${props.anchorLinkID}` : ''

  return (
    <section
      id={props?.id as string}
      className={`${extraClassRef} py-[32px] sm:py-[36px] md:py-[40px] lg:py-[44px] xl:py-[48px] 2xl:py-[52px] observe-me`}
    >
      <div
        className="relative before:hidden lg:before:block
      before:absolute before:h-[80%] before:w-full before:bg-[#F0EBE4] before:bottom-0"
      >
        {!!props?.heading && (
          <RichText
            className="payload-richtext container mx-0 prose md:prose-md dark:prose-invert font-baysoir-regular text-[40px] xl:text-[60px] text-[#43382f] text-left px-[15px] pb-6"
            data={props.heading}
          />
        )}
        <div
          className="relative after:hidden lg:after:block
      after:absolute after:h-[50%] after:w-full after:bg-[#72B9B9] lg:after:bottom-[132px] after:z-[-0]"
        >
          <div className="py-[32px] sm:py-[36px] md:py-[40px] lg:py-[44px] xl:py-[48px] 2xl:py-[52px] relative lg:pl-10 lg:pr-0">
            <Slider {...settings} className="z-[10]">
              {slides}
            </Slider>
          </div>
        </div>
      </div>
    </section>
  )
}
