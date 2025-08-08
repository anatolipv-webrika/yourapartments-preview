'use client'
import { Media } from '@/components/Media'
import { ImageIcon } from '@/icons/iconsGeneral2'
import { convertLexicalToPlaintext } from '@payloadcms/richtext-lexical/plaintext'
import React from 'react'
import { Media as MediaInterface } from '@/payload-types'
import { LocationButton, ShareModalButton } from '@/components/Custom'
import Slider, { Settings } from 'react-slick'
import { GenericImage } from '@/components/Generic'
interface IPropertyHero {
  heading?: {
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
  propertyAddress?: string | null
  media: number | MediaInterface
  mediaArray?:
    | {
        file: number | MediaInterface
        id?: string | null
      }[]
    | null
}

const PropertyHero = (props: IPropertyHero) => {
  const [imageIndex, setImageIndex] = React.useState(1)

  const settings: Settings = {
    slidesToShow: 1,
    slidesToScroll: 1,
    arrows: false,
    afterChange: (index) => {
      setImageIndex(index + 1)
    },
  }

  const mobileSliderSlides = props.mediaArray?.map((item) => {
    const file = item?.file as MediaInterface
    return (
      <GenericImage
        key={item.id}
        src={file.url || ''}
        alt={file.alt || 'slide'}
        wrapperClassName="w-full h-[415px] relative overflow-hidden"
        fill={true}
        imageClassName="w-full h-full object-cover"
        sizes="(max-width: 768px) 100vw"
      />
    )
  })

  return (
    <div className="flex flex-col gap-[24px] relative">
      {/* mobile galery */}
      <div className="block xl:hidden w-full max-h-[415px] relative">
        <Slider className="relative h-full" {...settings}>
          {mobileSliderSlides}
        </Slider>

        <p className="absolute bottom-[16px] right-[15px] rounded-full px-[10px] py-[4px] text-white bg-[#00000080] font-calibre-regular text-[16px]">
          {imageIndex}&nbsp;/&nbsp;{props.mediaArray?.length}
        </p>
      </div>

      {/* title and buttons */}
      <div className="content_wrapper flex flex-col gap-[10px] xl:flex-row xl:justify-between">
        {props.heading && (
          <hgroup className="flex flex-col gap-[20px] xl:gap-[24px]">
            <h1 className="font-canela-medium text-[36px] leading-[100%] xl:text-[48px] xl:leading-[62px] text-primaryText">
              {convertLexicalToPlaintext({ data: props.heading })}
            </h1>

            {props.propertyAddress && (
              <p className="font-calibre-regular text-[20px] leading-[30px] text-primaryText">
                {props.propertyAddress}
              </p>
            )}
          </hgroup>
        )}

        <div className="flex self-stretch items-end gap-[16px] box-border">
          <LocationButton />

          <ShareModalButton />
        </div>
      </div>

      {/* gallery desktop*/}
      <div className="content_wrapper  hidden xl:flex h-[504px] gap-[16px] relative">
        <div className="relative flex-[2] rounded-[8px] overflow-hidden">
          <Media
            fill
            imgClassName="object-cover absolute inset-0"
            priority
            resource={props.media}
            backgroundOverlay={false}
          />
        </div>

        {props?.mediaArray && props.mediaArray.length > 1 && (
          <div className="flex flex-col flex-1 gap-[16px]">
            <div className="flex-1 relative overflow-hidden rounded-[8px] ">
              <Media
                fill
                imgClassName="object-cover absolute inset-0"
                priority
                resource={props.mediaArray[0]?.file}
                backgroundOverlay={false}
              />
            </div>

            <div className="flex-1 relative overflow-hidden rounded-[8px] ">
              <Media
                fill
                imgClassName="object-cover absolute inset-0"
                priority
                resource={props.mediaArray[1]?.file}
                backgroundOverlay={false}
              />
            </div>
          </div>
        )}

        {/*desktop only - show all photos button*/}
        <button className="absolute bg-white bottom-[24px] right-[24px] flex h-[32px] items-center justify-center gap-[8px] font-calibre-semibold text-[15px] leading-[100%] tracking-[1.5px] text-primaryText border border-primaryText rounded-full pr-[25px] pl-[20px]">
          <div className="flex [&_svg]:size-[20px] items-center justify-center">
            <ImageIcon styleClass="size-[18px]" />
          </div>
          <p className="">SEE ALL PHOTOS</p>
        </button>
      </div>
      {/* gallery end */}
    </div>
  )
}

export default PropertyHero
