'use client'
import { useAppSelector } from '@/hooks/redux-hooks'
import { usePathname, useRouter } from 'next/navigation'
import React, { act, useEffect, useState } from 'react'
import { useDispatch } from 'react-redux'
import CalendarSelectMobile from '../Booking/CalendarSelectMobile'
import { BackArrowIcon } from '@/icons/iconsGeneral2'
import { setActiveDropdown } from '@/store/features/propertyPage'
import PeopleSelectMobile from '../Booking/PeopleSelectMobile'
import { setCalendar, setGuests } from '@/store/features/bookingBar'
import { setIsLoading } from '@/store/features/root'
import dayjs from 'dayjs'

interface ApartmentBookingWidgetMobileProps {
  locationId: number | null | undefined
  configurationId: string | null | undefined
}

const ApartmentBookingWidgetMobile = (props: ApartmentBookingWidgetMobileProps) => {
  const dispatch = useDispatch()
  const router = useRouter()
  const pathname = usePathname()
  const activeDropdown = useAppSelector((state) => state.propertyPage.activeDropdown)
  const calendarData = useAppSelector((state) => state.bookingBar.calendar)
  const guests = useAppSelector((state) => state.bookingBar.guests)
  const modalTitle = activeDropdown === 'guests' ? 'Who`s coming?' : 'Select Date'
  const handleSearch = () => {}

  const handleClearButton = () => {
    if (activeDropdown === 'dates') {
      dispatch(
        setCalendar({
          checkIn: undefined,
          checkOut: undefined,
        }),
      )
      return
    }

    if (activeDropdown === 'guests') {
      dispatch(
        setGuests({
          adults: 0,
          children: 0,
        }),
      )
      return
    }
  }

  const handleNextButton = () => {
    if (activeDropdown === 'dates') {
      dispatch(setActiveDropdown('guests'))
      return
    }

    if (activeDropdown === 'guests') {
      dispatch(setActiveDropdown(null))
      dispatch(setIsLoading(true))
      router.push(
        `${pathname}?locationId=${props.locationId}&configurationId=${props.configurationId}&checkIn=${calendarData.checkIn}&checkOut=${calendarData.checkOut}&adults=${guests.adults}&children=${guests.children}`,
      )
      return
    }
  }

  const nextButtonDisabledChecker = () => {
    switch (activeDropdown) {
      case 'dates':
        return (
          (!calendarData.checkIn && !calendarData.checkOut) ||
          !dayjs(calendarData.checkIn).diff(dayjs(calendarData.checkOut), 'day')
        )
      case 'guests':
        return !guests.adults
      default:
        return true
    }
  }

  const buttonClassNameClear = `bg-transparent text-primaryText w-full rounded-[100px] h-[50px] border-[1px] border-primaryText hover:bg-white/30 tracking-[0.1em] transition-color duration-300 ease-in-out  font-calibre-semibold text-[20px] disabled:opacity-50`
  const buttonClassNameNext = `bg-primaryYellow text-primaryText w-full rounded-[100px] h-[50px] border-[1px] border-primaryYellow tracking-[0.1em] transition-color duration-300 ease-in-out  font-calibre-semibold text-[20px] disabled:bg-transparent disabled:opacity-50`

  useEffect(() => {
    if (activeDropdown) {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = ''
    }
  }, [activeDropdown])

  return (
    <>
      <div className="fixed flex flex-col gap-[12px] bottom-0 w-full xl:hidden bg-primaryCream z-[21] px-[10px] pt-[10px] pb-[6px] shadow-[0_-2px_4px_-2px_rgba(0,0,0,0.06),0_-4px_8px_-2px_rgba(0,0,0,0.10)]">
        <button
          onClick={() => {
            dispatch(setActiveDropdown('dates'))
          }}
          className=" flex items-center justify-center bg-white rounded-full w-full px-[16px] py-[12px] gap-[12px]"
        >
          <p className="flex-1 font-calibre-regular text-[16px] leading-[100%] text-primaryText disabled:cursor-not-allowed">
            London
          </p>

          <div className="size-[4px] rounded-full bg-[#D1C2B5]"> </div>

          <p className="flex-1 font-calibre-regular text-[16px] leading-[100%] text-primaryText  rounded-full">
            Add Dates
          </p>

          <div className="size-[4px] rounded-full bg-[#D1C2B5]"> </div>

          <p className="flex-1 font-calibre-regular text-[16px] leading-[100%] text-primaryText rounded-full">
            Add Guests
          </p>
        </button>
        <p className="font-calibre-regular text-[18px] leading-[27px] text-center text-primaryText">
          Add dates and guests to see live prices
        </p>
      </div>

      {/* modal */}
      <div
        className={`lg:hidden fixed inset-0 z-[121] bg-[#2e2d2d] flex transition-[transform,opacity] duration-500 ease-in-out ${
          activeDropdown ? 'translate-y-0 opacity-100' : 'translate-y-[100%] opacity-0'
        }`}
      >
        <div className="bg-white w-full rounded-t-[16px] h-fit mt-auto">
          <div className="relative w-full border-b border-b-[#B4AAA1] py-[16px]">
            <p className="font-canela-medium text-[20px] leading-[24px] text-center">
              {modalTitle}
            </p>

            <button
              onClick={() =>
                activeDropdown === 'guests'
                  ? dispatch(setActiveDropdown('dates'))
                  : dispatch(setActiveDropdown(null))
              }
              className="absolute top-[16px] left-[19px] flex items-center justify-center"
            >
              <BackArrowIcon styleClass="size-[20px] " />
            </button>
          </div>

          {/* modal content */}
          <div className="px-[15px] py-[24px] w-full h-full">
            {activeDropdown === 'guests' ? <PeopleSelectMobile /> : <CalendarSelectMobile />}
          </div>

          {/* buttons */}
          <div
            className={`w-full relative px-[15px] py-4 flex gap-3 transition-[transform,opacity] duration-500 ease-in-out `}
          >
            <button onClick={() => handleClearButton()} className={`${buttonClassNameClear}`}>
              CLEAR
            </button>
            <button
              disabled={nextButtonDisabledChecker()}
              onClick={() => handleNextButton()}
              className={`${buttonClassNameNext}`}
            >
              {activeDropdown === 'guests' ? 'SEARCH' : 'NEXT'}
            </button>
          </div>
        </div>
      </div>
    </>
  )
}

export default ApartmentBookingWidgetMobile
