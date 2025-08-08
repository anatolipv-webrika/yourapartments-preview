'use client'

import { Amenity, Location, Media, Property } from '@/payload-types'
import React, { useState } from 'react'
import { GenericImage } from '../Generic'
import { SliderInnerArrows } from '@/icons/iconsGeneral'
import { useSearchParams } from 'next/navigation'
import Link from 'next/link'
import { usePropertySlug } from '@/hooks/usePropertySlug'

const PropertyCard = ({ property }: { property: Property }) => {
  const [currentImage, setCurrentImage] = useState(0)
  const [imageHover, setImageHover] = useState(false)
  const file = property?.cardData?.mediaArray?.[currentImage]?.file as Media

  const extension = usePropertySlug()

  const featuresContent = property?.cardData?.features?.map((feature, index) => {
    return (
      <p
        key={(feature as Amenity)?.id || index}
        className="text-[16px] font-calibre-regular text-primaryText  rounded-[4px] h-[26px] bg-primaryCream text-center px-2"
      >
        {(feature as Amenity).title}
      </p>
    )
  })

  const featuresLeftUnshowed = property?.cardData?.features?.length
    ? property?.cardData?.features?.length - 3
    : 0

  const searchParams = useSearchParams()
  const amenitiesFiltersIds = searchParams.getAll('amenities')?.[0]?.split('-')

  const apartamentsContent = property?.apartments?.apartments
    ?.filter((apartment) => {
      if (!searchParams.get('typeOfPlace')) return true
      return (
        apartment.typeOfPlace?.toLowerCase() ===
        searchParams.get('typeOfPlace')?.toLowerCase()?.split(' ')?.join('')
      )
    })
    ?.filter((apartment) => {
      if (!amenitiesFiltersIds) return true
      if (!apartment.amenities) return true
      return apartment.amenities.some((amenity) =>
        amenitiesFiltersIds?.includes((amenity as Amenity).id.toString()),
      )
    })
    ?.filter((apartment) => {
      if (!searchParams.get('bedrooms')) return true

      return apartment.bedrooms === Number(searchParams.get('bedrooms'))
    })
    ?.filter((apartment) => {
      if (!searchParams.get('bathrooms')) return true

      return apartment.bathrooms === Number(searchParams.get('bathrooms'))
    })
    ?.filter((apartment) => {
      if (!searchParams.get('beds')) return true

      let numberOfBeds = 0
      if (apartment?.beds?.doubleBeds) numberOfBeds += apartment?.beds?.doubleBeds
      if (apartment?.beds?.doubleSofaBeds) numberOfBeds += apartment?.beds?.doubleSofaBeds
      if (apartment?.beds?.kingBeds) numberOfBeds += apartment?.beds?.kingBeds

      return numberOfBeds === Number(searchParams.get('beds'))
    })
    .map((apartment, index) => {
      const apartmentsStatus = 'status' in apartment ? apartment.status : 'available'

      return (
        <article
          key={apartment?.id || index}
          className={`w-[150px] min-w-[150px] flex gap-4 ${index > 0 && 'pl-4'}
        ${apartmentsStatus === 'unavailable' && 'opacity-30'}
        `}
        >
          <div className="w-full flex flex-col gap-1">
            <h5 className="text-primaryText font-calibre-semibold text-[16px]  line-clamp-2 font-[500]">
              {apartment?.title}
            </h5>

            <p className="text-primaryText font-calibre-regular text-[16px] ">
              from <span className="font-canela-regular">£{apartment?.price}</span> /night
            </p>
          </div>

          <div className="w-[1px] h-[52px] bg-primaryCream"></div>
        </article>
      )
    })

  const locationParentSrc = property?.locationParent as Location

  return (
    <>
      {!!apartamentsContent && apartamentsContent?.length > 0 ? (
        <article
          className="w-full flex flex-col lg:flex-row justify-between items-stretch gap-6 xl:hover:shadow-lg"
          onMouseEnter={() => {
            const target = document?.querySelector(`#marker-${property?.id}`) as HTMLDivElement

            if (target) {
              target.classList.add('!bg-primaryText')
              target.classList.add('!text-white')

              const target2 = target?.querySelectorAll(
                '.REF_marker_triangle',
              ) as NodeListOf<HTMLDivElement>

              target2.forEach((item) => item.classList.add('!bg-primaryText'))
            }
          }}
          onMouseLeave={() => {
            const target = document?.querySelector(`#marker-${property?.id}`) as HTMLDivElement

            if (target) {
              target.classList.remove('!bg-primaryText')
              target.classList.remove('!text-white')

              const target2 = target?.querySelectorAll(
                '.REF_marker_triangle',
              ) as NodeListOf<HTMLDivElement>

              target2.forEach((item) => item.classList.remove('!bg-primaryText'))
            }
          }}
        >
          <div
            className="h-auto lg:w-[321px] lg:min-w-[321px] aspect-[3.2/2.5] relative overflow-hidden rounded-[8px]"
            onMouseEnter={() => setImageHover(true)}
            onMouseLeave={() => setImageHover(false)}
          >
            <div className="absolute z-[2] bottom-2 right-2 bg-[#43382FCC] flex justify-center items-center px-1 rounded-full">
              <p className="text-[16px] font-calibre-regular  text-white min-w-[52px] text-center">
                {currentImage + 1} / {property?.cardData?.mediaArray?.length}
              </p>
            </div>

            <button
              className={`absolute top-[50%] translate-y-[-50%] left-2 z-[2] rotate-180 transition-[transform,opacity] hover:opacity-100 duration-500 ${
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
              className={`absolute top-[50%] translate-y-[-50%] right-2 z-[2] transition-[transform,opacity] duration-500  hover:opacity-100 ${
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

          <div className="w-full flex-1 flex flex-col gap-4 md:py-6 xl:max-w-[calc(100%-345px)] px-[15px] md:px-[unset]">
            {property?.title && (
              <Link href={`/locations/${locationParentSrc.slug}/${property?.slug}?${extension}`}>
                <h3 className="text-[20px] font-canela-regular text-primaryText md:max-w-[90%]">
                  {property?.title}
                </h3>
              </Link>
            )}
            {property?.cardData?.description && (
              <p className="text-[16px] font-calibre-regular text-primaryText  md:max-w-[90%]">
                {property?.cardData?.description}
              </p>
            )}
            {!!property?.cardData?.features?.length && (
              <div className="flex flex-wrap gap-2 items-center mb-2">
                {featuresContent?.slice(0, 3)}
                {featuresLeftUnshowed > 0 && (
                  <p className="text-[16px] font-calibre-regular text-primaryText  rounded-[4px] h-[26px] bg-primaryCream text-center px-2">
                    +{featuresLeftUnshowed}
                  </p>
                )}
              </div>
            )}
            {!!property?.apartments?.apartments?.length && (
              <div className="w-full flex scroll_inside_x">{apartamentsContent}</div>
            )}
          </div>
        </article>
      ) : null}
    </>
  )
}

export default PropertyCard
