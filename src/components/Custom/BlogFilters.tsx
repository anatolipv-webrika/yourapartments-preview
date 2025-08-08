'use client'

import { useAppDispatch } from '@/hooks/redux-hooks'
import { Arrow } from '@/icons/iconsGeneral'
import { Location } from '@/payload-types'
import { resetBlogFiltersState, setIsBlogContentLoading } from '@/store/features/blogFilters'
import { usePathname, useRouter, useSearchParams } from 'next/navigation'
import React, { useState } from 'react'

const BlogFilters = ({ filterByLocations }: { filterByLocations: Location[] }) => {
  const dispatch = useAppDispatch()
  const pathname = usePathname()
  const searchParams = useSearchParams()
  const router = useRouter()

  const [selectedValue, setSelectedValue] = useState<string>(() => {
    const locationId = searchParams.get('locationId')
    return !!locationId ? locationId : 'All'
  })
  const [openDropdown, setOpenDropdown] = useState<boolean>(false)

  const constantAll = {
    id: 0,
    title: 'All',
  }

  const filtersContent = [constantAll, ...filterByLocations]?.map((filter) => {
    return (
      <li key={filter?.id} className="w-full">
        <button
          className={`w-full text-base font-calibre-regular ${
            Number(selectedValue) === filter?.id ? 'text-white bg-gray-500' : 'text-black bg-white'
          } hover:text-white hover:bg-gray-500 py-2 px-4 transition-colors duration-300 ease-in-out text-left`}
          onClick={() => {
            if (filter?.title === 'All') {
              dispatch(resetBlogFiltersState())
              dispatch(setIsBlogContentLoading(true))
              router.push('/blog')
              return
            }

            setSelectedValue(filter?.id?.toString())
            setOpenDropdown(false)
            window.history.pushState({}, '', `${pathname}?locationId=${filter?.id}`)
          }}
        >
          {filter?.title}
        </button>
      </li>
    )
  })

  const valueToShow =
    filterByLocations.find((location) => location.id === Number(selectedValue))?.title ?? 'All'

  return (
    <div className="w-full flex flex-col lg:flex-row lg:justify-between lg:items-center relative z-[3] content_wrapper py-[40px] xl:py-[80px]">
      <div className="flex flex-col lg:flex-row gap-6 lg:gap-10 items-center w-full">
        <div className="text-primaryOrange font-canela-medium text-[25px]">
          <p>Filter By</p>
        </div>

        {!!filterByLocations?.length && (
          <div className="w-full max-w-[300px] flex px-4 py-2 bg-white border-[1px] border-black rounded-[12px] relative">
            <div className="m-auto flex flex-col gap-1 w-full">
              <p className="text-gray-500 text-[12px] font-calibre-regular">Location</p>

              <div className="w-full flex justify-between items-center">
                <p className="w-full text-black text-base font-calibre-regular">{valueToShow}</p>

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
            dispatch(resetBlogFiltersState())
            dispatch(setIsBlogContentLoading(true))
            router.push('/blog')
          }}
        >
          RESET FILTERS
        </button>
      </div>
    </div>
  )
}

export default BlogFilters
