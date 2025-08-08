import { GenericImage } from '@/components/Generic'
import { useAppDispatch, useAppSelector } from '@/hooks/redux-hooks'
import { LocationIconSimple } from '@/icons/iconsGeneral'
import { Media } from '@/payload-types'
import { setConfigurationId, setLocation, setOpenDropdown } from '@/store/features/bookingBar'
import React from 'react'

const LocationSelect = ({ haveRefs = false }: { haveRefs?: boolean }) => {
  const dispatch = useAppDispatch()
  const location = useAppSelector((state) => state.bookingBar.location)
  const openDropdown = useAppSelector((state) => state.bookingBar.openDropdown)
  const locations = useAppSelector((state) => state.bookingBar.locations)

  const locationsDropdownContent = locations?.map((currentLocation) => {
    const isActive = location === currentLocation?.id

    const file = currentLocation?.BookingMedia as Media

    return (
      <li
        className={`w-full px-4 py-2 flex items-center justify-between cursor-pointer ${isActive ? 'bg-primaryCream' : 'bg-white'} transition-colors duration-300
        hover:bg-primaryCream`}
        key={currentLocation?.id}
        onClick={() => {
          dispatch(setLocation(currentLocation.id))
          dispatch(setConfigurationId(currentLocation?.apiId))
          dispatch(setOpenDropdown(null))
        }}
      >
        <div className="flex items-center h-full gap-2">
          <GenericImage
            src={file.url || ''}
            alt={file.alt || ''}
            wrapperClassName="min-w-[56px] aspect-square rounded-[8px] relative"
            imageClassName="w-full h-full object-cover"
            fill
            sizes="(max-width: 768px) 25vw"
          />

          <p className="text-[20px] font-canela-medium text-primaryText">
            {currentLocation?.title}
          </p>
        </div>

        <div className="">
          <p className="text-[18px] font-calibre-regularF text-primaryText ">
            {currentLocation?.propertiesLength}
          </p>
        </div>
      </li>
    )
  })

  const locationToRender = locations?.find((currentLocation) => location === currentLocation?.id)

  return (
    <div className="w-full h-full relative bg-white rounded-[8px] flex items-center">
      <button
        className="w-full h-full py-3 px-4"
        onClick={() => {
          dispatch(setOpenDropdown(openDropdown === 'location' ? null : 'location'))

          if (openDropdown === 'location') return

          const target = document?.querySelector('.REF_LOCATION_DROPDOWN') as HTMLElement

          if (target && haveRefs) {
            target.scrollIntoView({ behavior: 'smooth', block: 'nearest' })
          }
        }}
      >
        <div className="flex gap-2">
          <div className="flex justify-center items-center">
            <LocationIconSimple />
          </div>

          <p className="text-[18px] font-calibre-regular text-primaryText ">
            {locationToRender?.title || 'Select a destination...'}
          </p>
        </div>
      </button>

      <ul
        className={`w-full absolute top-[100%] bg-white rounded-[8px] shadow-md z-10 mt-4 overflow-hidden py-4 min-w-[350px] ${haveRefs && 'REF_LOCATION_DROPDOWN'}
             ${openDropdown === 'location' ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'}
             transition-opacity duration-300 ease-in-out
        `}
      >
        {locationsDropdownContent}
      </ul>
    </div>
  )
}

export default LocationSelect
