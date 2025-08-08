'use client'

import { useAppDispatch, useAppSelector } from '@/hooks/redux-hooks'
import { setHeaderBookingBarActive } from '@/store/features/bookingBar'
import dayjs from 'dayjs'
import React from 'react'

const MobileMiniBar = () => {
  const dispatch = useAppDispatch()
  const { locations, location, guests, calendar } = useAppSelector((state) => state.bookingBar)

  const locationName = locations && locations.find((current) => location === current.id)?.title
  const checkInFormated = dayjs(calendar.checkIn).format('DD MMM')
  const checkOutFormated = dayjs(calendar.checkOut).format('DD MMM')

  return (
    <button
      className="w-full p-[10px] flex bg-primaryCream"
      onClick={() => dispatch(setHeaderBookingBarActive(true))}
    >
      <div className="w-full flex justify-center items-center px-4 py-3 text-primaryText text-[16px] font-calibre-regular bg-white rounded-[100px]">
        <p className="text-center text-primaryText text-[16px] font-calibre-regular px-4">
          {locationName}
        </p>
        <div className="flex items-center gap-[8px]">
          <p className="w-[4px] aspect-square rounded-full bg-primaryCream"></p>
          <p className="text-center">{`${checkInFormated} - ${checkOutFormated}`}</p>
          <p className="w-[4px] aspect-square rounded-full bg-primaryCream"></p>
        </div>
        <p className="text-center text-primaryText text-[16px] font-calibre-regular px-4">{`${guests?.adults + guests?.children} Guests`}</p>
      </div>
    </button>
  )
}

export default MobileMiniBar
