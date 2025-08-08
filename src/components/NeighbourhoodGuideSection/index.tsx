'use client'
import { Blog, Media, Page, Post } from '@/payload-types'
import React, { useState } from 'react'
import RichText from '../RichText'
import { ParkingIcon } from '@/icons/iconsGeneral2'
import Link from 'next/link'
import { buttonVariants } from '../ui/button'
import { generateHref } from '@/utilities/generateHref'
import { GenericImage } from '../Generic'
import Slider, { Settings } from 'react-slick'

interface INeighbourhoodGuideSection {
  title?: string | null | undefined
  sectionTitle?:
    | {
        [k: string]: unknown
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
      }
    | null
    | undefined
  content?:
    | {
        [k: string]: unknown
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
      }
    | null
    | undefined
  mediaArray?:
    | {
        file: number | Media
        id?: string | null
      }[]
    | null
    | undefined
  link?:
    | {
        type?: ('reference' | 'custom' | 'anchorSectionId') | null
        newTab?: boolean | null
        reference?:
          | ({
              relationTo: 'pages'
              value: number | Page
            } | null)
          | ({
              relationTo: 'posts'
              value: number | Post
            } | null)
          | ({
              relationTo: 'locations'
              value: number | Location
            } | null)
          | ({
              relationTo: 'blog'
              value: number | Blog
            } | null)
        url?: string | null
        label: string
        appearance?: ('default' | 'outline') | null
      }
    | null
    | undefined
}

const NeighbourhoodGuideSection = (props: any) => {
  const [imageIndex, setImageIndex] = useState(1)
  const settings: Settings = {
    slidesToShow: 1,
    slidesToScroll: 1,
    arrows: false,
    afterChange: (index) => {
      setImageIndex(index + 1)
    },
  }

  const imageSlides = props.mediaArray?.map((item: any) => {
    return !!item.file.url ? (
      <div className="relative w-full h-full">
        <GenericImage
          src={item.file.url}
          alt="image"
          fill
          imageClassName="w-full h-full object-cover"
          wrapperClassName="h-[259px] xl:h-[226px] w-full lg:w-full relative rounded-[8px] overflow-hidden"
        />
      </div>
    ) : null
  })
  return (
    <section
      data-anchor="neighbourhood-guide"
      data-label="Neighbourhood Guide"
      className={`anchor_section scroll-mt-[95px] flex flex-col gap-[44px]`}
    >
      <h2 className="font-baysoir-regular text-[40px] xl:text-[60px] leading-[35px] xl:leading-[120%] tracking-[0] text-primaryText">
        {props.title}
      </h2>

      <div className="bg-[#597461] rounded-[8px] p-[15px] xl:p-[24px] flex flex-col gap-[27px]">
        <div className="flex justify-between items-start gap-[30px]">
          {!!props.sectionTitle && (
            <RichText
              className="[&_em]:font-baysoir-regular text-white [&_em]:text-primaryYellow [&_em]:text-[32px] xl:[&_em]:text-[40px]  leading-[29px] xl:leading-[42px] font-canela-regular text-[30px]"
              data={props.sectionTitle}
              enableGutter={false}
              enableProse={false}
            />
          )}

          <ParkingIcon styleClass="size-[32px]" />
        </div>

        <div className="flex flex-col xl:flex-row gap-[32px]">
          <div className="relative xl:flex-[2] h-full  flex rounded-[8px] overflow-hidden">
            <Slider className="w-full h-full relative" {...settings}>
              {imageSlides}
            </Slider>

            {/* counter */}
            <p className="absolute bottom-[8px] right-[8px] rounded-full px-[10px] py-[4px] text-white bg-[#00000080] font-calibre-regular text-[16px]">
              {imageIndex}&nbsp;/&nbsp;{props.mediaArray?.length}
            </p>
          </div>

          <div className="flex-[3] flex flex-col gap-[16px]">
            {!!props.content && (
              <RichText
                className="text-white font-calibre-regular text-[18px] leading-[27px] "
                data={props.content}
                enableGutter={false}
                enableProse={false}
              />
            )}

            {!!props.link && (
              <Link
                href={generateHref({ link: props.link })}
                className={`uppercase w-fit !text-[20px] ${buttonVariants({ variant: 'default', size: 'default' })}`}
              >
                {props.link.label}
              </Link>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}

export default NeighbourhoodGuideSection
