'use client'

import { Location, Media } from '@/payload-types'
import React, { useState } from 'react'
import { GenericImage } from '../Generic'
import { useAppSelector } from '@/hooks/redux-hooks'
import Link from 'next/link'
import { usePropertySlug } from '@/hooks/usePropertySlug'

const PropertiesListAside = () => {
  const [isOpen, setIsOpen] = useState(true)
  const activeView = useAppSelector((state) => state.searchResult.activeView)

  const filteredProperties = useAppSelector((state) => state.searchResult.filteredProperties)

  const extension = usePropertySlug()

  const propertiesContent = filteredProperties.map((property) => {
    const file = property?.cardData?.mediaArray?.[0]?.file as Media

    const prices = property.apartments?.apartments?.map((apartment) => apartment.price)
    const minPrice = !!prices?.length ? Math.min(...prices) : 200

    const parentLocationSrc = property.locationParent as Location

    return (
      <article
        key={property?.id}
        className="w-full flex flex-col lg:flex-row justify-between hover:shadow-lg hover:bg-[#fdf8f5] p-4"
        onMouseEnter={() => {
          const target = document?.querySelector(`#marker-${property?.id}`) as HTMLDivElement

          if (target) {
            target.classList.add('!bg-primaryText')
            target.classList.add('!text-white')

            const target2 = target?.querySelectorAll(
              '.REF_marker_triangle',
            ) as NodeListOf<HTMLDivElement>

            target2.forEach((item) => item.classList.add('!bg-primaryText'))
          }
        }}
        onMouseLeave={() => {
          const target = document?.querySelector(`#marker-${property?.id}`) as HTMLDivElement

          if (target) {
            target.classList.remove('!bg-primaryText')
            target.classList.remove('!text-white')

            const target2 = target?.querySelectorAll(
              '.REF_marker_triangle',
            ) as NodeListOf<HTMLDivElement>

            target2.forEach((item) => item.classList.remove('!bg-primaryText'))
          }
        }}
      >
        <GenericImage
          src={file?.url || ''}
          alt={file?.alt || ''}
          fill={true}
          wrapperClassName="relative w-[100px] min-w-[100px] h-[100px] rounded-[8px] overflow-hidden"
          imageClassName="w-full h-full object-cover"
          sizes="(max-width: 768px) 100vw (max-width: 1200px) 50vw, 33vw"
        />

        <div className="w-full px-4">
          {property?.title && (
            <Link href={`/locations/${parentLocationSrc.slug}/${property?.slug}?${extension}`}>
              <h3 className="text-[20px] font-canela-regular text-primaryText max-w-[90%] line-clamp-2">
                {property?.title}
              </h3>
            </Link>
          )}

          <p className="text-[16px] font-calibre-regular text-primaryText mt-2">
            from <span className="font-canela-medium">£{minPrice.toFixed(0)} </span>/night
          </p>
        </div>
      </article>
    )
  })

  return (
    <div className="hidden md:block">
      {activeView === 'map' && (
        <>
          <button
            className={`absolute z-[6] top-[197px] left-6 bg-white p-[8px] aspect-square flex justify-center items-center rounded-[8px] shadow-lg 
              hover:bg-primaryText [&_svg_path]:hover:fill-white ${
                isOpen ? 'translate-x-[-60px] opacity-0' : 'translate-x-0 opacity-100'
              }
        transition-[transform,opacity,colors] duration-300 ease-in-out
        `}
            onClick={() => setIsOpen(true)}
          >
            <svg
              width="26"
              height="24"
              viewBox="0 0 26 24"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              className="transition-colors duration-300"
            >
              <path
                d="M14.25 4.375C13.8984 4.375 13.625 4.6875 13.625 5V9.10156L11.75 7.38281V5C11.75 3.63281 12.8438 2.5 14.25 2.5H23C24.3672 2.5 25.5 3.63281 25.5 5V20C25.5 21.4062 24.3672 22.5 23 22.5H16.125C16.5156 21.9922 16.75 21.3281 16.75 20.625H23C23.3125 20.625 23.625 20.3516 23.625 20V5C23.625 4.6875 23.3125 4.375 23 4.375H14.25ZM16.6328 12.5V12.5391C16.4766 11.9531 16.1641 11.4453 15.7344 11.0547L15.5 10.8203V10.625C15.5 10.3125 15.7734 10 16.125 10H17.375C17.6875 10 18 10.3125 18 10.625V11.875C18 12.2266 17.6875 12.5 17.375 12.5H16.6328ZM16.75 16.25V13.75H17.375C17.6875 13.75 18 14.0625 18 14.375V15.625C18 15.9766 17.6875 16.25 17.375 16.25H16.75ZM19.25 10.625C19.25 10.3125 19.5234 10 19.875 10H21.125C21.4375 10 21.75 10.3125 21.75 10.625V11.875C21.75 12.2266 21.4375 12.5 21.125 12.5H19.875C19.5234 12.5 19.25 12.2266 19.25 11.875V10.625ZM19.875 13.75H21.125C21.4375 13.75 21.75 14.0625 21.75 14.375V15.625C21.75 15.9766 21.4375 16.25 21.125 16.25H19.875C19.5234 16.25 19.25 15.9766 19.25 15.625V14.375C19.25 14.0625 19.5234 13.75 19.875 13.75ZM16.125 6.25H17.375C17.6875 6.25 18 6.5625 18 6.875V8.125C18 8.47656 17.6875 8.75 17.375 8.75H16.125C15.7734 8.75 15.5 8.47656 15.5 8.125V6.875C15.5 6.5625 15.7734 6.25 16.125 6.25ZM19.25 6.875C19.25 6.5625 19.5234 6.25 19.875 6.25H21.125C21.4375 6.25 21.75 6.5625 21.75 6.875V8.125C21.75 8.47656 21.4375 8.75 21.125 8.75H19.875C19.5234 8.75 19.25 8.47656 19.25 8.125V6.875ZM1.28125 11.7578L6.28125 7.1875C7.25781 6.32812 8.70312 6.32812 9.67969 7.1875L14.6797 11.7578C15.1875 12.2656 15.5 12.9297 15.5 13.6328V20C15.5 21.4062 14.3672 22.5 13 22.5H3C1.59375 22.5 0.5 21.4062 0.5 20V13.6328C0.5 12.9297 0.773438 12.2656 1.28125 11.7578ZM2.375 13.6328V20C2.375 20.3516 2.64844 20.625 3 20.625H13C13.3125 20.625 13.625 20.3516 13.625 20V13.6328C13.625 13.4375 13.5469 13.2812 13.3906 13.1641L8.39062 8.55469C8.15625 8.35938 7.80469 8.35938 7.57031 8.55469L2.57031 13.1641C2.41406 13.2812 2.375 13.4375 2.375 13.6328ZM6.125 14.0625C6.125 13.5547 6.51562 13.125 7.0625 13.125H8.9375C9.44531 13.125 9.875 13.5547 9.875 14.0625V15.9375C9.875 16.4844 9.44531 16.875 8.9375 16.875H7.0625C6.51562 16.875 6.125 16.4844 6.125 15.9375V14.0625Z"
                fill="#43382F"
              />
            </svg>
          </button>
          <button
            className={`absolute z-[2] top-[197px] left-[374px] justify-center bg-white pl-[6px] pr-[6px] py-2 rounded-tr-[8px] rounded-br-[8px] flex items-center gap-2 shadow-lg
        ${!isOpen && 'hidden'}
        `}
            onClick={() => {
              setIsOpen(false)
            }}
          >
            <div className={``}>
              <svg
                width="11"
                height="19"
                viewBox="0 0 11 19"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M1.33594 8.83594L8.83594 1.375C9.1875 0.984375 9.77344 0.984375 10.1641 1.375C10.5156 1.72656 10.5156 2.3125 10.1641 2.66406L3.28906 9.5L10.125 16.375C10.5156 16.7266 10.5156 17.3125 10.125 17.6641C9.77344 18.0547 9.1875 18.0547 8.83594 17.6641L1.33594 10.1641C0.945312 9.8125 0.945312 9.22656 1.33594 8.83594Z"
                  fill="#43382F"
                />
              </svg>
            </div>
          </button>
        </>
      )}
      <div
        className={`w-full bg-white max-w-[351px] flex flex-col max-h-[calc(100vh-212px)] overflow-y-auto absolute z-[2] left-6 top-[197px] ${
          activeView === 'map' && isOpen
            ? 'opacity-100 translate-x-0'
            : 'opacity-0 translate-x-[-100%]'
        } transition-[opacity,transform] duration-500 ease-in-out rounded-[8px] rounded-tr-[0px] hide_scroll_bar !overflow-x-visible`}
      >
        {propertiesContent}
      </div>
    </div>
  )
}

export default PropertiesListAside
