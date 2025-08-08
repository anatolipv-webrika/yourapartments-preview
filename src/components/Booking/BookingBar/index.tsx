'use client'

import React from 'react'
import LocationSelect from '../LocationSelect'
import CalendarSelect from '../CalendarSelect'
import PeopleSelect from '../PeopleSelect'
import { Button, buttonVariants } from '@/components/ui/button'
import { useAppDispatch, useAppSelector } from '@/hooks/redux-hooks'
import { CloseIconCircle } from '@/icons/iconsGeneral'
import { setHeaderBookingBarActive, setOpenDropdown } from '@/store/features/bookingBar'
import { useRouter } from 'next/navigation'
import { setIsLoading } from '@/store/features/root'

const BookingBar = ({
  isSticky = false,
  isSearchResultsPage = false,
  haveRefs = false,
}: {
  isSticky?: boolean
  isSearchResultsPage?: boolean
  haveRefs?: boolean
}) => {
  const dispatch = useAppDispatch()
  const router = useRouter()
  const isHeaderBookingBarOpen = useAppSelector((state) => state.bookingBar.headerBookingBarActive)
  const bookingBar = useAppSelector((state) => state.bookingBar)

  const isLocationSelected = !!bookingBar.location
  const isCalendarSelected = !!bookingBar.calendar.checkIn && !!bookingBar.calendar.checkOut
  const isGuestsSelected = bookingBar?.guests?.adults > 0

  const isButtonSearchDisabled = !isLocationSelected || !isCalendarSelected || !isGuestsSelected

  return (
    <article className="hidden lg:block w-full h-full bg-primaryCream md:landscape:max-w-[860px] xl:landscape:max-w-[1150px] 2xl:landscape:max-w-[1312px] mx-auto rounded-[1000px] pl-[32px] py-[10px] relative">
      <div className="w-full flex">
        <div className={`flex items-center justify-stretch gap-x-2 flex-1`}>
          <LocationSelect haveRefs={haveRefs} />

          <CalendarSelect isSearchResultsPage={isSearchResultsPage} haveRefs={haveRefs} />

          <PeopleSelect isSearchResultsPage={isSearchResultsPage} haveRefs={haveRefs} />
        </div>

        <div className="min-w-[186px] ml-[10px] my-auto">
          <Button
            className={`disabled:!opacity-50 ${buttonVariants({ variant: 'link', size: 'default' })}`}
            onClick={() => {
              dispatch(setHeaderBookingBarActive(false))
              dispatch(setOpenDropdown(null))
              dispatch(setIsLoading(true))
              router.push(
                `/search-results?location=${bookingBar.location}&configurationId=${bookingBar.configurationId}&checkIn=${bookingBar.calendar.checkIn}&checkOut=${bookingBar.calendar.checkOut}&adults=${bookingBar.guests.adults}&children=${bookingBar.guests.children}`,
              )
            }}
            disabled={isButtonSearchDisabled}
          >
            SEARCH
          </Button>
        </div>
      </div>

      {isHeaderBookingBarOpen && (
        <button
          className="flex justify-center items-center absolute right-[-64px] top-[50%] translate-y-[-50%]"
          onClick={() => {
            dispatch(setHeaderBookingBarActive(false))
          }}
        >
          <CloseIconCircle color={isSticky ? '#000' : '#fff'} />
        </button>
      )}
    </article>
  )
}

export default BookingBar
