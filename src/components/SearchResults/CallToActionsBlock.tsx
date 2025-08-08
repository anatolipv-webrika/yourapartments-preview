'use client'

import React, { useState } from 'react'
import { buttonVariants } from '../ui/button'
import { FilterIcon } from '@/icons/iconsGeneral'
import { useAppDispatch, useAppSelector } from '@/hooks/redux-hooks'
import { setFiltersOpened, setPriceFilter } from '@/store/features/searchResults'

const CallToActionsBlock = () => {
  const dispatch = useAppDispatch()
  const priceSortValue = useAppSelector((state) => state.searchResult.priceFilter)
  const [openDropdown, setOpenDropdown] = useState(false)

  let text = 'Select'
  if (priceSortValue === 'asc') text = 'Low-High'
  if (priceSortValue === 'desc') text = 'High-Low'

  return (
    <div className="w-full flex justify-between">
      <button
        className={`hover:!bg-primaryBrown hover:!text-white
          [&_div_svg_path]:hover:fill-white ${buttonVariants({ variant: 'outLineWhiteBgSmall', size: 'sm' })}`}
        onClick={() => dispatch(setFiltersOpened())}
      >
        <div className="flex items-center justify-center pt-[0.3em]">
          <FilterIcon />
        </div>
        <p>FILTER</p>
      </button>

      <div className="w-fit relative">
        <button
          className={`${openDropdown && '!bg-primaryBrown text-white'} hover:!bg-primaryBrown hover:!text-white 
          transition-colors duration-300 [&_div_svg_path]:hover:fill-white ${buttonVariants({ variant: 'outLineWhiteBgSmall', size: 'sm' })}`}
          onClick={() => setOpenDropdown((prev) => !prev)}
        >
          <p>Price: {text}</p>
          <div className="flex items-center justify-center gap-1 pt-[0.3em]">
            <svg
              width="24"
              height="25"
              viewBox="0 0 24 25"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              className="transition-colors duration-300"
            >
              <path
                d="M12.3438 14.3657C12.1562 14.5532 11.8125 14.5532 11.625 14.3657L5.625 8.36572C5.4375 8.17822 5.4375 7.83447 5.625 7.64697C5.8125 7.45947 6.15625 7.45947 6.34375 7.64697L12 13.3032L17.625 7.64697C17.8125 7.45947 18.1562 7.45947 18.3438 7.64697C18.5312 7.83447 18.5312 8.17822 18.3438 8.36572L12.3438 14.3657Z"
                fill={openDropdown ? 'white' : '#43382F'}
                className='transition-colors duration-300'
              />
            </svg>
          </div>
        </button>

        {openDropdown && (
          <div className="absolute top-[100%] left-0 w-full mt-2 bg-white shadow-md rounded-lg z-10">
            <ul>
              <li className="cursor-pointer">
                <button
                  className="py-3 w-full text-left pl-4 hover:bg-[#edeceb]"
                  onClick={() => {
                    dispatch(setPriceFilter('asc'))
                    setOpenDropdown(false)
                  }}
                >
                  Price: Low-High
                </button>
              </li>
              <li className="cursor-pointer">
                <button
                  className="py-3 w-full text-left pl-4 hover:bg-[#edeceb]"
                  onClick={() => {
                    dispatch(setPriceFilter('desc'))
                    setOpenDropdown(false)
                  }}
                >
                  Price: High-Low
                </button>
              </li>
            </ul>
          </div>
        )}
      </div>
    </div>
  )
}

export default CallToActionsBlock
