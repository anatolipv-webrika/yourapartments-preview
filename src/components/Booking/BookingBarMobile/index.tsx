'use client'

import { useAppDispatch, useAppSelector } from '@/hooks/redux-hooks'
import { ChevronClear, CloseClear } from '@/icons/iconsGeneral'
import React from 'react'
import LocationSelectMobile from '../LocationSelectMobile'
import {
  setCalendar,
  setGuests,
  setHeaderBookingBarActive,
  setOpenDropdown,
} from '@/store/features/bookingBar'
import CalendarSelectMobile from '../CalendarSelectMobile'
import PeopleSelectMobile from '../PeopleSelectMobile'
import { useRouter } from 'next/navigation'
import useBookingBarParams from '@/hooks/bookingBar'
import { setIsLoading } from '@/store/features/root'
import dayjs from 'dayjs'

const BookingBarMobile = () => {
  useBookingBarParams()

  const dispatch = useAppDispatch()
  const router = useRouter()
  const currentStep = useAppSelector((state) => state.bookingBar.openDropdown)
  const isMenuActive = useAppSelector((state) => state.bookingBar.headerBookingBarActive)
  const calendarData = useAppSelector((state) => state.bookingBar.calendar)
  const guests = useAppSelector((state) => state.bookingBar.guests)
  const bookingBar = useAppSelector((state) => state.bookingBar)

  const isLocationSelected = !!bookingBar.location
  const isCalendarSelected = !!bookingBar.calendar.checkIn && !!bookingBar.calendar.checkOut
  const isGuestsSelected = bookingBar?.guests?.adults > 0

  const isButtonSearchDisabled = !isLocationSelected || !isCalendarSelected || !isGuestsSelected

  let textStep = ''
  switch (currentStep) {
    case 'location':
      textStep = 'Destination'
      break
    case 'calendar':
      textStep = 'Date'
      break
    case 'guests':
      textStep = 'Guests'
      break
    default:
      textStep = 'Destination'
  }

  const buttonClassNameClear = `bg-transparent text-primaryText w-full rounded-[100px] h-[50px] border-[1px] border-primaryText hover:bg-white/30 tracking-[0.1em] transition-color duration-300 ease-in-out  font-calibre-semibold text-[20px] disabled:opacity-50`
  const buttonClassNameNext = `bg-primaryYellow text-primaryText w-full rounded-[100px] h-[50px] border-[1px] border-primaryYellow tracking-[0.1em] transition-color duration-300 ease-in-out  font-calibre-semibold text-[20px] disabled:bg-transparent disabled:opacity-50`
  const additionalButtonsBottom = currentStep === 'guests' || currentStep === 'calendar'

  const backButtonHandler = () => {
    if (currentStep === 'location') return

    if (currentStep === 'calendar') {
      dispatch(setOpenDropdown('location'))
      return
    }
    if (currentStep === 'guests') {
      dispatch(setOpenDropdown('calendar'))
      return
    }
  }

  const currentContent = () => {
    switch (currentStep) {
      case 'location':
        return <LocationSelectMobile />
      case 'calendar':
        return <CalendarSelectMobile />
      case 'guests':
        return <PeopleSelectMobile />
      default:
        return <LocationSelectMobile />
    }
  }

  const handleNextButton = () => {
    if (currentStep === 'calendar') {
      dispatch(setOpenDropdown('guests'))
      return
    }

    if (currentStep === 'guests') {
      dispatch(setHeaderBookingBarActive(false))
      dispatch(setOpenDropdown(null))
      dispatch(setIsLoading(true))
      router.push(
        `/search-results?location=${bookingBar.location}&configurationId=${bookingBar.configurationId}&checkIn=${bookingBar.calendar.checkIn}&checkOut=${bookingBar.calendar.checkOut}&adults=${bookingBar.guests.adults}&children=${bookingBar.guests.children}`,
      )
      return
    }
  }

  const handleClearButton = () => {
    if (currentStep === 'calendar') {
      dispatch(
        setCalendar({
          checkIn: undefined,
          checkOut: undefined,
        }),
      )
      return
    }

    if (currentStep === 'guests') {
      dispatch(
        setGuests({
          adults: 0,
          children: 0,
        }),
      )
      return
    }
  }

  const nextButtonDisabledChecker = () => {
    switch (currentStep) {
      case 'location':
        return true
      case 'calendar':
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

  return (
    <div
      className={`lg:hidden fixed inset-0 z-[101] bg-[#2e2d2d] flex transition-[transform,opacity] duration-500 ease-in-out ${
        isMenuActive ? 'translate-x-0 opacity-100' : 'translate-x-[100%] opacity-0'
      }`}
    >
      <div className="mt-auto rounded-tl-[16px] rounded-tr-[16px] bg-primaryWhite flex flex-col w-full">
        <div className="flex flex-col w-full relative border-b-[1px] border-b-[#FDF8F5]">
          {additionalButtonsBottom && (
            <button
              className="absolute left-4 top-4 flex justify-center items-center"
              onClick={() => backButtonHandler()}
            >
              <ChevronClear />
            </button>
          )}
          <div className="w-full py-4 flex justify-center items-center text-[20px] font-canela-regular">
            <p>Select {textStep}</p>
          </div>

          {(!currentStep || currentStep === 'location') && (
            <button
              className="absolute right-4 top-4 flex justify-center items-center"
              onClick={() => {
                dispatch(setOpenDropdown(null))
                dispatch(setHeaderBookingBarActive(false))
              }}
            >
              <CloseClear />
            </button>
          )}
        </div>

        {/* CONTENT DYNAMIC */}
        <div className="w-full max-h-[calc(100svh-62px)] overflow-y-auto">{currentContent()}</div>

        <div
          className={`w-full relative px-[15px] py-4 flex gap-3 transition-[transform,opacity] duration-500 ease-in-out ${
            additionalButtonsBottom ? 'translate-y-0 opacity-100' : 'translate-y-[100%] opacity-0'
          }`}
        >
          <button onClick={() => handleClearButton()} className={`${buttonClassNameClear}`}>
            CLEAR
          </button>
          <button
            disabled={nextButtonDisabledChecker()}
            onClick={() => handleNextButton()}
            className={`${buttonClassNameNext}`}
          >
            {currentStep === 'guests' ? 'SEARCH' : 'NEXT'}
          </button>
        </div>
      </div>
    </div>
  )
}

export default BookingBarMobile
