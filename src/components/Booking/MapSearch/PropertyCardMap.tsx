'use client'

import { GenericImage } from '@/components/Generic'
import { buttonVariants } from '@/components/ui/button'
import { usePropertySlug } from '@/hooks/usePropertySlug'
import { CloseClear, SliderInnerArrows } from '@/icons/iconsGeneral'
import { Location, Media, Property } from '@/payload-types'
import { Button } from '@payloadcms/ui'
import Link from 'next/link'
import React, { useState } from 'react'

const PropertyCardMap = ({
  property,
  setActiveOpenIdHandler,
}: {
  property: Property
  setActiveOpenIdHandler: (id: number | null) => void
}) => {
  const [currentImage, setCurrentImage] = useState(0)
  const [imageHover, setImageHover] = useState(false)
  const file = property?.cardData?.mediaArray?.[currentImage]?.file as Media

  const prices = property.apartments?.apartments?.map((apartment) => apartment.price)
  const minPrice = !!prices?.length ? Math.min(...prices) : 200

  const parentLocationSrc = property.locationParent as Location

  const extension = usePropertySlug()

  const linkHref = `/locations/${parentLocationSrc?.slug}/${property?.slug}?${extension}`

  return (
    <article
      className="w-full flex flex-col lg:flex-row justify-between items-stretch 
    gap-6 shadow-lg bg-white rounded-[8px] xl:max-w-[560px] xl:h-[205px] relative"
    >
      <button
        className="absolute z-[2] top-[10px] right-[10px] flex justify-center items-center border-[1px]
         border-primaryText p-[1px] rounded-[8px] rotate-[45deg] hover:opacity-80"
        onClick={() => setActiveOpenIdHandler(null)}
      >
        <div className="rotate-[-45deg]">
          <CloseClear />
        </div>
      </button>
      <div
        className="w-full h-[200px] xl:h-[205px] xl:w-[187px] min-w-[187px] relative"
        onMouseEnter={() => setImageHover(true)}
        onMouseLeave={() => setImageHover(false)}
      >
        <div className="absolute z-[2] bottom-2 right-2 bg-[#43382FCC] flex justify-center items-center px-1 rounded-full">
          <p className="text-[16px] font-calibre-regular  text-white min-w-[52px] text-center">
            {currentImage + 1} / {property?.cardData?.mediaArray?.length}
          </p>
        </div>

        <button
          className={`absolute top-[50%] translate-y-[-50%] left-2 z-[2] rotate-180 transition-[transform,opacity] duration-500 hover:opacity-100 ${
            imageHover ? 'opacity-80 pointer-events-auto' : 'opacity-0 pointer-events-none'
          }`}
          onClick={() => {
            if (!property?.cardData?.mediaArray?.length) return
            if (currentImage === 0) {
              setCurrentImage(property?.cardData?.mediaArray?.length - 1)

              return
            }

            setCurrentImage(currentImage - 1)
          }}
        >
          <SliderInnerArrows />
        </button>

        <button
          className={`absolute top-[50%] translate-y-[-50%] right-2 z-[2] transition-[transform,opacity] duration-500 hover:opacity-100 ${
            imageHover ? 'opacity-80 pointer-events-auto' : 'opacity-0 pointer-events-none'
          }`}
          onClick={() => {
            if (!property?.cardData?.mediaArray?.length) return
            if (currentImage === property?.cardData?.mediaArray?.length - 1) {
              setCurrentImage(0)

              return
            }

            setCurrentImage(currentImage + 1)
          }}
        >
          <SliderInnerArrows />
        </button>

        <GenericImage
          src={file?.url || ''}
          alt={file?.alt || ''}
          fill={true}
          wrapperClassName="w-full h-full relative"
          imageClassName="w-full h-full object-cover"
          sizes="(max-width: 768px) 100vw (max-width: 1200px) 50vw, 33vw"
        />
      </div>

      <div className="flex flex-col gap-4 pb-[24px] xl:py-6 w-full xl:min-w-[350px] min-w-[300px] px-[15px] xl:px-[unset]">
        {property?.title && (
          <h3 className="text-[20px] font-canela-regular text-primaryText xl:pr-[56px] xl:line-clamp-1">
            {property?.title}
          </h3>
        )}
        {property?.cardData?.description && (
          <p className="text-[16px] font-calibre-regular text-primaryText md:max-w-[90%] line-clamp-3">
            {property?.cardData?.description}
          </p>
        )}
        <div className="w-full flex justify-between items-center xl:pr-6 mt-3">
          <p className="text-[16px] font-calibre-regular text-primaryText">
            from <span className="font-canela-medium">£{minPrice.toFixed(0)} </span>/night
          </p>

          <Link href={linkHref}>
            <Button
              className={`!h-[32px] !px-[25px] !text-[15px]
                ${buttonVariants({
                  variant: 'link',
                  size: 'sm',
                })}`}
            >
              EXPLORE
            </Button>
          </Link>
        </div>
      </div>
    </article>
  )
}

export default PropertyCardMap
