import { GenericImage } from '@/components/Generic'
import { useAppDispatch, useAppSelector } from '@/hooks/redux-hooks'
import { Media } from '@/payload-types'
import { setConfigurationId, setLocation, setOpenDropdown } from '@/store/features/bookingBar'
import React from 'react'

const LocationSelectMobile = () => {
  const dispatch = useAppDispatch()
  const locations = useAppSelector((state) => state.bookingBar.locations)

  const locationsDropdownContent = locations?.map((location) => {
    const file = location?.BookingMedia as Media

    return (
      <li
        className={`w-full px-4 py-2 flex items-center justify-between cursor-pointer bg-primaryWhite transition-colors duration-300
        hover:bg-primaryCream`}
        key={location?.id}
        onClick={() => {
          dispatch(setOpenDropdown('calendar'))
          dispatch(setLocation(location.id))
          dispatch(setConfigurationId(location?.apiId))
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

          <p className="text-[20px] font-canela-medium text-primaryText">{location?.title}</p>
        </div>

        <div className="">
          <p className="text-[18px] font-calibre-regularF text-primaryText ">
            {location?.propertiesLength}
          </p>
        </div>
      </li>
    )
  })

  return (
    <div className="w-full h-full relative bg-primaryWhite rounded-[8px] flex items-center">
      <ul className="w-full bg-primaryWhite rounded-[8px] shadow-md z-10 mt-4 py-4">
        {locationsDropdownContent}
      </ul>
    </div>
  )
}

export default LocationSelectMobile
