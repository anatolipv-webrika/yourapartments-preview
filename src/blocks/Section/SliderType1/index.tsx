'use client'
import React, { useState } from 'react'
import RichText from '@/components/RichText'
import Image from 'next/image'
import type { Media, SectionBlock } from '@/payload-types'
import Slider, { Settings } from 'react-slick'
import 'slick-carousel/slick/slick.css'
import 'slick-carousel/slick/slick-theme.css'
import { SampleNextArrow, SamplePrevArrow } from '@/components/Custom/SliderArrows'
import Link from 'next/link'
import { GenericImage } from '@/components/Generic'
import { generateHref, LinkObject } from '@/utilities/generateHref'
import { buttonVariants } from '@/components/ui/button'
import FullWitdhImageSlider from '@/components/Custom/FullWitdhImageSlider'

//TODO MAKE CLOSE FUNCTIONALITY - "esc" button and click on the overlay aria

export const SliderType1: React.FC<SectionBlock> = (props) => {
  const [isImagesSliderOpen, setIsImagesSliderOpen] = useState(false)
  const settings: Settings = {
    slidesToShow: 1,
    slidesToScroll: 1,
    arrows: true,
    nextArrow: <SampleNextArrow customClasses="!right-[-32px]" />,
    prevArrow: <SamplePrevArrow customClasses="!left-[-32px]" />,
    responsive: [
      {
        breakpoint: 1024,
        settings: {
          arrows: false,
          slidesToShow: 1,
          slidesToScroll: 1,
          centerMode: true,
          centerPadding: '24px',
        },
      },
    ],
  }

  const slides = props?.media?.map((component, index) => {
    return (
      <li
        className="cursor-pointer"
        key={index}
        onClick={() => {
          if (props?.media && props?.media?.length > 1) setIsImagesSliderOpen(true)
        }}
      >
        <GenericImage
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
          sizes="(min-width: 1024px) 60vw, 100vw"
          imageClassName="rounded-[8px] mb-[52px] object-cover"
          wrapperClassName="!relative aspect-square landscape:aspect-auto landscape:min-h-[510px] h-full w-full border-l-[4px] border-r-[4px] border-transparent"
          observe={true}
        />
      </li>
    )
  })

  const listContent = props?.components?.map((component, index) => {
    return (
      <li key={index} className="flex  gap-2 items-center xl:items-left mb-[27px]">
        <div className="w-10">
          <Image
            src={
              typeof component?.media?.[0]?.file === 'object' && 'url' in component.media[0].file
                ? component.media[0].file.url || '/fallback-image.jpg'
                : '/fallback-image.jpg'
            }
            alt={
              typeof component?.media?.[0]?.file === 'object' && 'alt' in component.media[0].file
                ? component.media[0].file.alt || 'Section Image'
                : 'Section Image'
            }
            layout="responsive"
            width={100}
            height={100}
          />
        </div>
        {!!component?.heading && (
          <RichText
            data={component?.heading}
            enableGutter={false}
            className="!text-[18px] !text-left !mx-0 font-calibre-regular"
          />
        )}
      </li>
    )
  })

  const extraClassRef = props?.anchorLinkID ? `REF_${props.anchorLinkID}` : ''

  return (
    <section
      id={props.id as string}
      className={`${extraClassRef} relative observe-me content_wrapper_mobile-full py-[40px] xl:py-[80px] flex items-center 
        flex-col-reverse ${props?.reverseSectionColumns ? 'xl:flex-row-reverse' : 'xl:flex-row'}`}
    >
      {isImagesSliderOpen && (
        <FullWitdhImageSlider
          media={props?.media as { file: number | Media; id?: string | null }[]}
          setIsImagesSliderOpen={setIsImagesSliderOpen}
        />
      )}
      {!!slides && slides?.length === 1 ? (
        <div id={props.id as string} className="xl:w-1/2 relative w-full observe-me">
          {slides[0]}
        </div>
      ) : (
        <div id={props.id as string} className="lg:w-1/2 relative w-full observe-me">
          <Slider {...settings}>{slides}</Slider>
        </div>
      )}
      <div className="xl:w-1/2 text-[#43382F] px-6 lg:px-[60px] xl:px-20 2xl:px-[120px] text-center lg:text-left flex flex-col justify-center ">
        {!!props?.extraText && (
          <RichText
            data={props.extraText}
            enableGutter={false}
            className="text-[25px] w-full text-center landscape:text-left font-canela-regular leading-[48px] text-[#F2A594]"
          />
        )}

        {!!props?.heading && (
          <RichText
            data={props?.heading}
            enableGutter={false}
            className="text-[24px] text-center xl:text-left sm:text-[40px] lg:text-[48px] font-canela-regular mx-0"
          />
        )}
        {!!props?.description && (
          <RichText
            data={props?.description}
            enableGutter={false}
            className="my-4 sm:mt-5 lg:mt-6 xl:mt-[28px] text-center xl:text-left
            font-calibre-regular [&_a]:text-[#007bff] hover:[&_a]:underline hover:[&_a]:text-[#0056B3] 2xl:mt-[32px] text-[18px]"
          />
        )}
        {(props?.components?.length ?? 0) > 0 && (
          <ul className="flex flex-col pl-2 lg:pl-[unset]">{listContent}</ul>
        )}
        {!!props?.links?.length && (
          <Link
            href={generateHref(props?.links?.[0] as LinkObject)}
            className={`mt-[30px] mb-[30px] w-fit mx-auto xl:mx-0 ${buttonVariants({
              variant: 'linkWhite',
              size: 'default',
            })}`}
          >
            {props?.links?.[0]?.link?.label || 'Follow us'}
          </Link>
        )}
      </div>
    </section>
  )
}
