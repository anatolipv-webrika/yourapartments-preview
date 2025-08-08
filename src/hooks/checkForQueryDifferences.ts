import { useAppSelector } from "./redux-hooks"

const useCheckForQueryDifferences = () => {
  const oldQueryData = useAppSelector((state) => state.propertyPage.oldQueryData)
  const calendarData = useAppSelector((state) => state.bookingBar.calendar)
  const guests = useAppSelector((state) => state.bookingBar.guests)

  const check = () => {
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

  return {
    check
  }
}

export default useCheckForQueryDifferences
