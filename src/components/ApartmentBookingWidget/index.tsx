'use client'
import {
  CalendarIconSimple,
  GuestsIconSimple,
  MinusIconSimple,
  PlusIconSimple,
} from '@/icons/iconsGeneral'
import { BackArrowIcon, BuildingIcon, GuestsIcon } from '@/icons/iconsGeneral2'
import {
  setActiveDropdown,
  setApartments,
  setAvailableApartments,
  setOldQueryData,
  setSelectedApartment,
} from '@/store/features/propertyPage'
import React, { useEffect, useState } from 'react'
import { useDispatch } from 'react-redux'
import { Apartment } from '@/store/features/propertyPage'
import { usePathname, useSearchParams } from 'next/navigation'
import dayjs from 'dayjs'
import { getPropertiesResults } from '@/actions'
import { Location, Property } from '@/payload-types'
import { DatePicker } from '../Booking/DayPicker'
import { useAppSelector } from '@/hooks/redux-hooks'
import { setCalendar, setGuests, setLocation } from '@/store/features/bookingBar'
import { Button, buttonVariants } from '../ui/button'
import { setIsLoading } from '@/store/features/root'

const ApartmentBookingWidget = ({
  apartments,
  property,
}: {
  apartments: Apartment[]
  property: Property
}) => {
  const [isClient, setIsClient] = useState(false)

  const dispatch = useDispatch()
  const searchParams = useSearchParams()
  const availableApartments = useAppSelector((state) => state.propertyPage.availableApartments)
  const activeDropdown = useAppSelector((state) => state.propertyPage.activeDropdown)
  const calendarData = useAppSelector((state) => state.bookingBar.calendar)
  const guests = useAppSelector((state) => state.bookingBar.guests)
  const oldQueryData = useAppSelector((state) => state.propertyPage.oldQueryData)
  const pathname = usePathname()
  const parentLocation = property?.locationParent as Location
  const selectedApartment = useAppSelector((state) => state.propertyPage.selectedApartment)

  const text = `${guests.adults} Adults, ${guests.children} Children`

  const configurationId = property.parentApiId

  const openDropdown = (dropdown: 'apartments' | 'dates' | 'guests' | null) => {
    if (activeDropdown === dropdown) {
      dispatch(setActiveDropdown(null))
    } else {
      dispatch(setActiveDropdown(dropdown as 'apartments' | 'dates' | 'guests' | null))
    }
  }

  const checkForQueryDifferences = () => {
    if (
      oldQueryData.checkIn !== calendarData?.checkIn ||
      oldQueryData.checkOut !== calendarData?.checkOut ||
      oldQueryData.adults !== guests.adults ||
      oldQueryData.children !== guests.children
    ) {
      return true
    }
    return false
  }

  const getText = () => {
    const formattedCheckIn = dayjs(calendarData?.checkIn).format('ddd, DD MMM')
    const formattedCheckOut = dayjs(calendarData?.checkOut).format('ddd, DD MMM')
    let text = 'Check in - Check out'
    if (
      calendarData?.checkIn === calendarData?.checkOut &&
      (!!calendarData?.checkIn || !!calendarData?.checkOut)
    )
      text = `${formattedCheckIn} - Check out`
    if (calendarData?.checkIn !== calendarData?.checkOut) {
      text = `${formattedCheckIn} - ${formattedCheckOut}`
    }

    return text
  }

  const getAvailableApartments = async () => {
    const checkIn = dayjs(searchParams.get('checkIn')).toISOString()
    const checkOut = dayjs(searchParams.get('checkOut')).toISOString()
    const adults = searchParams.get('adults')
    const children = searchParams.get('children')

    dispatch(setIsLoading(true))

    try {
      const results = await getPropertiesResults(
        configurationId,
        property.apiId!,
        checkIn,
        checkOut,
        Number(adults),
        Number(children),
        '',
        'GBP',
      )

      const availableApartments = apartments.filter((apartment) => {
        return results.data.RoomCategoryAvailabilities.some(
          (rooms: { RoomCategoryId: string | null | undefined }) =>
            rooms.RoomCategoryId === apartment.apiId,
        )
      })

      dispatch(setAvailableApartments(availableApartments))

      // update bookingbar slice
      console.log('parentLocation', parentLocation.id)
      dispatch(setLocation(parentLocation.id))
      dispatch(setCalendar({ checkIn, checkOut }))
      dispatch(setGuests({ adults: Number(adults), children: Number(children) }))

      dispatch(setSelectedApartment(null))

      dispatch(
        setOldQueryData({
          checkIn: checkIn,
          checkOut: checkOut,
          adults: Number(adults),
          children: Number(children),
        }),
      )
    } catch (error) {
      console.log('error getting available apartments', error)
    } finally {
      dispatch(setIsLoading(false))
    }
  }

  //
  useEffect(() => {
    if (!searchParams.get('configurationId')) {
      dispatch(setAvailableApartments(apartments))
    } else {
      getAvailableApartments()
      // filter
      // setAvailableApartments
    }
  }, [searchParams])

  useEffect(() => {
    setIsClient(true)
  }, [])

  if (!isClient) {
    return <></>
  }

  return (
    <div className="flex-1 bg-primaryCream p-[32px] rounded-[8px] flex flex-col gap-[24px]">
      <div className="flex flex-col gap-[16px]">
        <h3 className="font-canela-medium text-[30px] leading-[42px] text-primaryText">
          Select your apartment
        </h3>
        <p className="font-calibre-regular text-[16px] leading-[27px] text-primaryText">
          Choose from our available properties to continue your booking.
        </p>
      </div>

      <div className="flex flex-col gap-[16px] h-full">
        {/* select apartment */}
        {!checkForQueryDifferences() && (
          <div
            // onClick={() => openDropdown('selectApartment')}
            className="bg-white rounded-[8px] px-[16px] py-[12px] cursor-pointer relative "
          >
            <button
              onClick={() => openDropdown('apartments')}
              className="w-full flex justify-between items-center "
            >
              <div className="flex items-center justify-center gap-[12px] select-none">
                {selectedApartment ? (
                  <p className="font-calibre-regular text-[18px] leading-[100%]">
                    {selectedApartment.title}
                  </p>
                ) : (
                  <>
                    <BuildingIcon styleClass="size-[24px]" />

                    <p className=" font-calibre-regular text-[18px] leading-[100%]">
                      Select Apartment
                    </p>
                  </>
                )}
              </div>
              <BackArrowIcon
                styleClass={`${activeDropdown === 'apartments' ? 'rotate-[90deg]' : 'rotate-[-90deg]'} transition-all duration-300 ease-out size-[20px] `}
              />
            </button>

            <div
              className={`grid ease-in-out transition-[opacity,transform] w-full overflow-hidden duration-300 absolute bottom-0 left-0 right-0 translate-y-[calc(100%+8px)] bg-white rounded-[8px]  ${activeDropdown === 'apartments' ? 'opacity-100 pointer-events-auto scale-100 z-[2]' : 'scale-95 opacity-0 pointer-events-none '}`}
            >
              <ul className="w-full">
                {availableApartments.map((apartment, index) => {
                  return (
                    <li
                      key={`as-a-${index}`}
                      onClick={() => {
                        dispatch(setSelectedApartment(apartment))
                        dispatch(setActiveDropdown(null))
                      }}
                      className="first:mt-[16px] last:mb-[16px] font-canela-medium text-[16px] leading-[26px] px-[16px] py-[10px] text-primaryText hover:bg-[#43382F1A]"
                    >
                      {apartment.title}
                    </li>
                  )
                })}
                {/* <li className="first:mt-[16px] font-canela-medium text-[16px] leading-[26px] px-[16px] py-[10px] text-primaryText hover:bg-[#43382F1A]">
                    Studio A(lower level)
                  </li>
                  <li className="font-canela-medium text-[16px] leading-[26px] px-[16px] py-[10px] text-primaryText hover:bg-[#43382F1A]">
                    Studio B(lower level)
                  </li>
                  <li className="last:mb-[16px] font-canela-medium text-[16px] leading-[26px] px-[16px] py-[10px] text-primaryText hover:bg-[#43382F1A]">
                    Studio C(upper level)
                  </li> */}
              </ul>
            </div>
          </div>
        )}
        {/* select dates */}
        <div className={`w-full bg-white rounded-[8px] flex items-center relative `}>
          <button
            className="w-full h-full py-3 px-4"
            onClick={() => {
              dispatch(setActiveDropdown(activeDropdown === 'dates' ? null : 'dates'))

              if (activeDropdown === 'dates') return

              // const target = document?.querySelector('.REF_CALENDAR_DROPDOWN') as HTMLElement
            }}
          >
            <div className="flex items-center gap-[12px]">
              <div className="flex justify-center items-center">
                <CalendarIconSimple />
              </div>

              <p className="text-[18px] leading-[100%] font-calibre-regular text-primaryText ">
                {getText()}
              </p>
            </div>
          </button>

          <div
            className={`w-full absolute top-[100%] bg-white rounded-[8px] shadow-md z-10 mt-2 overflow-hidden py-4 left-[50%] translate-x-[-50%] max-w-[744px] ${activeDropdown === 'dates' ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'}
                     transition-opacity duration-300 ease-in-out
              `}
          >
            <DatePicker mode="range" onSelect={() => {}} numberOfMonths={1} />
          </div>
        </div>

        {/* select guests */}
        <div className="w-full relative bg-white rounded-[8px] flex items-center">
          <button
            className="w-full h-full py-3 px-4"
            onClick={() => {
              dispatch(setActiveDropdown(activeDropdown === 'guests' ? null : 'guests'))

              if (activeDropdown === 'guests') return

              const target = document?.querySelector('.REF_GUESTS_DROPDOWN') as HTMLElement
            }}
          >
            <div className="flex gap-2">
              <div className="flex justify-center items-center">
                <GuestsIconSimple />
              </div>

              <p className="text-[18px] font-calibre-regular text-primaryText ">
                {text || 'Who is coming?'}
              </p>
            </div>
          </button>

          <ul
            className={`w-full absolute top-[100%] bg-white rounded-[8px] shadow-md z-10 mt-4 overflow-hidden p-4 min-w-[250px]
                ${activeDropdown === 'guests' ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'}
                     transition-opacity duration-300 ease-in-out
                
                `}
          >
            <div className="w-full flex items-center justify-between mb-4">
              <p className="text-[18px] font-calibre-regular text-primaryText ">Adults</p>

              <div className="flex items-center gap-4">
                <button
                  disabled={guests.adults <= 1}
                  onClick={() => {
                    dispatch(setGuests({ adults: guests.adults - 1, children: guests.children }))
                  }}
                  className="disabled:cursor-not-allowed disabled:opacity-50"
                >
                  <MinusIconSimple />
                </button>

                <p>{guests.adults}</p>

                <button
                  onClick={() => {
                    dispatch(setGuests({ adults: guests.adults + 1, children: guests.children }))
                  }}
                >
                  <PlusIconSimple />
                </button>
              </div>
            </div>

            <div className="w-full flex items-center justify-between">
              <div>
                <p className="text-[18px] font-calibre-regular text-primaryText ">Children</p>
                <p className="text-primaryText/70 text-base font-calibre-regular">Age 0-18</p>
              </div>

              <div className="flex items-center gap-4">
                <button
                  disabled={guests.children <= 0}
                  onClick={() => {
                    dispatch(setGuests({ adults: guests.adults, children: guests.children - 1 }))
                  }}
                >
                  <MinusIconSimple />
                </button>

                <p>{guests.children}</p>

                <button
                  onClick={() => {
                    dispatch(setGuests({ adults: guests.adults, children: guests.children + 1 }))
                  }}
                >
                  <PlusIconSimple />
                </button>
              </div>
            </div>
          </ul>
        </div>

        {checkForQueryDifferences() && (
          <Button
            onClick={() => {
              window.history.pushState(
                {},
                '',
                `${pathname}?locationId=${parentLocation.id}&configurationId=${configurationId}&checkIn=${calendarData.checkIn}&checkOut=${calendarData.checkOut}&adults=${guests.adults}&children=${guests.children}`,
              )
            }}
            disabled={
              !calendarData.checkIn ||
              !calendarData.checkOut ||
              (!guests.adults && !guests.children)
            }
            className={`disabled:!cursor-not-allowed disabled:!pointer-events-auto ${buttonVariants({ size: 'default', variant: 'default' })}`}
          >
            Check availability
          </Button>
        )}

        {selectedApartment && !checkForQueryDifferences() && (
          <div className="flex flex-col gap-[32px] w-full">
            <div className="flex flex-col gap-[16px]">
              <Button
                onClick={() => {
                  console.log('RESERVE')
                }}
                disabled={!selectedApartment}
                className={`disabled:!cursor-not-allowed w-full disabled:!pointer-events-auto ${buttonVariants({ size: 'default', variant: 'default' })}`}
              >
                reserve
              </Button>

              <p className="w-full text-center font-calibre-regular text-[16px] leading-[100%] text-primaryText">
                You won`t be charget yet.
              </p>
            </div>

            <div className="flex flex-col gap-[16px]">
              <p className="font-canela-medium text-[20px] leading-[20px] text-primaryText">
                Price Details
              </p>

              <div className="flex justify-between text-[18px] leading-[27px] text-primaryText font-calibre-regular">
                <p>
                  £{selectedApartment.price} x{' '}
                  {dayjs(calendarData?.checkOut).diff(dayjs(calendarData?.checkIn), 'day')} nights
                </p>
                <p>
                  £
                  {+selectedApartment.price *
                    dayjs(calendarData?.checkOut).diff(dayjs(calendarData?.checkIn), 'day')}
                </p>
              </div>

              {/* stick around and stay */}
              {dayjs(calendarData?.checkOut).diff(dayjs(calendarData?.checkIn), 'day') >= 7 && (
                <div className="flex justify-between text-[18px] leading-[27px] text-primaryText font-calibre-regular">
                  <p>Stick around and stay</p>
                  <p>
                    -£
                    {+selectedApartment.price *
                      dayjs(calendarData?.checkOut).diff(dayjs(calendarData?.checkIn), 'day') *
                      0.1}
                  </p>
                </div>
              )}

              <div className="flex justify-between border-t border-t-[#B4AAA1] pt-[16px] font-calibre-semibold text-[18px] leading-[27px] text-primaryText">
                <p>Total Payable (Inc. Tax)</p>
                <p>
                  £
                  {+selectedApartment.price *
                    dayjs(calendarData?.checkOut).diff(dayjs(calendarData?.checkIn), 'day')}
                </p>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

export default ApartmentBookingWidget
