'use client'

import { useAppDispatch, useAppSelector } from '@/hooks/redux-hooks'
import { MapSimpleIcon } from '@/icons/iconsGeneral'
import { setActiveView } from '@/store/features/searchResults'
import React from 'react'

const MapMobileButton = () => {
  const dispatch = useAppDispatch()
  const activeView = useAppSelector((state) => state.searchResult.activeView)

  return (
    <div
      className={`md:hidden fixed bottom-6 right-0 left-0 w-full h-[50px] z-[20] flex ${
        activeView === 'map' ? 'opacity-0 pointer-events-none' : 'opacity-100 pointer-events-auto'
      } transition-opacity duration-300 ease-in-out`}
    >
      <button
        className="m-auto bg-primaryBrown flex justify-center items-center gap-2 px-[20px] py-[15px] rounded-[1000px]"
        onClick={() => dispatch(setActiveView('map'))}
      >
        <div className="flex justify-center items-center">
          <MapSimpleIcon />
        </div>

        <p className="text-white font-calibre-semibold text-[15px] tracking-[1px]">MAP</p>
      </button>
    </div>
  )
}

export default MapMobileButton
