'use client'
import CancellationBanner from '@/components/CancellationBanner'
import { Button, buttonVariants } from '@/components/ui/button'
import { useAppSelector } from '@/hooks/redux-hooks'
import { CalendarIconSimple, GuestsIconSimple } from '@/icons/iconsGeneral'
import { BackArrowIcon, BuildingIcon, GuestsIcon } from '@/icons/iconsGeneral2'
import { setShowReserveModal } from '@/store/features/propertyPage'
import dayjs from 'dayjs'
import React from 'react'
import { useDispatch } from 'react-redux'

const MobileReserveModal = () => {
  const dispatch = useDispatch()
  const showModal = useAppSelector((state) => state.propertyPage.showReserveModal)
  const selectedApartment = useAppSelector((state) => state.propertyPage.selectedApartment)
  const calendarData = useAppSelector((state) => state.bookingBar.calendar)
  const guests = useAppSelector((state) => state.bookingBar.guests)

  const nights = dayjs(calendarData.checkOut).diff(dayjs(calendarData.checkIn), 'day')
  const discountPercentMultiplier = 0.1
  return (
    <div
      className={`lg:hidden fixed inset-0 z-[151] overflow-y-auto hide_scroll_bar bg-primaryWhite flex flex-col transition-[transform,opacity] duration-500 ease-in-out ${
        showModal
          ? 'translate-y-0 opacity-100 pointer-events-auto'
          : 'translate-y-[100%] opacity-0 pointer-events-none'
      }`}
    >
      {/*modal title */}
      <div className="flex items-center justify-center w-full py-[20px] relative border-b border-b-[#B4AAA1]">
        <p className="font-canela-medium text-[20px] leading-[24px]">Request to book</p>

        <button
          onClick={() => dispatch(setShowReserveModal(false))}
          className="absolute left-[20px] top-[20px]"
        >
          <BackArrowIcon styleClass="size-[24px]" />
        </button>
      </div>

      {/* content */}
      <div className="flex flex-col w-full h-full gap-[32px]  px-[24px] py-[32px]">
        {/* booking summary */}
        <div className="flex flex-col gap-[16px]">
          <p className="font-canela-medium text-[20px] leading-[24px] text-primaryText">
            Booking Summary
          </p>

          <div className="flex gap-[16px] items-center">
            <BuildingIcon styleClass="size-[25px]" />

            <p className="font-calibre-regular text-[18px] leading-[100%] text-primaryText">
              {selectedApartment?.title}
            </p>
          </div>
          <div className="flex gap-[16px] items-center">
            <CalendarIconSimple />

            <p className="font-calibre-regular text-[18px] leading-[100%] text-primaryText">
              {dayjs(calendarData.checkIn).format('DD MMM')} -{' '}
              {dayjs(calendarData.checkOut).format('DD MMM')}
            </p>
          </div>
          <div className="flex gap-[16px] items-center">
            <GuestsIconSimple />

            <p className="font-calibre-regular text-[18px] leading-[100%] text-primaryText">
              {guests.adults} Adults, {guests.children} Children
            </p>
          </div>
        </div>

        {/* divider */}
        <div className="h-[1px] w-full bg-primaryCream"></div>

        {/* price details */}
        <div className="flex flex-col gap-[16px]">
          <p className="font-canela-medium text-[20px] leading-[24px] text-primaryText">
            Price Details
          </p>

          <div className="flex justify-between font-calibre-regular text-[18px] leading-[27px] text-primaryText">
            <p>
              £{selectedApartment?.price} x {nights} nights
            </p>

            <p>£{selectedApartment?.price && selectedApartment?.price * nights}</p>
          </div>
          {nights > 7 && (
            <div className="flex justify-between font-calibre-regular text-[18px] leading-[27px] text-primaryText">
              <p>Stick around & Save</p>

              <p>
                -£
                {selectedApartment?.price &&
                  discountPercentMultiplier * selectedApartment?.price * nights}
              </p>
            </div>
          )}

          {/* divider */}
          <div className="h-[1px] w-full bg-primaryCream"></div>

          {/* total */}
          <div className="flex justify-between font-calibre-semibold text-[18px] leading-[27px] text-primaryText">
            <p>Total Payable (Inc, Tax)</p>
            <p>
              £
              {selectedApartment?.price &&
                selectedApartment?.price * nights -
                  discountPercentMultiplier * selectedApartment?.price * nights}
            </p>
          </div>
        </div>

        {/* cancelation banner */}
        <CancellationBanner
          leftText="Not sure you'll make it?"
          rightText="Free cancellation up to 24 hours prior to your arrival..."
        />
      </div>

      <div className="flex flex-col px-[24px] gap-[16px] py-[16px] items-center justify-center h-full border-t border-t-[#C1AE9D]">
        <Button className={`w-full ${buttonVariants({ size: 'default', variant: 'default' })}`}>
          continue to check out
        </Button>

        <p className="font-calibre-regular text-[16px] leading-[100%] text-primaryText text-center">
          You will be redirected to our booking platform to complete your reservation.
        </p>
      </div>
    </div>
  )
}

export default MobileReserveModal
