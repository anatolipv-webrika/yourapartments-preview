import { useAppDispatch, useAppSelector } from '@/hooks/redux-hooks'
import { MinusIconSimple, PlusIconSimple } from '@/icons/iconsGeneral'
import { setGuests } from '@/store/features/bookingBar'
import React from 'react'

const PeopleSelectMobile = () => {
  const dispatch = useAppDispatch()
  const people = useAppSelector((state) => state.bookingBar.guests)

  const text = `${people.adults} Adults, ${people.children} Children`
  //   <p className="text-[18px] font-calibre-regular text-primaryText ">
  //     {text || 'Who is coming?'}
  //   </p>

  return (
    <div className="w-full h-full relative bg-primaryWhite rounded-[8px] flex items-center">
      <ul className="w-full bg-primaryWhite rounded-[8px] shadow-md z-10 mt-4 overflow-hidden p-4">
        <div className="w-full flex items-center justify-between mb-4">
          <p className="text-[18px] font-calibre-regular text-primaryText ">Adults</p>

          <div className="flex items-center gap-4">
            <button
              disabled={people.adults <= 1}
              onClick={() => {
                dispatch(setGuests({ adults: people.adults - 1, children: people.children }))
              }}
            >
              <MinusIconSimple />
            </button>

            <p>{people.adults}</p>

            <button
              onClick={() => {
                dispatch(setGuests({ adults: people.adults + 1, children: people.children }))
              }}
            >
              <PlusIconSimple />
            </button>
          </div>
        </div>

        <div className="w-full flex items-center justify-between">
          <div>
            <p className="text-[18px] font-calibre-regular text-primaryText ">
              Children
            </p>
            <p className="text-primaryText/70 text-base font-calibre-regular">Age 0-18</p>
          </div>

          <div className="flex items-center gap-4">
            <button
              disabled={people.children <= 0}
              onClick={() => {
                dispatch(setGuests({ adults: people.adults, children: people.children - 1 }))
              }}
              className='disabled:cursor-not-allowed disabled:opacity-50'
            >
              <MinusIconSimple />
            </button>

            <p>{people.children}</p>

            <button
              onClick={() => {
                dispatch(setGuests({ adults: people.adults, children: people.children + 1 }))
              }}
            >
              <PlusIconSimple />
            </button>
          </div>
        </div>
      </ul>
    </div>
  )
}

export default PeopleSelectMobile
