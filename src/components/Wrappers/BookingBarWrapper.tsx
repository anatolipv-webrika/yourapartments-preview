'use client'

import React from 'react'
import BookingBar from '../Booking/BookingBar'
import { useAppDispatch, useAppSelector } from '@/hooks/redux-hooks'
import { Button, buttonVariants } from '../ui/button'
import Link from 'next/link'
import { setHeaderBookingBarActive, setOpenDropdown } from '@/store/features/bookingBar'

const BookingBarWrapper = () => {
  const dispatch = useAppDispatch()
  const isBookingBarOpen = useAppSelector((state) => state.bookingBar.headerBookingBarActive)

  return (
    <div
      className={`absolute left-0 right-0 w-full z-[50] bottom-[48px] ${isBookingBarOpen ? 'opacity-0 pointer-events-none' : 'opacity-100 pointer-events-auto'}
      transition-opacity duration-300 ease-in-out
      `}
    >
      <BookingBar haveRefs={true} />

      <div className="w-full flex flex-col items-center mx-auto justify-center mt-4">
        <div className="lg:hidden mb-4">
          <button
            className="w-full bg-primaryYellow text-black rounded-[100px] px-[44px] h-[50px] border-[1px] border-primaryYellow hover:bg-[#e7ab01] tracking-[0.1em] transition-color duration-300 ease-in-out font-calibre-semibold !text-[20px] "
            onClick={() => {
              dispatch(setHeaderBookingBarActive(true))
              dispatch(setOpenDropdown('location'))
            }}
          >
            CHECK AVAILABILITY
          </button>
        </div>

        <div className="flex items-center justify-center">
          <div className="text-white text-[18px] font-canela-regular">
            <p className="hidden md:block">
              Become a member of the Your Apartment family and get 15%.
            </p>
            <p className="md:hidden">Members saves 15%.</p>
          </div>

          <Link href="/login" className="ml-4">
            <Button
              className={`!text-[15px] !px-5 !h-[34px] !tracking-[1.5px] ${buttonVariants({ variant: 'outLine', size: 'default' })}`}
            >
              SIGN UP
            </Button>
          </Link>
        </div>
      </div>
    </div>
  )
}

export default BookingBarWrapper
