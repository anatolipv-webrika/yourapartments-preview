'use client'
import React from 'react'

import type { SectionBlock } from '@/payload-types'
import RichText from '@/components/RichText'
import { SampleNextArrow, SamplePrevArrow } from '@/components/Custom/SliderArrows'
import Slider from 'react-slick'
import 'slick-carousel/slick/slick.css'
import 'slick-carousel/slick/slick-theme.css'
import { GenericImage } from '@/components/Generic'

export const SliderType5: React.FC<SectionBlock> = (props) => {
  const settings = {
    slidesToShow: 4.2,
    slidesToScroll: 1,
    centerPadding: '50px',
    centerMode: true,
    arrows: true,
    nextArrow: (
      <SampleNextArrow
        customClasses="!hidden md:!block md:!right-[5%] !left-[unset]"
        color="#BF7160"
      />
    ),
    prevArrow: (
      <SamplePrevArrow customClasses="!left-0 !hidden md:!left-[5%] md:!block" color="#BF7160" />
    ),
    responsive: [
      {
        breakpoint: 1280,
        settings: {
          slidesToShow: 3,
          slidesToScroll: 1,
          centerMode: true,
        },
      },
      {
        breakpoint: 768,
        settings: {
          slidesToShow: 1,
          slidesToScroll: 1,
          centerMode: true,
          centerPadding: '32px',
        },
      },
    ],
  }
  const slides = props?.components?.map((component, index) => {
    return (
      <div key={index} className="px-4 !flex flex-col items-center gap-0 max-w-[400px] mx-auto">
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
          wrapperClassName="slide min-h-[200px] md:min-h-[250px] xl:min-h-[350px] w-full lg:w-full relative rounded-[8px] rounded-b-none overflow-hidden"
          imageClassName="w-full h-full object-cover"
        />
        <div className="w-full lg:w-full bg-[#147777] text-white rounded-[8px] rounded-t-none px-3 py-3">
          {!!component?.heading && (
            <RichText
              data={component?.heading}
              enableGutter={false}
              className="text-[16px] lg:text-[18px] 2xl:text-[20px] font-canela-medium"
            />
          )}
        </div>
      </div>
    )
  })

  const extraClassRef = props?.anchorLinkID ? `REF_${props.anchorLinkID}` : ''

  return (
    <section className={`${extraClassRef} py-[40px] xl:py-[80px]`}>
      <div className="content_wrapper">
        {!!props?.heading && (
          <RichText
            className="content_wrapper !px-0 !mx-0 text-left text-[24px] sm:text-[32px] md:text-[40px] lg:text-[48px] font-canela-regular
                text-[#43382f] mb-[24px]"
            data={props.heading as any}
            enableGutter={false}
          />
        )}
        {!!props?.description && (
          <RichText
            data={props?.description}
            enableGutter={false}
            className="text-[18px] text-[#43382F] mb-6 sm:mb-[36px] md:mb-10"
          />
        )}
      </div>
      <div
        className="relative after:hidden lg:after:block
      after:absolute after:h-[50%] after:w-full after:bg-[#D3E1E6] after:bottom-0 after:z-[-0]"
      >
        <div className="py-[32px] sm:py-[36px] md:py-[40px] lg:py-[44px] xl:py-[48px] 2xl:py-[52px] relative xl:pl-10 lg:pr-0">
          <Slider {...settings} className="z-[10]">
            {slides}
          </Slider>
        </div>
      </div>
    </section>
  )
}
