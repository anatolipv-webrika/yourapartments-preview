'use client'
import React from 'react'
import RichText from '@/components/RichText'
import type { SectionBlock } from '@/payload-types'
import Slider, { Settings } from 'react-slick'
import 'slick-carousel/slick/slick.css'
import 'slick-carousel/slick/slick-theme.css'
import Link from 'next/link'
import Image from 'next/image'
import { SampleNextArrowType2, SamplePrevArrowType2 } from '@/components/Custom/SliderArrowType2'
import { generateHref, LinkObject } from '@/utilities/generateHref'
import { buttonVariants } from '@/components/ui/button'

export const SliderType3: React.FC<SectionBlock> = (props) => {
  const [activeSlide, setActiveSlide] = React.useState(0)

  const settings: Settings = {
    slidesToShow: 3.1,
    slidesToScroll: 1,
    centerPadding: '50px',
    centerMode: true,
    arrows: true,
    nextArrow: (
      <SampleNextArrowType2
        customClasses="top-[55%] sm:top-[330px] md:top-[106.5%] translate-y-[-50%] right-3 md:right-[40%] xl:right-[45%] md:translate-x-[50%] rotate-[-45deg] rounded-[12px] border-primaryYellow"
        color="#f29d7e"
      />
    ),
    prevArrow: (
      <SamplePrevArrowType2
        customClasses="top-[55%] sm:top-[330px] md:top-[106.5%] translate-y-[-50%] left-3 md:left-[40%] xl:left-[45%] md:translate-x-[-50%] rotate-[-45deg] rounded-[12px] border-primaryYellow"
        color="#f29d7e"
      />
    ),
    beforeChange: (_oldIndex, newIndex) => {
      setActiveSlide(newIndex)
    },
    appendDots: (dots) => (
      <div className="">
        <ul
          className="w-full absolute top-[53%] sm:top-[320px] md:top-[103%] xl:top-[105%] left-0 h-[24px] 
        flex justify-center items-center space-x-2 m-0 p-0 list-none pointer-events-auto"
        >
          {dots}
        </ul>
      </div>
    ),
    dotsClass: '',
    customPaging: (i) => (
      <div
        style={{
          width: '12px',
          borderRadius: '50%',
          backgroundColor: activeSlide === i ? '#FEBD03' : '#BF7160',
          height: '12px',
        }}
      ></div>
    ),
    dots: true,
    responsive: [
      {
        breakpoint: 1280,
        settings: {
          slidesToShow: 1,
          slidesToScroll: 1,
          centerMode: false,
        },
      },
      {
        breakpoint: 768,
        settings: {
          slidesToShow: 1,
          slidesToScroll: 1,
          centerMode: false,
          dots: true,
        },
      },
    ],
  }
  const slides = props?.components?.map((component, index) => {
    return (
      <div
        key={index}
        className="xl:px-4 !flex flex-col md:flex-row xl:flex-col items-center gap-0 md:gap-8 xl:gap-0"
      >
        <div
          className="slide aspect-square landscape:aspect-auto sm:h-[300px] xl:h-[415px]
        w-full md:w-1/2 xl:w-full relative rounded-[8px] overflow-hidden mb-[52px] "
        >
          <Image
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
            style={{ objectFit: 'cover' }}
            className="w-full h-full object-cover"
          />
        </div>
        <div className="w-full md:w-1/2 xl:w-full px-4 xl:px-[unset]">
          {!!component?.heading && (
            <RichText
              data={component?.heading}
              enableGutter={false}
              className="text-[30px] font-canela-regular text-[#43382F]"
            />
          )}
          {!!component?.description && (
            <RichText
              data={component?.description}
              enableGutter={false}
              className="mt-4 xl:mt-6 text-[18px] text-[#43382F] line-clamp-4"
            />
          )}
          {!!component?.links?.[0] && (
            <Link
              href={generateHref(component?.links[0] as LinkObject)}
              className={`mt-[30px] block w-fit ${buttonVariants({ size: 'default', variant: 'linkWhite' })}`}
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
    <section className={`${extraClassRef} py-[40px] xl:py-[80px]`}>
      {!!props?.heading && (
        <RichText
          data={props?.heading}
          className="font-canela-regular text-[24px] sm:text-[32px] md:text-[40px] px-0 lg:text-[48px] text-[#43382f] mx-0 text-left mb-6 xl:mb-[52px] pl-4"
        />
      )}
      <div className="mt-8 sm:mt-[36px] md:mt-10 lg:mt-[44px] xl:mt-[48px] 2xl:mt-[52px] relative">
        <Slider {...settings}>{slides}</Slider>
      </div>
    </section>
  )
}
