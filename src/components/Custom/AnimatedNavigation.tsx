'use client'

import { CloseIcon, PinIcon } from '@/icons/iconsGeneral'
import { Page } from '@/payload-types'
import { generateHref, LinkObject } from '@/utilities/generateHref'
import Link from 'next/link'
import React, { useState } from 'react'

const AnimatedNavigation = ({ links }: { links: Page['hero']['links'] }) => {
  const [showLocations, setShowLocations] = useState(false)

  const linksContent =
    (Array.isArray(links) &&
      links.length > 0 &&
      links.map((item, i) => {
        return (
          <div className="w-fit" key={`${item?.link.label}${i}`}>
            <Link
              className="text-white underline font-calibre-semibold text-[20px]"
              prefetch={true}
              href={generateHref(item as LinkObject)}
            >
              {item?.link.label}
            </Link>
          </div>
        )
      })) ||
    []

  const linksContentMobile =
    (Array.isArray(links) &&
      links.length > 0 &&
      links.map((item, i) => {
        return (
          <li
            className="w-full px-[45px] py-[20px] bg-black/50 relative border-[1px] border-white"
            key={`${item?.link.label}${i}`}
          >
            <div className="w-fit justify-center items-center flex absolute top-[50%] translate-y-[-50%] left-4">
              <PinIcon />
            </div>
            <Link
              className="text-white font-calibre-semibold text-[20px] flex items-center"
              prefetch={true}
              href={generateHref(item as LinkObject)}
            >
              <p className="">{item?.link.label}</p>
            </Link>
          </li>
        )
      })) ||
    []

  return (
    <>
      <div className="md:hidden w-full relative z-[3] mt-auto">
        <ul className="w-full flex flex-col">{linksContentMobile}</ul>
      </div>
      <div
        className="mt-auto absolute z-[3] bottom-0 left-0 right-0 pb-[60px] max-w-[1920px] 
          mx-auto pl-[40px] pr-4 items-center gap-10 hidden md:flex"
      >
        <div className="w-fit flex items-center gap-5">
          <div>
            <PinIcon />
          </div>

          <div
            className={`h-[2px] bg-white/50 transition-[width] duration-700 ease-linear ${showLocations ? 'w-[40px] SHD:w-[55px]' : 'w-[30px] SHD:w-[35px]'}`}
          ></div>
        </div>
        {Array.isArray(links) && links.length > 0 && (
          <ul
            className={`flex gap-[80px] transition-opacity duration-700 ease-in-out ${
              showLocations ? 'opacity-100' : 'opacity-0'
            }`}
          >
            {linksContent}
          </ul>
        )}

        <div
          className={`absolute z-[2] left-[130px] transition-transform duration-700 ease-in-out
         ${!showLocations ? 'translate-x-0' : 'translate-x-[calc(90vw-60px)]'}
        `}
        >
          {!showLocations ? (
            <button
              aria-label="Show locations"
              className=" text-white font-calibre-semibold text-[20px] px-4 pt-[4px]
               rounded-[80px] bg-primaryYellow border-[1px] border-primaryYellow
               OUR_LOCATION_BUTTON_REF"
              type="button"
              onClick={() => setShowLocations(true)}
            >
              Our Locations
            </button>
          ) : (
            <button className="ml-auto" type="button" onClick={() => setShowLocations(false)}>
              <CloseIcon />
            </button>
          )}
        </div>
      </div>
    </>
  )
}

export default AnimatedNavigation
