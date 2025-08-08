'use client'
import React from 'react'
import Slider from 'react-slick'
import 'slick-carousel/slick/slick.css'
import 'slick-carousel/slick/slick-theme.css'
import RichText from '@/components/RichText'
import { SampleNextArrow, SamplePrevArrow } from '@/components/Custom/SliderArrows'

import type { SectionBlock } from '@/payload-types'
import { GenericImage } from '@/components/Generic'

export const ImageWithTextSlider: React.FC<SectionBlock> = (props) => {
  const slides = props?.components?.map((component, index) => {
    return (
      <div key={index} className="px-1 xl:px-4 !flex flex-col items-center gap-0 md:gap-8 xl:gap-0">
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
          wrapperClassName="slide min-h-[415px] w-full md:w-1/2 xl:w-full relative rounded-[8px] overflow-hidden"
          imageClassName="w-full h-full object-cover"
          sizes="(max-width: 768px) 100vw (max-width: 1200px) 50vw, 33vw"
          observe={true}
        />
        <div className="text-center w-full md:w-1/2 xl:w-full h-full pt-[52px] pb-[16px] md:pb-[unset] rounded-bl-[12px] rounded-br-[12px] translate-y-[-16px] landscape:translate-x-[unset] px-3">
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
              className="mt-4 xl:mt-6 text-[18px]"
            />
          )}
        </div>
      </div>
    )
  })

  const extraClassRef = props?.anchorLinkID ? `REF_${props.anchorLinkID}` : ''

  return (
    <section
      id={props.id as string}
      className={`${extraClassRef} content_wrapper_mobile-full py-[40px] xl:py-[80px] observe-me`}
    >
      <div className="mx-auto mb-10">
        {props?.heading && (
          <div className="text-center mx-auto">
            <RichText
              data={props?.heading}
              className="font-canela-regular text-[24px] lg:text-[48px] text-[#43382f]"
            />
          </div>
        )}

        {props?.description && (
          <div className="text-center mx-auto">
            <RichText
              data={props?.description}
              className="font-calibre-regular text-[26px] leading-[120%] xl:leading-[150%] text-[#43382F]/80 text-balance mt-6 xl:mt-10 mb-10 xl:mb-[unset]"
            />
          </div>
        )}
      </div>

      {slides && slides.length <= 3 ? (
        <>
          <div className="xl:max-w-[1110px] mx-auto w-full grid-cols-1 xl:grid-cols-3 gap-4 hidden lg:grid">
            {slides.slice(0, 3)}
          </div>
          <div className="w-full lg:hidden">
            <Slider
              dots={false}
              infinite={true}
              speed={500}
              slidesToShow={3}
              slidesToScroll={3}
              arrows={true}
              nextArrow={
                <SampleNextArrow customClasses="md:translate-x-[-50px] md:portrait:translate-x-[-100px] 2xl:translate-x-[unset]" />
              }
              prevArrow={<SamplePrevArrow />}
              className={`xl:max-w-[1110px] mx-auto`}
              responsive={[
                {
                  breakpoint: 1280,
                  settings: {
                    slidesToShow: 1,
                    slidesToScroll: 1,
                    infinite: true,
                    dots: false,
                    centerMode: true,
                    centerPadding: '24px',
                    adaptiveHeight: true,
                  },
                },
              ]}
            >
              {slides}
            </Slider>
          </div>
        </>
      ) : (
        <Slider
          dots={false}
          infinite={true}
          speed={500}
          slidesToShow={3}
          slidesToScroll={3}
          arrows={true}
          nextArrow={
            <SampleNextArrow customClasses="md:translate-x-[-50px] md:portrait:translate-x-[-100px] 2xl:translate-x-[unset]" />
          }
          prevArrow={
            <SamplePrevArrow customClasses="md:translate-x-[50px] md:portrait:translate-x-[100px] 2xl:translate-x-[unset]" />
          }
          className={`xl:max-w-[1110px] mx-auto`}
          responsive={[
            {
              breakpoint: 1280,
              settings: {
                slidesToShow: 1,
                slidesToScroll: 1,
                infinite: true,
                dots: false,
                centerMode: true,
                centerPadding: '24px',
                adaptiveHeight: true,
              },
            },
          ]}
        >
          {slides}
        </Slider>
      )}
    </section>
  )
}
