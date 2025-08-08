'use client'
import { LocationIconSimple } from '@/icons/iconsGeneral'
import React, { useLayoutEffect, useState } from 'react'

const LocationButton = () => {
  const [locationSection, SetLocationSection] = useState<HTMLElement | null>(null)

  useLayoutEffect(() => {
    const sectionElements = Array.from(document.querySelectorAll<HTMLElement>('.anchor_section'))

    const data = sectionElements
      .map((sectionElement) => ({
        key: sectionElement.dataset.anchor ?? '',
        label: sectionElement.dataset.label ?? '',
        el: sectionElement,
      }))
      .filter((s) => s.key && s.label === 'Location')[0]

    SetLocationSection(data?.el || null)
  }, [])

  return (
    <button
      onClick={() => locationSection?.scrollIntoView({ behavior: 'smooth' })}
      className="flex xl:h-[32px] items-center justify-center gap-[8px] font-canela-medium xl:font-calibre-semibold text-[18px] xl:text-[15px] leading-[100%] xl:tracking-[1.5px] text-primaryText xl:border border-primaryText xl:rounded-full xl:pr-[25px] xl:pl-[20px]"
    >
      <div className="hidden xl:flex [&_svg]:size-[20px] items-center justify-center">
        <LocationIconSimple />
      </div>
      <p className="underline xl:no-underline xl:uppercase ">How to get here</p>
    </button>
  )
}

export default LocationButton
