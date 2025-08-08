'use client'
import React from 'react'

import { SampleNextArrow, SamplePrevArrow } from '@/components/Custom/SliderArrows'
import { Testimonial } from '@/payload-types'
import { GenericImage } from '@/components/Generic'
import 'slick-carousel/slick/slick-theme.css'
import 'slick-carousel/slick/slick.css'
import Slider, { Settings } from 'react-slick'

const TestimonialsSection = (props: Testimonial) => {
  const settings: Settings = {
    infinite: true,
    speed: 500,
    centerMode: true,
    centerPadding: '500px',
    slidesToShow: 1,
    slidesToScroll: 1,
    arrows: true,
    nextArrow: (
      <SampleNextArrow
        customClasses="!right-[5%] !left-[unset] !bg-primaryText !top-[100%] md:!top-[50%]"
        color="#FEBD03"
      />
    ),
    prevArrow: (
      <SamplePrevArrow
        customClasses="!left-[5%] !right-[unset] !bg-primaryText !top-[100%] md:!top-[50%]"
        color="#FEBD03"
      />
    ),
    responsive: [
      {
        breakpoint: 1720,
        settings: {
          slidesToShow: 1,
          slidesToScroll: 1,
          centerPadding: '25%',
          centerMode: true,
        },
      },
      {
        breakpoint: 768,
        settings: {
          slidesToShow: 1,
          slidesToScroll: 1,
          centerMode: false,
          dots: false,
        },
      },
    ],
  }

  const slides = props.testimonials?.map((row, index) => {
    return (
      <div key={row.id} className="w-full px-3 xl:px-[40px] flex">
        <div className="px-6 min-h-[414px] bg-primaryOrange rounded-[12px] relative flex flex-col pt-12 pb-10 center gap-4 max-w-[615px] mx-auto">
          <div className="absolute z-[2] top-0 left-[50%] translate-x-[-50%] bg-primaryWhite w-[66px] h-[66px] rotate-[45deg] translate-y-[-45px]"></div>
          <GenericImage
            src="/stars.png"
            alt="rate-5"
            wrapperClassName="mx-auto w-[95px] aspect-square relative"
            imageClassName="w-full h-full object-contain"
            sizes="(max-width: 768px) 100px"
            fill={true}
            unoptimized={true}
          />

          <p className="font-canela-medium text-[30px] text-center leading-[120%] text-white">
            {row.name}
          </p>
        </div>
      </div>
    )
  })

  return (
    <div className="w-full py-[40px] xl:py-[80px] flex relative">
      <div className="absolute top-[-16px] right-4 z-[50]">
        <GenericImage
          src="/gif/yourapartment.gif"
          alt="Crown"
          wrapperClassName="w-[200px] h-[200px] relative"
          imageClassName="w-full h-full object-contain"
          fill
        />
      </div>
      <div className="w-full">
        <Slider {...settings} className="z-[10] relative">
          {slides}
        </Slider>
      </div>
    </div>
  )
}

export default TestimonialsSection
