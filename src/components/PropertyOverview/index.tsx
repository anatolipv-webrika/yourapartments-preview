import React from 'react'
import RichText from '@/components/RichText'
import { HandsKeyIcon } from '@/icons/iconsGeneral2'
import GenericImage from '../Generic/GenericImage'

interface IPropertyOverviewBanner {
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
  content?: {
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
}
const PropertyOverviewBanner = (props: IPropertyOverviewBanner) => {
  return props.title && props.content ? (
    <section className="relative rounded-[8px] bg-transparent flex flex-col gap-[36px] overflow-hidden p-[24px] w-full">
      <GenericImage
        src="/images/navi-green-bg.png"
        alt="background"
        fill
        wrapperClassName="absolute inset-0 object-cover"
        imageClassName="w-full h-full object-cover object-top"
        sizes="(max-width: 768px) 100vw"
      />

      <div className="relative w-full flex gap-[50px] justify-between [&_em]:font-baysoir-regular text-white [&_em]:text-primaryYellow [&_em]:text-[32px] xl:[&_em]:text-[40px] leading-[29px] xl:leading-[42px] font-canela-regular text-[24px] xl:text-[30px] ">
        <RichText data={props.title} enableGutter={false} enableProse={false} />

        <HandsKeyIcon styleClass="size-[30px]" />
      </div>

      <div className="relative">
        <RichText
          data={props.content}
          enableGutter={false}
          enableProse={false}
          className="font-calibre-regular text-[18px] leading-[27px] text-white"
        />
      </div>
    </section>
  ) : null
}

export default PropertyOverviewBanner
