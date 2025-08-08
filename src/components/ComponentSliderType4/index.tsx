'use client'
import { Location, Property } from '@/payload-types'
import React from 'react'
import Slider, { Settings } from 'react-slick'
import { GenericImage } from '../Generic'
import RichText from '../RichText'
import Link from 'next/link'
import { generateHref, LinkObject } from '@/utilities/generateHref'
import { buttonVariants } from '../ui/button'
import { SampleNextArrow, SamplePrevArrow } from '../Custom/SliderArrows'

interface IComponentSliderType4 {
  title?: {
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
  apartments?: (number | Property)[] | null
}
const ComponentSliderType4 = (props: IComponentSliderType4) => {
  const settings: Settings = {
    slidesToShow: 3.2,
    slidesToScroll: 1,
    arrows: true,
    nextArrow: (
      <SampleNextArrow customClasses="!right-[5%] !left-[unset]" color="#FEBD03" borderColor />
    ),
    prevArrow: (
      <SamplePrevArrow customClasses="!left-[5%] !right-[unset]" color="#FEBD03" borderColor />
    ),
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
  const slides = props?.apartments?.map((apartment, index) => {
    const property = apartment as Property

    return (
      <div
        key={index}
        className="md:px-4 !flex flex-col items-center gap-0 md:gap-8 xl:gap-0 3xl:translate-x-[-80%] xl:translate-x-[-50%]"
      >
        <GenericImage
          src={
            typeof property?.propertyHero?.mediaArray?.[0]?.file === 'object' &&
            'url' in property?.propertyHero?.mediaArray?.[0]?.file
              ? property?.propertyHero?.mediaArray?.[0]?.file.url || '/fallback-image.jpg'
              : '/fallback-image.jpg'
          }
          alt={
            typeof property?.propertyHero?.mediaArray?.[0]?.file === 'object' &&
            'alt' in property?.propertyHero?.mediaArray?.[0]?.file
              ? property?.propertyHero?.mediaArray?.[0]?.file.alt || 'Slide Image'
              : 'Slide Image'
          }
          fill
          sizes="33vw"
          imageClassName="w-full h-full object-cover"
          wrapperClassName="slide h-[415px] w-full lg:w-full relative rounded-[8px] overflow-hidden mb-[52px]"
          observe
        />

        <div className="w-full lg:w-full px-4 lg:px-[unset] flex flex-col">
          {!!property?.title && (
            <p className="text-[30px] font-canela-regular text-[#43382F] text-center lg:text-left w-full">
              {' '}
              {property?.title}
            </p>
          )}
          {!!property?.cardData?.description && (
            <p className="mt-4 xl:mt-6 text-[18px] text-[#43382F] text-center lg:text-left">
              {property?.cardData?.description}
            </p>
          )}
          {!!property.slug && !!property.locationParent && (
            <Link
              href={`/locations/${(property.locationParent as Location)?.slug}/${property.slug}`}
              className={`mt-[30px] mx-auto lg:mx-[unset] uppercase w-fit ${buttonVariants({ variant: 'linkWhite', size: 'default' })}`}
            >
              SEE MORE
            </Link>
          )}
        </div>
      </div>
    )
  })

  // const extraClassRef = props?.anchorLinkID ? `REF_${props.anchorLinkID}` : ''

  return (
    <section
      // id={props.id as string}
      // className={`${extraClassRef} py-[40px] xl:py-[80px] observe-me`}
      className={`pt-[40px] xl:pt-[80px] observe-me`}
    >
      {!!props?.title && (
        <RichText
          className="payload-richtext container mx-0 prose md:prose-md dark:prose-invert font-baysoir-regular text-[40px] xl:text-[60px] text-[#43382f] text-left px-[15px] pb-6"
          data={props.title}
        />
      )}
      <div
        className="relative pb-[40px] xl:pb-[80px] after:hidden lg:after:block
        after:absolute after:h-[66%] after:w-full after:bg-[#72B9B9] after:bottom-0 after:z-[-0]"
      >
        <div className="py-[32px] sm:py-[36px] md:py-[40px] lg:py-[44px] xl:py-[48px] 2xl:py-[52px] relative">
          <Slider {...settings} className="z-[10] relative">
            {slides}
          </Slider>
        </div>
      </div>
    </section>
  )
}

export default ComponentSliderType4
