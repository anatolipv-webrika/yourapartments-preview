import { useAppDispatch, useAppSelector } from '@/hooks/redux-hooks'
import { GuestsIconSimple, MinusIconSimple, PlusIconSimple } from '@/icons/iconsGeneral'
import { setGuests, setOpenDropdown } from '@/store/features/bookingBar'
import React from 'react'

const PeopleSelect = ({
  isSearchResultsPage = false,
  haveRefs = false,
}: {
  isSearchResultsPage?: boolean
  haveRefs?: boolean
}) => {
  const dispatch = useAppDispatch()
  const people = useAppSelector((state) => state.bookingBar.guests)
  const openDropdown = useAppSelector((state) => state.bookingBar.openDropdown)

  let text = `${people.adults} Adults, ${people.children} Children`
  if (isSearchResultsPage) text = `${people.adults + people.children} Guests`

  return (
    <div className="w-full h-full relative bg-white rounded-[8px] flex items-center">
      <button
        className="w-full h-full py-3 px-4"
        onClick={() => {
          dispatch(setOpenDropdown(openDropdown === 'guests' ? null : 'guests'))

          if (openDropdown === 'guests') return

          const target = document?.querySelector('.REF_GUESTS_DROPDOWN') as HTMLElement

          if (target && haveRefs) {
            target.scrollIntoView({ behavior: 'smooth', block: 'nearest' })
          }
        }}
      >
        <div className="flex gap-2">
          <div className="flex justify-center items-center">
            <GuestsIconSimple />
          </div>

          <p className="text-[18px] font-calibre-regular text-primaryText ">
            {text || 'Who is coming?'}
          </p>
        </div>
      </button>

      <ul
        className={`w-full absolute top-[100%] bg-white rounded-[8px] shadow-md z-10 mt-4 overflow-hidden p-4 min-w-[250px]
        ${haveRefs && 'REF_GUESTS_DROPDOWN'}
        ${openDropdown === 'guests' ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'}
             transition-opacity duration-300 ease-in-out
        
        `}
      >
        <div className="w-full flex items-center justify-between mb-4">
          <p className="text-[18px] font-calibre-regular text-primaryText ">Adults</p>

          <div className="flex items-center gap-4">
            <button
              disabled={people.adults <= 1}
              onClick={() => {
                dispatch(setGuests({ adults: people.adults - 1, children: people.children }))
              }}
              className="disabled:cursor-not-allowed disabled:opacity-50"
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
            <p className="text-[18px] font-calibre-regular text-primaryText ">Children</p>
            <p className="text-primaryText/70 text-base font-calibre-regular">Age 0-18</p>
          </div>

          <div className="flex items-center gap-4">
            <button
              disabled={people.children <= 0}
              onClick={() => {
                dispatch(setGuests({ adults: people.adults, children: people.children - 1 }))
              }}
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

export default PeopleSelect
