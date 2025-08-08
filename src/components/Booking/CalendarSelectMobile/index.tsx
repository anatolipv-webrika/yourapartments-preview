'use client'

import React from 'react'
import { DatePicker } from '../DayPicker'
import { useAppSelector } from '@/hooks/redux-hooks'
import dayjs from 'dayjs'
import advancedFormat from 'dayjs/plugin/advancedFormat'
import localizedFormat from 'dayjs/plugin/localizedFormat'

dayjs.extend(advancedFormat)
dayjs.extend(localizedFormat)

const CalendarSelectMobile = () => {
  const calendarData = useAppSelector((state) => state.bookingBar.calendar)

  const getText = () => {
    const formattedCheckIn = dayjs(calendarData?.checkIn).format('ddd, DD MMM')
    const formattedCheckOut = dayjs(calendarData?.checkOut).format('ddd, DD MMM')
    let text = <span>Check in - Check out</span>
    if (
      calendarData?.checkIn === calendarData?.checkOut &&
      (!!calendarData?.checkIn || !!calendarData?.checkOut)
    )
      text = <span>{formattedCheckIn} - Check out</span>
    if (calendarData?.checkIn !== calendarData?.checkOut) {
      const nightByRange = dayjs(calendarData?.checkOut).diff(dayjs(calendarData?.checkIn), 'day')
      text = (
        <span>
          {formattedCheckIn} - {formattedCheckOut}{' '}
          <span className="font-bold ml-[4px]">({nightByRange} nights)</span>
        </span>
      )
    }

    return text
  }

  return (
    <div className="w-full h-full rounded-[8px] flex items-center">
      <div className="w-full rounded-[8px] z-10 mt-2 py-4">
        <DatePicker mode="range" onSelect={() => {}} numberOfMonths={1} />

        <div className="mx-auto w-fit rounded-[100px] bg-primaryCream px-5 py-[8px] text-center text-primaryText font-calibre-regular text-[18px] mt-6">
          <p className="">{getText()}</p>
        </div>
      </div>
    </div>
  )
}

export default CalendarSelectMobile
