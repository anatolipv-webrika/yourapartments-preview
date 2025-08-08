'use client'
import React from 'react'
import Slider from 'react-slick'
import 'slick-carousel/slick/slick.css'
import 'slick-carousel/slick/slick-theme.css'
import type { SectionBlock } from '@/payload-types'
import RichText from '@/components/RichText'
import Image from 'next/image'

export const SliderType2: React.FC<SectionBlock> = (props) => {
  const settings = {
    slidesToShow: 3.5,
    slidesToScroll: 1,
    centerMode: true,
    centerPadding: '10%',
    arrows: false,
    autoplay: true,
    autoplaySpeed: 3000,
    responsive: [
      {
        breakpoint: 768,
        settings: {
          slidesToShow: 3,
          centerPadding: '5%',
        },
      },
      {
        breakpoint: 576,
        settings: {
          slidesToShow: 1,
          centerPadding: '80px',
        },
      },
    ],
  }
  const slides = props?.media?.map((component, index) => (
    <div key={index}>
      <div className="h-[80px] md:h-[100px] relative w-[150px] mx-auto lg:w-[200px]">
        <Image
          src={
            typeof component?.file === 'object' && 'url' in component.file
              ? component.file.url || '/fallback-image.jpg'
              : '/fallback-image.jpg'
          }
          alt={
            typeof component?.file === 'object' && 'alt' in component.file
              ? component.file.alt || 'Slide Image'
              : 'Slide Image'
          }
          fill
          sizes="160px"
          style={{ objectFit: 'contain' }}
          className="rounded-[8px]"
        />
      </div>
    </div>
  ))

  const extraClassRef = props?.anchorLinkID ? `REF_${props.anchorLinkID}` : ''

  return (
    <section className={`py-[40px] xl:py-[80px] ${extraClassRef}`}>
      <RichText
        className="content_wrapper text-center text-[24px] sm:text-[32px] md:text-[40px] lg:text-[48px] font-canela-regular
        text-[#43382f] mb-[24px] sm:mb-[32px] md:mb-[40px] lg:mb-[48px]"
        data={props.heading as any}
        enableGutter={false}
      />
      <Slider {...settings}>{slides}</Slider>
    </section>
  )
}
