'use client'

import { GenericImage } from '@/components/Generic'
import { useAppSelector } from '@/hooks/redux-hooks'
import { Media } from '@/payload-types'
import { setMobileList } from '@/store/features/searchResults'
import React from 'react'
import { useDispatch } from 'react-redux'

const MobileList = () => {
  const dispatch = useDispatch()
  const isActive = useAppSelector((state) => state.searchResult.mobileList)

  const filteredProperties = useAppSelector((state) => state.searchResult.filteredProperties)

  const propertiesContent = filteredProperties.map((property) => {
    const file = property?.cardData?.mediaArray?.[0]?.file as Media

    const prices = property.apartments?.apartments?.map((apartment) => apartment.price)
    const minPrice = !!prices?.length ? Math.min(...prices) : 200

    return (
      <article
        key={property?.id}
        className="w-full flex flex-row justify-between hover:bg-[#fdf8f5] p-4 border-b-[1px] border-primaryText/20"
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
            <h3 className="text-[20px] font-canela-regular text-primaryText max-w-[90%] line-clamp-2">
              {property?.title}
            </h3>
          )}

          <p className="text-[16px] font-calibre-regular text-primaryText mt-2">
            from <span className="font-canela-medium">£{minPrice.toFixed(0)} </span>/night
          </p>
        </div>
      </article>
    )
  })

  return (
    <div
      className={`${isActive ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'} fixed z-[20] left-0 right-0 bottom-0 h-[66svh]  rounded-tr-[8px] rounded-tl-[8px] shadow-lg bg-primaryWhite overflow-y-scroll`}
    >
      <div className="w-full h-full flex flex-col">
        <button
          className="w-full flex justify-center items-center py-4 sticky top-0 left-0 right-0 bg-primaryWhite z-[20]"
          onClick={() => {
            dispatch(setMobileList())
          }}
        >
          <svg
            width="35"
            height="16"
            viewBox="0 0 35 16"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M34.6522 0.599683C35.1991 1.28959 35.0897 2.29944 34.4036 2.84936L18.4943 15.6476C17.9077 16.1175 17.0824 16.1175 16.5057 15.6476L0.596368 2.84936C-0.0897205 2.29944 -0.199097 1.28959 0.347785 0.599683C0.894668 -0.0902192 1.89894 -0.200204 2.58503 0.349718L17.5 12.348L32.415 0.349718C33.1011 -0.200204 34.1053 -0.0902192 34.6522 0.599683Z"
              fill="#43382F"
            />
          </svg>
        </button>

        <div className="flex flex-col w-full">{propertiesContent}</div>
      </div>
    </div>
  )
}

export default MobileList
