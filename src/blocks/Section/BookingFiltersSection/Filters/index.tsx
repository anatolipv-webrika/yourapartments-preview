'use client'

import RichText from '@/components/RichText'
import { useAppDispatch } from '@/hooks/redux-hooks'
import { Arrow } from '@/icons/iconsGeneral'
import { Location, SectionBlock } from '@/payload-types'
import { setFilteredCardsIds } from '@/store/features/filters'
import React, { useState } from 'react'

const Filters: React.FC<SectionBlock> = (props) => {
  const dispatch = useAppDispatch()

  const { heading, filterByLocations, links } = props

  const [selectedValue, setSelectedValue] = useState<string>('All')
  const [openDropdown, setOpenDropdown] = useState<boolean>(false)

  const constantAll = {
    id: 0,
    title: 'All',
  }

  const filtersContent = [constantAll, ...(filterByLocations as Location[])]?.map((filter) => {
    return (
      <li key={filter?.id} className="w-full">
        <button
          className={`w-full text-base font-calibre-regular ${
            selectedValue === filter?.title ? 'text-white bg-gray-500' : 'text-black bg-white'
          } hover:text-white hover:bg-gray-500 py-2 px-4 transition-colors duration-300 ease-in-out text-left`}
          onClick={() => {
            setSelectedValue(filter?.title)
            setOpenDropdown(false)
            const filteredIds = props?.components
              ?.filter((component) => {
                if (filter?.title === 'All') return true
                const parent = component?.parentLocation as Location
                return parent.id === filter?.id
              })
              .map((component) => component?.id)
            dispatch(setFilteredCardsIds(filteredIds))
          }}
        >
          {filter?.title}
        </button>
      </li>
    )
  })

  return (
    <div className="w-full flex flex-col lg:flex-row lg:justify-between lg:items-center relative z-[3]">
      <div className="flex flex-col lg:flex-row gap-6 lg:gap-10 items-center w-full">
        {heading && (
          <div className="text-primaryOrange font-canela-medium text-[25px]">
            <RichText data={heading} />
          </div>
        )}
        {!!filterByLocations?.length && (
          <div className="w-full max-w-[300px] flex px-4 py-2 bg-white border-[1px] border-black rounded-[12px] relative">
            <div className="m-auto flex flex-col gap-1 w-full">
              <p className="text-gray-500 text-[12px] font-calibre-regular">Location</p>

              <div className="w-full flex justify-between items-center">
                <p className="w-full text-black text-base font-calibre-regular">{selectedValue}</p>

                <button
                  className={`min-w-[20px] flex justify-center items-center ${openDropdown ? 'rotate-[-90deg]' : 'rotate-[90deg]'}
                  transition-transform duration-300 ease-in-out
                  `}
                  onClick={() => setOpenDropdown((prev) => !prev)}
                >
                  <Arrow color="#000" />
                </button>
              </div>
            </div>
            {openDropdown && (
              <ul className="absolute top-[100%] left-0 w-full bg-white border-[1px] border-black rounded-[12px] flex flex-col overflow-hidden">
                {filtersContent}
              </ul>
            )}
          </div>
        )}
      </div>

      <div className="w-full flex justify-center lg:justify-end mt-4">
        <button
          className="pt-[4px] pb-[2px] font-calibre text-[15px] rounded-[50px] border-[1px] border-black text-black hover:bg-black hover:text-white tracking-[0.1em] transition-color duration-300 ease-in-out px-4"
          onClick={() => {
            const filteredIds = props?.components?.map((component) => component?.id)
            dispatch(setFilteredCardsIds(filteredIds))
            setSelectedValue('All')
          }}
        >
          {links?.[0]?.link?.label}
        </button>
      </div>
    </div>
  )
}

export default Filters
