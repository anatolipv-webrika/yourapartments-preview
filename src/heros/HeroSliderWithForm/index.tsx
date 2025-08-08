'use client'
import React from 'react'
import Slider from 'react-slick'
import 'slick-carousel/slick/slick.css'
import 'slick-carousel/slick/slick-theme.css'
import RichText from '@/components/RichText'

import type { Media, Page } from '@/payload-types'
import { GenericImage } from '@/components/Generic'
import { FormBlock } from '@/blocks/Form/Component'
import type { Form as FormType } from '@payloadcms/plugin-form-builder/types'
import { PinIcon } from '@/icons/iconsGeneral'
import { DefaultTypedEditorState } from '@payloadcms/richtext-lexical'

export const HeroSliderWithForm: React.FC<Page['hero']> = (props) => {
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
        <div className="content_wrapper flex flex-col lg:flex-row justify-between items-center">
          <header className="">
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
            {props.locationAddress && (
              <div className="flex mt-8 gap-3">
                <div>
                  <PinIcon />
                </div>
                <p className="text-white text-[18px] font-calibre-semibold portrait:text-center landscape:text-left">
                  {props.locationAddress}
                </p>
              </div>
            )}
          </header>

          {props?.form ? (
            <div className="content_wrapper w-full xl:w-1/2 xl:flex xl:flex-col xl:items-end absolute bottom-[60px] xl:relative xl:bottom-0">
              {typeof props.form === 'object' && 'id' in props.form && (
                <FormBlock
                  form={props.form as unknown as FormType}
                  id={String(props.form.id)}
                  enableIntro={false}
                  wrapperClassName="bg-[#E2DDD1] max-w-[540px] w-full rounded-[20px] xl:px-[80px] 2xl:px-[96px] py-[32px] hidden xl:block"
                  inputWrapperClassName="mb-4"
                  buttonClassName="w-full"
                  includeAnchor={false}
                />
              )}
              <div className="text-center sm:text-left xl:hidden">
                <h3 className="mb-6 text-[24px] font-canela-regular text-white">Quick Contact</h3>
                <button
                  className="bg-[#F29D7E] rounded-[36px] px-[40px] md:px-[72px] font-calibre-semibold h-[50px] 
                 w-full block sm:w-fit tracking-[0.1em] max-w-[300px] mx-auto text-[20px] "
                  type="button"
                  onClick={() => {
                    const target = document.querySelector('.REF_FORM')

                    if (target) {
                      target.scrollIntoView({ behavior: 'smooth' })
                    }
                  }}
                >
                  GET IN TOUCH
                </button>
              </div>
            </div>
          ) : null}
        </div>
      </div>
    </section>
  )
}
