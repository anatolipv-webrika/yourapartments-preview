import { useAppDispatch, useAppSelector } from '@/hooks/redux-hooks'
import { CalendarIconSimple } from '@/icons/iconsGeneral'
import React from 'react'
import { DatePicker } from '../DayPicker'
import { setOpenDropdown } from '@/store/features/bookingBar'
import advancedFormat from 'dayjs/plugin/advancedFormat'
import localizedFormat from 'dayjs/plugin/localizedFormat'
import dayjs from 'dayjs'

dayjs.extend(advancedFormat)
dayjs.extend(localizedFormat)

const CalendarSelect = ({
  isSearchResultsPage = false,
  haveRefs = false,
}: {
  isSearchResultsPage?: boolean
  haveRefs?: boolean
}) => {
  const dispatch = useAppDispatch()
  const openDropdown = useAppSelector((state) => state.bookingBar.openDropdown)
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
          {!isSearchResultsPage && (
            <span className="font-bold ml-[4px]">({nightByRange} nights)</span>
          )}
        </span>
      )
    }

    return text
  }

  return (
    <div
      className={`w-full h-full bg-white rounded-[8px] flex items-center ${isSearchResultsPage && 'min-w-[305px]'}`}
    >
      <button
        className="w-full h-full py-3 px-4"
        onClick={() => {
          dispatch(setOpenDropdown(openDropdown === 'calendar' ? null : 'calendar'))

          if (openDropdown === 'calendar') return

          const target = document?.querySelector('.REF_CALENDAR_DROPDOWN') as HTMLElement

          if (target && haveRefs) {
            target.scrollIntoView({ behavior: 'smooth', block: 'nearest' })
          }
        }}
      >
        <div className="flex gap-2">
          <div className="flex justify-center items-center">
            <CalendarIconSimple />
          </div>

          <p className="text-[18px] font-calibre-regular text-primaryText ">{getText()}</p>
        </div>
      </button>

      <div
        className={`w-full absolute top-[100%] bg-white rounded-[8px] shadow-md z-10 mt-2 overflow-hidden py-4 left-[50%] translate-x-[-50%] max-w-[744px] 
          ${haveRefs && 'REF_CALENDAR_DROPDOWN'}
        ${openDropdown === 'calendar' ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'}
             transition-opacity duration-300 ease-in-out
      `}
      >
        <DatePicker mode="range" onSelect={() => {}} numberOfMonths={2} />
      </div>
    </div>
  )
}

export default CalendarSelect
