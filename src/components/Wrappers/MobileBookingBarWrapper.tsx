'use client'

import React, { Suspense, useState } from 'react'
import BookingBarMobile from '../Booking/BookingBarMobile'

const MobileBookingBarWrapper = () => {
  const [isClient, setIsClient] = useState(false)

  React.useEffect(() => {
    setIsClient(true)
  }, [])

  if (!isClient) {
    return null
  }

  return (
    <Suspense>
      <BookingBarMobile />
    </Suspense>
  )
}

export default MobileBookingBarWrapper
