'use client'
import React from 'react'
import type { ComponentBlock } from '@/payload-types'
import Slider, { Settings } from 'react-slick'
import 'slick-carousel/slick/slick.css'
import 'slick-carousel/slick/slick-theme.css'
import { SampleNextArrow, SamplePrevArrow } from '@/components/Custom/SliderArrows'
import { CMSLink } from '@/components/Link'
import { TEXT_CLASSNAMES } from '@/components/Tokens/Text'
import RichText from '@/components/RichText'
import { GenericImage } from '@/components/Generic'

export const BookingFilterCard: React.FC<ComponentBlock & { index: number }> = (props) => {
  const settings: Settings = {
    slidesToShow: 1,
    slidesToScroll: 1,
    arrows: true,
    infinite: true,
    pauseOnHover: true,
    speed: 500,
    nextArrow: (
      <SampleNextArrow customClasses="md:translate-x-[-50px] md:portrait:translate-x-[-100px] 2xl:translate-x-[unset]" />
    ),
    prevArrow: (
      <SamplePrevArrow customClasses="md:translate-x-[50px] md:portrait:translate-x-[100px] 2xl:translate-x-[unset]" />
    ),
    responsive: [
      {
        breakpoint: 768,
        settings: {
          arrows: false,
          centerPadding: '24px',
          centerMode: true,
          slidesToShow: 1,
        },
      },
    ],
  }
  const slides = props?.media?.map((component, index) => {
    return (
      <div key={index} className="">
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
          wrapperClassName="!relative aspect-square lg:aspect-auto lg:min-h-[510px] h-full w-full"
          imageClassName="rounded-[12px] mb-[52px] px-1 lg:px-[unset] overflow-hidden object-cover"
          observe
        />
      </div>
    )
  })

  return (
    <section
      className={`flex flex-col-reverse gap-[52px]
        ${props?.index % 2 === 0 ? 'lg:flex-row' : 'lg:flex-row-reverse'}`}
    >
      {slides?.length === 1 ? (
        <div
          className="!relative aspect-square 2xl:aspect-auto lg:min-h-[510px] h-full w-full lg:max-w-[50%]"
          key={0}
        >
          {slides[0]}
        </div>
      ) : (
        <div className="relative w-full lg:max-w-[50%]">
          <Slider {...settings}>{slides}</Slider>
        </div>
      )}
      <div className="portrait:w-full landscape:w-1/2 text-[#43382F] px-5 md:px-5 xl:px-20 2xl:px-[100px] text-center lg:text-left flex flex-col justify-center">
        {!!props?.extraText && (
          <div className="mb-4">
            <RichText
              data={props?.extraText}
              className="text-[25px] font-canela-regular text-primaryOrange"
            />
          </div>
        )}
        {!!props?.heading && (
          <div>
            <RichText
              data={props?.heading}
              className={`${TEXT_CLASSNAMES.heading_l_canela} !leading-[120%]`}
            />
          </div>
        )}
        {!!props?.description && (
          <div>
            <RichText data={props?.description} className="text-[18px] font-calibre-regular mt-5" />
          </div>
        )}

        {!!props?.links?.length && (
          <ul className="mt-[30px]">
            {props.links.map(({ link }) => {
              return (
                <li key={link.url}>
                  <CMSLink {...link} appearance="link" />
                </li>
              )
            })}
          </ul>
        )}
      </div>
    </section>
  )
}
