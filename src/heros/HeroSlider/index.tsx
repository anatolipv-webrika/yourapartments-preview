'use client'
import React from 'react'
import Slider from 'react-slick'
import 'slick-carousel/slick/slick.css'
import 'slick-carousel/slick/slick-theme.css'
import RichText from '@/components/RichText'

import type { Media, Page } from '@/payload-types'
import { GenericImage } from '@/components/Generic'
import { DefaultTypedEditorState } from '@payloadcms/richtext-lexical'

export const HeroSlider: React.FC<Page['hero']> = (props) => {
  const settings = {
    infinite: true,
    autoplay: true,
    speed: 2000,
    autoplaySpeed: 5000,
    slidesToShow: 1,
    slidesToScroll: 1,
  }
  const slides = props?.mediaArray?.map((item) => {
    const file = item?.file as Media

    return (
      <div key={item.id} className="h-screen">
        <GenericImage
          src={file.url || ''}
          alt={file.alt || 'Slide'}
          wrapperClassName="w-full h-full relative"
          fill={true}
          imageClassName="w-full h-full object-cover"
          sizes="(max-width: 768px) 100vw"
        />
      </div>
    )
  })
  return (
    <section className="h-screen w-full overflow-hidden relative">
      <div className="absolute top-0 left-0 z-[1] h-full w-full bg-gradient-to-r from-black/80 to-transparent"></div>

      <Slider
        {...settings}
        className="h-full [&>.slick-list]:h-full [&>.slick-list>.slick-track]:h-full"
      >
        {slides}
      </Slider>
      <div className="absolute top-0 left-0 z-10 flex h-full w-full items-center">
        <header className="content_wrapper">
          <RichText
            className="text-white text-[36px] sm:text-[48px] md:text-[60px] xl:text-[72px] font-canela-medium
            leading-[1] md:leading-[1.25] portrait:text-center landscape:text-left"
            data={props.heading as DefaultTypedEditorState}
            enableGutter={false}
          />
          <RichText
            className="text-white text-[20px] mt-8 font-calibre-regular opacity-75 portrait:text-center landscape:text-left"
            data={props?.richText as DefaultTypedEditorState}
            enableGutter={false}
          />
        </header>
      </div>
    </section>
  )
}
