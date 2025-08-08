'use client'
import React from 'react'

import type { SectionBlock } from '@/payload-types'
import RichText from '@/components/RichText'
import { SampleNextArrow, SamplePrevArrow } from '@/components/Custom/SliderArrows'
import Slider, { Settings } from 'react-slick'
import 'slick-carousel/slick/slick.css'
import 'slick-carousel/slick/slick-theme.css'
import Link from 'next/link'
import { buttonVariants } from '@/components/ui/button'
import { generateHref, LinkObject } from '@/utilities/generateHref'
import { GenericImage } from '@/components/Generic'

export const SliderType4: React.FC<SectionBlock> = (props) => {
  const settings: Settings = {
    slidesToShow: 3.2,
    slidesToScroll: 1,
    arrows: true,
    nextArrow: <SampleNextArrow customClasses="!right-[5%] !left-[unset]" color="#FEBD03" />,
    prevArrow: <SamplePrevArrow customClasses="!left-[5%] !right-[unset]" color="#FEBD03" />,
    responsive: [
      {
        breakpoint: 1720,
        settings: {
          slidesToShow: 2.5,
          slidesToScroll: 1,
        },
      },
      {
        breakpoint: 1280,
        settings: {
          slidesToShow: 1,
          slidesToScroll: 1,
          centerMode: false,
          dots: false,
        },
      },
    ],
  }
  const slides = props?.components?.map((component, index) => {
    return (
      <div
        key={index}
        className="md:px-4 !flex flex-col items-center gap-0 md:gap-8 xl:gap-0 3xl:translate-x-[-80%] xl:translate-x-[-50%]"
      >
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
          imageClassName="w-full h-full object-cover"
          wrapperClassName="slide h-[415px] w-full lg:w-full relative rounded-[8px] overflow-hidden mb-[52px]"
          observe
        />

        <div className="w-full lg:w-full px-4 lg:px-[unset] flex flex-col">
          {!!component?.heading && (
            <RichText
              data={component?.heading}
              enableGutter={false}
              className="text-[30px] font-canela-regular text-[#43382F] text-center lg:text-left w-full"
            />
          )}
          {!!component?.description && (
            <RichText
              data={component?.description}
              enableGutter={false}
              className="mt-4 xl:mt-6 text-[18px] text-[#43382F] text-center lg:text-left"
            />
          )}
          {!!component?.links?.[0] && (
            <Link
              href={generateHref(component?.links[0] as LinkObject)}
              className={`mt-[30px] mx-auto lg:mx-[unset] uppercase w-fit ${buttonVariants({ variant: 'linkWhite', size: 'default' })}`}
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
      id={props.id as string}
      className={`${extraClassRef} py-[40px] xl:py-[80px] observe-me`}
    >
      {!!props?.heading && (
        <RichText
          className="payload-richtext container mx-0 prose md:prose-md dark:prose-invert font-baysoir-regular text-[40px] xl:text-[60px] text-[#43382f] text-left px-[15px] pb-6"
          data={props.heading}
        />
      )}
      <div
        className="relative after:hidden lg:after:block
      after:absolute after:h-[66%] after:w-full after:bg-[#72B9B9] after:bottom-0 after:z-[-0]"
      >
        <div className="py-[32px] sm:py-[36px] md:py-[40px] lg:py-[44px] xl:py-[48px] 2xl:py-[52px] relative xl:pl-10">
          <Slider {...settings} className="z-[10] relative">
            {slides}
          </Slider>
        </div>
      </div>
    </section>
  )
}
