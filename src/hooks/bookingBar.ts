import { setLocation, setCalendar, setGuests, setConfigurationId } from '@/store/features/bookingBar'
import { useSearchParams } from 'next/navigation'
import { useEffect } from 'react'
import { useAppDispatch } from './redux-hooks'

const useBookingBarParams = () => {
  const dispatch = useAppDispatch()
  const searchParams = useSearchParams()

  useEffect(() => {
    if (searchParams.get('location')) {
      const location = searchParams.get('location')
      if (location) {
        dispatch(setLocation(Number(location)))
      }

      const configurationId = searchParams.get('configurationId')
      if (configurationId) {
        dispatch(setConfigurationId((configurationId)))
      }
      const calendarData = {
        checkIn: searchParams.get('checkIn'),
        checkOut: searchParams.get('checkOut'),
      }
      if (calendarData.checkIn && calendarData.checkOut) {
        dispatch(
          setCalendar({
            checkIn: calendarData.checkIn,
            checkOut: calendarData.checkOut,
          }),
        )
      }
      const guests = {
        adults: searchParams.get('adults'),
        children: searchParams.get('children'),
      }
      if (guests.adults && guests.children) {
        dispatch(
          setGuests({
            adults: Number(guests.adults),
            children: Number(guests.children),
          }),
        )
      }
    }
  }, [searchParams, dispatch])
}

export default useBookingBarParams
