'use client'
import { Amenity, Media } from '@/payload-types'
import React, { useEffect, useRef, useState } from 'react'
import { GenericImage } from '../Generic'
import { BackArrowIcon, CloseModalIcon, DefaultAmenityIcon } from '@/icons/iconsGeneral2'
import { CloseIcon, SliderInnerArrows } from '@/icons/iconsGeneral'

interface IAmenities {
  standardAmenities?: (number | Amenity)[] | null
  otherAmenities?: (number | Amenity)[] | null
}

const Amenities = (props: IAmenities) => {
  const standardAmenitiesContainerRef = useRef<HTMLUListElement>(null)
  const [canScrollLeft, setCanScrollLeft] = useState(false)
  const [canScrollRight, setCanScrollRight] = useState(true)
  const [isModalOpen, setIsModalOpen] = useState(false)
  const { standardAmenities, otherAmenities } = props

  const openModal = () => {
    setIsModalOpen(true)
  }

  const closeModal = () => {
    setIsModalOpen(false)
  }

  const updateScrollState = () => {
    const container = standardAmenitiesContainerRef.current

    if (container) {
      setCanScrollLeft(container.scrollLeft > 0)
      setCanScrollRight(container.scrollLeft + container.clientWidth < container.scrollWidth)
    }
  }

  const scroll = (direction: 'left' | 'right') => {
    const container = standardAmenitiesContainerRef.current
    if (container) {
      const scrollAmount = 200 // px
      container.scrollBy({
        left: direction === 'left' ? -scrollAmount : scrollAmount,
        behavior: 'smooth',
      })
    }
  }

  const amenityGroupToJSX = ({ title, amenityList }: { title: string; amenityList: Amenity[] }) => {
    return (
      <div className="border-t border-primaryCream py-[32px] flex flex-col gap-[16px]">
        <p className="font-canela-regular text-primaryText text-[20px] leading-[100%] ">{title}</p>

        <ul className="grid grid-cols-1 xl:grid-cols-2 gap-[16px]">
          {amenityList.map((amenity, index) => {
            const amenityImageUrl = (amenity?.amenityImage as Media)?.url

            return (
              <li
                key={`ag-${title}-${index}`}
                className="flex items-center justify-start gap-[16px] "
              >
                {amenityImageUrl ? (
                  <GenericImage
                    src={amenityImageUrl}
                    fill
                    alt="amenityImage"
                    wrapperClassName="size-[32px] relative object-contain "
                  />
                ) : (
                  <DefaultAmenityIcon styleClass="size-[32px]" />
                )}

                <p className="font-calibre-regular text-primaryText text-[18px] leading-[27px] ">
                  {amenity?.title}
                </p>
              </li>
            )
          })}
        </ul>
      </div>
    )
  }

  // standardAmenities
  const standardAmenitiesList = (standardAmenities as Amenity[])?.map((amenity, index) => {
    const amenityImageUrl = (amenity?.amenityImage as Media).url

    return (
      <li
        key={`sa-${index}`}
        className="flex flex-col items-center justify-top min-w-[130px] gap-[16px] pt-[5px] pb-[18px]"
      >
        <div className="size-[55px] rotate-[45deg] rounded-[16px] bg-[#D3E1E6] flex justify-center items-center">
          {amenityImageUrl ? (
            <GenericImage
              src={amenityImageUrl}
              fill
              alt="amenityImage"
              wrapperClassName="size-[32px]  relative object-contain rotate-[-45deg]"
            />
          ) : (
            <DefaultAmenityIcon styleClass="size-[32px]" />
          )}
        </div>
        <p className="font-calibre-regular text-primaryText text-[18px] leading-[18px] text-center">
          {amenity.title}
        </p>
      </li>
    )
  })

  const standardAmenitiesModalList = (standardAmenities as Amenity[])?.map((amenity, index) => {
    const amenityImageUrl = (amenity?.amenityImage as Media).url

    return (
      <li key={`sa-m-${index}`} className="flex gap-[16px] items-center">
        <div className="size-[32px] rounded-[4px]  bg-[#D3E1E6] flex justify-center items-center">
          {amenityImageUrl ? (
            <GenericImage
              src={amenityImageUrl}
              fill
              alt="amenityImage"
              wrapperClassName="size-[20px]  relative object-contain "
            />
          ) : (
            <DefaultAmenityIcon styleClass="size-[20px]" />
          )}
        </div>
        <p className="font-calibre-regular text-primaryText text-[18px] leading-[27px] text-center">
          {amenity.title}
        </p>
      </li>
    )
  })

  // otherAmenities
  const otherAmenitiesList = (otherAmenities as Amenity[])?.map((amenity, index) => {
    const amenityImageUrl = (amenity?.amenityImage as Media)?.url

    return (
      <li key={`oa-${index}`} className="flex gap-[16px] items-center justify-start">
        {amenityImageUrl ? (
          <GenericImage
            src={amenityImageUrl}
            fill
            alt="amenityImage"
            wrapperClassName="size-[32px]  relative object-contain "
          />
        ) : (
          <DefaultAmenityIcon styleClass="size-[32px]" />
        )}

        <p className="font-calibre-regular  text-[18px] leading-[18px] text-primaryText">
          {amenity.title}
        </p>
      </li>
    )
  })

  // categorized modal list amenities
  const groupedAmenities = otherAmenities?.reduce(
    (groupedAmenities, amenity) => {
      const amenityObject = amenity as Amenity
      const type = amenityObject.type
      if (!groupedAmenities[type]) {
        groupedAmenities[type] = []
      }
      groupedAmenities[type].push(amenityObject)
      return groupedAmenities
    },
    {} as Record<string, Amenity[]>,
  )

  const kitchenAmenities = groupedAmenities?.kitchenAmenities
    ? amenityGroupToJSX({ title: 'Kitchen', amenityList: groupedAmenities?.kitchenAmenities })
    : null

  const bathroomAmenities = groupedAmenities?.bathroomAmenities
    ? amenityGroupToJSX({ title: 'Bathroom', amenityList: groupedAmenities?.bathroomAmenities })
    : null

  const techAndTVAmenities = groupedAmenities?.techAndTVAmenities
    ? amenityGroupToJSX({ title: 'Tech & TV', amenityList: groupedAmenities?.techAndTVAmenities })
    : null

  const laundryAndLinenAmenities = groupedAmenities?.laundryAndLinenAmenities
    ? amenityGroupToJSX({
        title: 'Laundry & Linen',
        amenityList: groupedAmenities?.laundryAndLinenAmenities,
      })
    : null

  const utilitiesAndSecurityAmenities = groupedAmenities?.utilitiesAndSecurityAmenities
    ? amenityGroupToJSX({
        title: 'Utilities & Security',
        amenityList: groupedAmenities?.utilitiesAndSecurityAmenities,
      })
    : null

  const kidsAndDogsAmenities = groupedAmenities?.kidsAndDogsAmenities
    ? amenityGroupToJSX({
        title: 'Kids & Dogs',
        amenityList: groupedAmenities?.kidsAndDogsAmenities,
      })
    : null

  useEffect(() => {
    const container = standardAmenitiesContainerRef.current
    if (container) {
      updateScrollState()
      container.addEventListener('scroll', updateScrollState)
      window.addEventListener('resize', updateScrollState)
    }
    return () => {
      container?.removeEventListener('scroll', updateScrollState)
      window.removeEventListener('resize', updateScrollState)
    }
  }, [])

  useEffect(() => {
    if (isModalOpen) {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = ''
    }
  }, [isModalOpen])

  return (
    <section
      data-anchor="amenities"
      data-label="Amenities"
      className="anchor_section scroll-mt-[95px] flex-1 px-[15px] py-[24px] xl:p-[24px] flex flex-col gap-[24px] bg-[#f6f1ec] rounded-[8px]"
    >
      <h2 className="font-canela-regular text-[24px] leading-[29px] xl:text-[30px] xl:leading-[42px]">
        Amenities
      </h2>

      <div className="flex flex-col gap-[16px] relative">
        <h3 className="font-calibre-semibold text-primaryText text-[20px] leading-[20px]">
          YA Standard Amenities
        </h3>
        {/* mobile */}
        <ul className="flex flex-col xl:hidden items-start justify-center gap-[16px] [&_div]:rounded-[4px] [&_li]:justify-center">
          {standardAmenitiesModalList}
        </ul>
        {/* desktop */}
        <ul
          ref={standardAmenitiesContainerRef}
          className="hidden group md:flex gap-[16px] list-none overflow-x-auto hide_scroll_bar"
        >
          {[...standardAmenitiesList]}

          <button
            onClick={() => scroll('left')}
            className={`hidden rotate-[180deg] group-hover:block absolute top-[50%] translate-y-[-50%] left-0 ${canScrollLeft ? 'opacity-100' : 'opacity-20 pointer-events-none'}`}
          >
            <SliderInnerArrows styleClass={``} />
          </button>

          <button
            onClick={() => scroll('right')}
            className={`hidden group-hover:block absolute top-[50%] translate-y-[-50%] right-0 ${canScrollRight ? 'opacity-100' : 'opacity-20 pointer-events-none'}`}
          >
            <SliderInnerArrows styleClass={``} />
          </button>
        </ul>
      </div>

      {/* mobile divider */}
      <div className="lg:hidden bg-[#BEC4BF] h-[1px]">{''}</div>

      <div className="flex flex-col gap-[16px]">
        <h3 className="font-calibre-semibold text-primaryText text-[20px] leading-[20px]">
          Other Amenities
        </h3>

        <ul className="grid grid-cols-1 xl:grid-cols-3 gap-x-[24px] gap-y-[8px]">
          {otherAmenitiesList.slice(0, 6)}
        </ul>

        <button
          onClick={openModal}
          className="mx-auto xl:mx-[unset] border border-primaryText w-fit font-calibre-semibold text-primaryText text-[20px] leading-[100%] tracking-[2px] px-[48px] py-[16px] rounded-full"
        >
          <p>SHOW&nbsp;ALL</p>
        </button>
      </div>

      {/* modal wrapper */}
      <div
        onClick={closeModal}
        className={`fixed inset-0 flex justify-center xl:py-[64px] items-end xl:items-center bg-[#000000CC] z-[120] transition-[opacity,transform] duration-700 ease-in-out ${
          isModalOpen
            ? 'opacity-100 translate-y-[0] xl:translate-y-[unset] xl:translate-x-[0]'
            : 'pointer-events-none opacity-0 translate-y-[100%] xl:translate-y-[unset] xl:translate-x-[100%]'
        }`}
      >
        {/* modal */}
        <div
          onClick={(e) => e.stopPropagation()}
          className="w-full xl:w-[650px] h-[100svh] xl:h-[calc(100svh-128px)] bg-primaryWhite xl:rounded-[16px] pb-[32px]"
        >
          {/* modal heading */}
          <div className="w-full py-[20px] xl:py-[16px] border-b-[#B4AAA1] border-b  text-center relative">
            <h3 className="font-canela-regular text-[20px] leading-[24px] xl:text-[30px] xl:leading-[42px] text-primaryText">
              Amenities
            </h3>

            <button
              onClick={closeModal}
              className="absolute top-[16px] left-[15px] xl:top-[25px] xl:right-[28px] rounded-full p-[4px] "
            >
              <CloseModalIcon styleClass="hidden xl:block size-[24px]" />

              <BackArrowIcon styleClass=" xl:hidden size-[20px]" />
            </button>
          </div>

          {/* modal content */}
          <div className="w-full h-full pb-[16px] xl:pb-[unset] xl:h-[calc(100%-128px)] px-[24px] overflow-y-scroll hide_scroll_bar ">
            {/* standard amenities */}
            <div className="flex flex-col gap-[16px] xl:px-[24px] py-[32px] ">
              <p className="font-canela-regular text-[20px] leading-[100%] text-primaryText">
                YA Standard Amenities
              </p>

              <ul className="grid grid-cols-1 xl:grid-cols-2 gap-[16px] ">
                {[...standardAmenitiesModalList]}
              </ul>
            </div>

            {/* kitchen amenities */}
            {kitchenAmenities && kitchenAmenities}

            {/* bathroom amenities */}
            {bathroomAmenities && bathroomAmenities}

            {/* tech and tv amenities */}
            {techAndTVAmenities && techAndTVAmenities}

            {/* laundry and linen amenities */}
            {laundryAndLinenAmenities && laundryAndLinenAmenities}

            {/* utilities and security amenities */}
            {utilitiesAndSecurityAmenities && utilitiesAndSecurityAmenities}

            {/* kids and dogs amenities */}
            {kidsAndDogsAmenities && kidsAndDogsAmenities}
          </div>
        </div>
      </div>
    </section>
  )
}

export default Amenities
