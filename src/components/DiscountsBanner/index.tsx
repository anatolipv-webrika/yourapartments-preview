import React from 'react'
import { GenericImage } from '../Generic'
import { convertLexicalToPlaintext } from '@payloadcms/richtext-lexical/plaintext'
import { Divide } from 'lucide-react'

interface IDiscountsBanner {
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
  discountOffers?:
    | {
        discount?: string | null
        condition?: string | null
        id?: string | null
      }[]
    | null
}
const DiscountsBanner = (props: IDiscountsBanner) => {
  const { heading, discountOffers } = props

  const offers = discountOffers?.map((offer, index) => {
    return (
      <div
        key={`do-${index}`}
        className="flex flex-col lg:flex-row items-center lg:items-start lg:gap-[8px] relative p-[15px]"
      >
        <p className="font-calibre-semibold text-primaryText text-[18px]  leading-[27px]">
          {offer.discount}
        </p>
        <p className="font-calibre-regular text-primaryText text-[18px]  leading-[27px]">
          {offer.condition}
        </p>
      </div>
    )
  })
  return !!heading && !!discountOffers?.length ? (
    <section className="relative flex flex-col lg:flex-row px-[15px] py-[6px] xl:p-[16px] items-center justify-between rounded-[8px] overflow-hidden">
      <GenericImage
        src="/images/red-bg.png"
        alt="background"
        fill
        wrapperClassName="absolute inset-0 object-cover"
        imageClassName="w-full h-full object-cover object-top"
        sizes="(max-width: 768px) 100vw"
      />

      {!!heading && (
        <h2 className=" relative font-canela-regular text-[18px] leading-[30px] text-primaryText text-center lg:text-left">
          {convertLexicalToPlaintext({ data: heading })}
        </h2>
      )}

      {!!discountOffers?.length && (
        <div className="flex gap-[16px] justify-between xl:justify-center items-center mt-4 lg:mt-[unset]">
          {offers}
        </div>
      )}
    </section>
  ) : null
}

export default DiscountsBanner
