'use client'
import { GenericImage } from '@/components/Generic'
import { buttonVariants } from '@/components/ui/button'
import useCheckForQueryDifferences from '@/hooks/checkForQueryDifferences'
import { useAppSelector } from '@/hooks/redux-hooks'
import { BedIcon, CircleArrowUp } from '@/icons/iconsGeneral2'
import { Amenity, Media } from '@/payload-types'
import {
  setActiveDropdown,
  setSelectedApartment,
  setShowReserveModal,
} from '@/store/features/propertyPage'
import dayjs from 'dayjs'
import React, { useEffect, useState } from 'react'
import { useDispatch } from 'react-redux'
import Slider, { Settings } from 'react-slick'

interface ApartmentCardProps {
  title: string
  guests: number
  price: number
  taxIncluded?: ('true' | 'false') | null
  bedrooms?: number | null
  bathrooms?: number | null
  kitchens?: number | null
  apiId?: string | null
  beds?: {
    kingBeds?: number | null
    doubleBeds?: number | null
    doubleSofaBeds?: number | null
  }
  amenities?: (number | Amenity)[] | null
  mediaArray?:
    | {
        file: number | Media
        id?: string | null
      }[]
    | null
  id?: string | null
}

const ApartmentCard = (props: ApartmentCardProps) => {
  const [imageIndex, setImageIndex] = React.useState(1)
  const [nights, setNights] = useState(0)
  const [isCardOpen, setIsCardOpen] = useState<boolean>(false)
  const dispatch = useDispatch()
  const showMobileReserveModal = useAppSelector((state) => state.propertyPage.showReserveModal)
  const checkInDate = dayjs(useAppSelector((state) => state.bookingBar.calendar.checkIn)).format(
    'ddd, DD MMM',
  )
  const checkOutDate = dayjs(useAppSelector((state) => state.bookingBar.calendar.checkOut)).format(
    'ddd, DD MMM',
  )
  const selectedApartment = useAppSelector((state) => state.propertyPage.selectedApartment)
  const guests = useAppSelector((state) => state.bookingBar.guests)
  const { check } = useCheckForQueryDifferences()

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
          wrapperClassName="h-[259px] xl:h-[226px] w-full  relative rounded-[8px] overflow-hidden"
        />
      </div>
    ) : null
  })

  const amenitiesList = props.amenities?.map((element, index) => {
    const amenity = element as Amenity
    return (
      <li key={`amenity-${index}`} className="px-[10px] py-[8px] bg-primaryCream rounded-[4px]">
        <p className="font-calibre-regular text-[16px] leading-[100%] text-primaryText capitalize">
          {amenity.title}
        </p>
      </li>
    )
  })

  const handleReserveClick = () => {
    dispatch(setSelectedApartment(props))
    dispatch(setShowReserveModal(true))
  }

  useEffect(() => {
    if (checkInDate !== 'Invalid Date' && checkOutDate !== 'Invalid Date') {
      setNights(dayjs(checkOutDate).diff(checkInDate, 'days'))
    }
  }, [checkInDate, checkOutDate])

  useEffect(() => {
    if (showMobileReserveModal) {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = 'unset'
    }
  }, [showMobileReserveModal])

  return (
    <li className="relative w-full border-b border-[#B4AAA1]  py-[32px] xl:py-[40px] flex flex-col xl:flex-row gap-[16px] xl:gap-[32px]">
      <div className="hidden xl:block w-full h-[259px] xl:w-[301px] xl:h-[226px] rounded-[8px] relative overflow-hidden">
        <Slider className="w-full h-full relative" {...settings}>
          {imageSlides}
        </Slider>

        <p className="absolute bottom-[8px] right-[8px] rounded-full px-[10px] py-[4px] text-white bg-[#00000080] font-calibre-regular text-[16px]">
          {imageIndex}&nbsp;/&nbsp;{props.mediaArray?.length}
        </p>
      </div>

      {/* mobile */}
      <div className="flex flex-col gap-[8px] xl:hidden">
        <div className="flex justify-between items-start">
          <p className="block  font-canela-medium text-[20px] leading-[30px] text-primaryText">
            {props.title}
          </p>

          <button
            onClick={() => {
              setIsCardOpen(!isCardOpen)
            }}
            className="block  cursor-pointer"
          >
            <CircleArrowUp styleClass={`${!isCardOpen ? 'rotate-180' : ''} size-[20px]`} />
          </button>
        </div>

        {/* rooms */}
        {!isCardOpen && (
          <ul className="flex gap-[8px]">
            <li className="font-calibre-medium text-[16px]  leading-[19px]  text-primaryText">
              {props.guests}&nbsp;Guests
            </li>

            <li className="font-calibre-medium text-[16px]  leading-[19px]  text-primaryText">
              {props.bedrooms}&nbsp;{props.bedrooms == 1 ? 'Bedroom' : 'Bedrooms'}
            </li>

            <li className="font-calibre-medium text-[16px]  leading-[19px]  text-primaryText">
              {props.bathrooms}&nbsp;{props.bathrooms == 1 ? 'Bathroom' : 'Bathrooms'}
            </li>

            <li className="font-calibre-medium text-[16px] leading-[19px] text-primaryText">
              {props.kitchens}&nbsp;{props.kitchens == 1 ? 'Kitchen' : 'Kitchens'}
            </li>
          </ul>
        )}
      </div>

      {!isCardOpen && (
        <>
          {/* image closed card */}
          <div className="flex xl:hidden gap-[16px]">
            <GenericImage
              src={(props.mediaArray?.[0]?.file as Media)?.url || ''}
              alt={(props.mediaArray?.[0]?.file as Media)?.alt || ''}
              fill
              wrapperClassName="min-w-[100px] h-[75px] relative rounded-[5px] overflow-hidden"
              imageClassName="w-full h-full object-cover"
            />

            <div className="flex flex-col gap-[10px] items-center justify-center">
              {/* beds mobile closed card*/}
              <ul className="flex flex-wrap whitespace-pre-wrap gap-[8px]">
                {!!props.beds?.kingBeds && props.beds?.kingBeds > 0 && (
                  <li className="flex items-center justify-center gap-[8px]">
                    <BedIcon styleClass="size-[16px]" />
                    <p>{props.beds?.kingBeds}x&nbsp;King&nbsp;Bed</p>
                  </li>
                )}
                {!!props.beds?.doubleBeds && props.beds?.doubleBeds > 0 && (
                  <li className="flex items-center justify-center gap-[8px]">
                    <BedIcon styleClass="size-[16px]" />
                    <p>{props.beds?.doubleBeds}x&nbsp;Double&nbsp;Bed</p>
                  </li>
                )}
                {!!props.beds?.doubleSofaBeds && props.beds?.doubleSofaBeds > 0 && (
                  <li className="flex items-center justify-center gap-[8px]">
                    <BedIcon styleClass="size-[16px]" />
                    <p>{props.beds?.doubleSofaBeds}x&nbsp;Double&nbsp;Sofa&nbsp;Bed</p>
                  </li>
                )}
              </ul>

              {/* total mobile */}
              {nights > 0 && <p>Total&nbsp;£{nights * props.price}</p>}
            </div>
          </div>
        </>
      )}

      {isCardOpen && (
        <>
          <div className="w-full h-[259px] rounded-[8px] relative overflow-hidden">
            <Slider className="w-full h-full relative" {...settings}>
              {imageSlides}
            </Slider>

            <p className="absolute bottom-[8px] right-[8px] rounded-full px-[10px] py-[4px] text-white bg-[#00000080] font-calibre-regular text-[16px]">
              {imageIndex}&nbsp;/&nbsp;{props.mediaArray?.length}
            </p>
          </div>

          {/* rooms */}
          <ul className="flex w-full justify-between gap-[8px]">
            <li className="font-calibre-medium text-[16px]  leading-[19px]  text-primaryText">
              {props.guests}&nbsp;Guests
            </li>

            <li className="font-calibre-medium text-[16px]  leading-[19px]  text-primaryText">
              {props.bedrooms}&nbsp;{props.bedrooms == 1 ? 'Bedroom' : 'Bedrooms'}
            </li>

            <li className="font-calibre-medium text-[16px]  leading-[19px]  text-primaryText">
              {props.bathrooms}&nbsp;{props.bathrooms == 1 ? 'Bathroom' : 'Bathrooms'}
            </li>

            <li className="font-calibre-medium text-[16px] leading-[19px] text-primaryText">
              {props.kitchens}&nbsp;{props.kitchens == 1 ? 'Kitchen' : 'Kitchens'}
            </li>
          </ul>

          {/* beds mobile opened card*/}
          <ul className="flex flex-wrap whitespace-pre-wrap gap-[8px]">
            {!!props.beds?.kingBeds && props.beds?.kingBeds > 0 && (
              <li className="flex items-center justify-center gap-[8px]">
                <BedIcon styleClass="size-[16px]" />
                <p>{props.beds?.kingBeds}x&nbsp;King&nbsp;Bed</p>
              </li>
            )}
            {!!props.beds?.doubleBeds && props.beds?.doubleBeds > 0 && (
              <li className="flex items-center justify-center gap-[8px]">
                <BedIcon styleClass="size-[16px]" />
                <p>{props.beds?.doubleBeds}x&nbsp;Double&nbsp;Bed</p>
              </li>
            )}
            {!!props.beds?.doubleSofaBeds && props.beds?.doubleSofaBeds > 0 && (
              <li className="flex items-center justify-center gap-[8px]">
                <BedIcon styleClass="size-[16px]" />
                <p>{props.beds?.doubleSofaBeds}x&nbsp;Double&nbsp;Sofa&nbsp;Bed</p>
              </li>
            )}
          </ul>

          {/* amenities mobile opened card */}
          <ul className="flex gap-[8px] flex-wrap whitespace-pre-wrap">{amenitiesList}</ul>

          <div className="pt-[20px] flex items-center justify-between border-t border-primaryCream">
            <div className="flex flex-col gap-[4px]">
              {nights > 0 && (
                <p className="font-canela-medium text-primaryText text-[20px] leading-[100%]">
                  Total&nbsp;£{nights * props.price}
                </p>
              )}
              <p className="font-calibre-regular text-[18px] leading-[100%] text-primaryText">
                £{props.price}/night
              </p>

              <p className="font-calibre-regular text-[16px] leading-[100%] uppercase text-primaryText">
                {props.taxIncluded ? 'Tax included in price' : 'Tax not included in price'}
              </p>
            </div>
            <div>
              <button
                onClick={() =>
                  check() ? dispatch(setActiveDropdown('dates')) : handleReserveClick()
                }
                className={`uppercase !px-[20px] ${buttonVariants({ variant: 'default', size: 'default' })}`}
              >
                {check() ? 'Add dates' : 'reserve'}
              </button>
            </div>
          </div>
        </>
      )}

      {/* desktop */}
      <div className="flex-1 hidden xl:block">
        <div className="flex flex-col gap-[16px] border-b border-primaryCream pb-[20px]">
          <p className="hidden xl:block font-canela-medium text-[26px] leading-[31px] text-primaryText">
            {props.title}
          </p>

          {/* rooms */}
          <ul className="flex gap-[8px]">
            <li className="font-calibre-medium text-[18px] leading-[100%] text-primaryText">
              {props.guests}&nbsp;Guests
            </li>

            <li className="font-calibre-medium text-[18px] leading-[100%] text-primaryText">
              {props.bedrooms}&nbsp;{props.bedrooms == 1 ? 'Bedroom' : 'Bedrooms'}
            </li>

            <li className="font-calibre-medium text-[18px] leading-[100%] text-primaryText">
              {props.bathrooms}&nbsp;{props.bathrooms == 1 ? 'Bathroom' : 'Bathrooms'}
            </li>

            <li className="font-calibre-medium text-[18px] leading-[100%] text-primaryText">
              {props.kitchens}&nbsp;{props.kitchens == 1 ? 'Kitchen' : 'Kitchens'}
            </li>
          </ul>

          {/* beds */}
          <ul className="flex flex-wrap whitespace-pre-wrap gap-[8px]">
            {!!props.beds?.kingBeds && props.beds?.kingBeds > 0 && (
              <li className="flex items-center justify-center gap-[8px]">
                <BedIcon styleClass="size-[16px]" />
                <p>{props.beds?.kingBeds}x&nbsp;King&nbsp;Bed</p>
              </li>
            )}
            {!!props.beds?.doubleBeds && props.beds?.doubleBeds > 0 && (
              <li className="flex items-center justify-center gap-[8px]">
                <BedIcon styleClass="size-[16px]" />
                <p>{props.beds?.doubleBeds}x&nbsp;Double&nbsp;Bed</p>
              </li>
            )}
            {!!props.beds?.doubleSofaBeds && props.beds?.doubleSofaBeds > 0 && (
              <li className="flex items-center justify-center gap-[8px]">
                <BedIcon styleClass="size-[16px]" />
                <p>{props.beds?.doubleSofaBeds}x&nbsp;Double&nbsp;Sofa&nbsp;Bed</p>
              </li>
            )}
          </ul>

          <ul className="flex gap-[8px] flex-wrap whitespace-pre-wrap">{amenitiesList}</ul>
        </div>

        <div className="pt-[20px] flex justify-between">
          <div>
            {nights > 0 && <p>Total&nbsp;£{nights * props.price}</p>}
            <p className="font-calibre-regular text-[16px] leading-[100%] text-primaryText">
              £{props.price}/night
            </p>
            <p className="font-calibre-regular text-[16px] leading-[100%] uppercase text-primaryText">
              {props.taxIncluded ? 'Tax included in price' : 'Tax not included in price'}
            </p>
          </div>
          <div>
            {nights == 0 && (
              <button
                onClick={() => {
                  dispatch(setActiveDropdown('dates'))
                }}
                className={`uppercase ${buttonVariants({ variant: 'default', size: 'default' })}`}
              >
                add dates
              </button>
            )}

            {!check() && (
              <button
                onClick={() => {
                  dispatch(setSelectedApartment(props))
                }}
                disabled={selectedApartment?.apiId === props.apiId}
                className={`disabled:!pointer-events-auto disabled:cursor-not-allowed uppercase ${buttonVariants({ variant: 'default', size: 'default' })}`}
              >
                {selectedApartment?.apiId === props.apiId ? 'selected' : 'select'}
              </button>
            )}
          </div>
        </div>
      </div>
    </li>
  )
}

export default ApartmentCard
