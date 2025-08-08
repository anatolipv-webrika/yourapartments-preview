'use client'

import { TEXT_CLASSNAMES } from '@/components/Tokens/Text'
import { Media, SectionBlock } from '@/payload-types'
import RichText from '@/components/RichText'
import Slider from 'react-slick'
import 'slick-carousel/slick/slick.css'
import 'slick-carousel/slick/slick-theme.css'

import React from 'react'
import { GenericImage } from '@/components/Generic'
import { InstagramIcon } from '@/icons/iconsGeneral'
import Link from 'next/link'
import { generateHref, LinkObject } from '@/utilities/generateHref'

export const InfoAndSlider: React.FC<SectionBlock> = (props) => {
  const sliderContent = props?.components?.map((component, i) => {
    const file = component?.media?.[0]?.file as Media

    return (
      <li className="w-full relative" key={component?.id}>
        <GenericImage
          src={file?.url || ''}
          alt={file?.alt || ''}
          fill={true}
          wrapperClassName="w-full h-full min-h-[316px]"
          imageClassName="w-full h-full object-cover"
          sizes="(max-width: 768px) 100vw (max-width: 1200px) 50vw, 33vw"
        />
        <Link
          href={
            generateHref(component?.links?.[0] as LinkObject) ||
            'https://www.instagram.com/yourapartmentuk/'
          }
          className="absolute right-2 bottom-2 z-[3]"
        >
          <InstagramIcon />
        </Link>
      </li>
    )
  })

  return (
    <section className="w-full py-[40px] xl:py-[80px] flex flex-col">
      <div className="w-full content_wrapper flex flex-col md:flex-row md:justify-between md:items-center pb-4 md:pb-10 border-b-[1px] mb-6 border-gray-500">
        {props?.heading && (
          <div className="w-fit relative z-[2]">
            <RichText
              className={`font-baysoir-regular ${TEXT_CLASSNAMES.heading_l_baysoir} text-primaryOrange`}
              data={props.heading}
            />
          </div>
        )}

        {!!props?.links?.length && (
          <ul className="w-fit ml-auto md:ml-[unset]">
            <li>
              <a
                href={props?.links?.[0]?.link?.url || 'https://www.instagram.com/yourapartmentuk/'}
                className="text-primaryOrange font-canela-regular text-[25px] hover:underline"
              >
                {props?.links?.[0]?.link?.label || 'Follow us'}
              </a>
            </li>
          </ul>
        )}
      </div>

      <div className="w-full py-[30px]">
        <Slider
          dots={false}
          infinite={true}
          speed={500}
          slidesToShow={4}
          slidesToScroll={1}
          centerMode={true}
          centerPadding="75px"
          pauseOnHover={true}
          responsive={[
            {
              breakpoint: 1280,
              settings: {
                slidesToShow: 2,
                slidesToScroll: 1,
                infinite: true,
                dots: false,
                centerPadding: '36px',
              },
            },
            {
              breakpoint: 768,
              settings: {
                slidesToShow: 1,
                slidesToScroll: 1,
                infinite: true,
                dots: false,
                centerPadding: '24px',
              },
            },
          ]}
        >
          {sliderContent}
        </Slider>
      </div>
    </section>
  )
}
