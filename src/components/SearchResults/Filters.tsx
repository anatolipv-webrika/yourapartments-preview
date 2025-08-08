'use client'

import { useAppDispatch, useAppSelector } from '@/hooks/redux-hooks'
import { CloseClear, MinusIconSimple, PlusIconSimple } from '@/icons/iconsGeneral'
import { setFiltersOpened } from '@/store/features/searchResults'
import React, { useEffect, useMemo, useRef, useState } from 'react'
import PriceRange from './PriceRangeInput'
import { buttonVariants } from '../ui/button'
import { useSearchParams } from 'next/navigation'
import { Amenity } from '@/payload-types'

const SearchResultFilters = () => {
  const dispatch = useAppDispatch()
  const searchParams = useSearchParams()
  const filteredOpened = useAppSelector((state) => state.searchResult.filtersOpened)
  const filteredProperties = useAppSelector((state) => state.searchResult.filteredProperties)

  const [selectedAmenitiesFiltersIds, setSelectedAmenitiesFiltersIds] = useState<string[]>(() => {
    const currentFilters = searchParams.get('amenities')
    if (currentFilters) return currentFilters.split('-')

    return []
  })

  useEffect(() => {
    if (filteredOpened) {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = ''
    }
  }, [filteredOpened])

  //TYPE
  const [typeOfPlace, setTypeOfPlace] = useState<'Any type' | 'Room' | 'Entire Apartment'>(() => {
    if (searchParams.get('typeOfPlace')) {
      return searchParams.get('typeOfPlace') as 'Any type' | 'Room' | 'Entire Apartment'
    }
    return 'Any type'
  })
  //PRICE
  const minPriceFromTheUrl = searchParams.get('priceRange')?.split('-')[0] || 0
  const maxPriceFromTheUrl = searchParams.get('priceRange')?.split('-')[1] || 1000
  const minValue_ref = useRef(Number(minPriceFromTheUrl) || 0)
  const maxValue_ref = useRef(Number(maxPriceFromTheUrl) || 0)
  const [isResetPriceRange, setIsResetPriceRange] = useState(false)

  //ROOMS AND beds
  const [bedrooms, setBedrooms] = useState<number | 'any'>(() => {
    if (searchParams.get('bedrooms')) {
      return Number(searchParams.get('bedrooms'))
    }
    return 'any'
  })
  const [beds, setBeds] = useState<number | 'any'>(() => {
    if (searchParams.get('beds')) {
      return Number(searchParams.get('beds'))
    }
    return 'any'
  })
  const [bathrooms, setBathrooms] = useState<number | 'any'>(() => {
    if (searchParams.get('bathrooms')) {
      return Number(searchParams.get('bathrooms'))
    }
    return 'any'
  })

  const amenitiesFilters = useMemo(() => {
    const amenities: { id: number; title: string }[] = []
    filteredProperties.forEach((property) => {
      const apartments = property.apartments?.apartments
      if (!apartments) return

      apartments.forEach((apartment) => {
        if (!!apartment.amenities?.length) {
          apartment.amenities.forEach((amenity) => {
            //find if amenity is already in the array
            const amenityExists = amenities.some((a) => a.id === (amenity as Amenity).id)
            if (amenityExists) return
            amenities.push({
              id: (amenity as Amenity).id,
              title: (amenity as Amenity).title,
            })
          })
        }
      })
    })

    return amenities
  }, [filteredProperties])

  const amenitiesContent = amenitiesFilters.map((amenity) => {
    const isSelected = selectedAmenitiesFiltersIds.includes(String(amenity.id))

    return (
      <div className="flex items-center gap-2" key={amenity.id}>
        <button
          className={` w-[20px] aspect-square border-[1px] border-primaryText rounded-[6px] flex justify-center items-center hover:bg-primaryText 
            ${isSelected ? 'bg-primaryText' : 'bg-transparent'}`}
          onClick={() => {
            if (isSelected) {
              setSelectedAmenitiesFiltersIds((prev) =>
                prev.filter((id) => id !== String(amenity.id)),
              )
            } else {
              setSelectedAmenitiesFiltersIds((prev) => [...prev, String(amenity.id)])
            }
          }}
        >
          {isSelected && (
            <svg
              width="14"
              height="10"
              viewBox="0 0 14 10"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M12.9336 1.01416C13.1797 1.2876 13.1797 1.69775 12.9336 1.94385L5.71484 9.1626C5.44141 9.43604 5.03125 9.43604 4.78516 9.1626L1.06641 5.44385C0.792969 5.19775 0.792969 4.7876 1.06641 4.5415C1.3125 4.26807 1.72266 4.26807 1.96875 4.5415L5.22266 7.79541L12.0039 1.01416C12.25 0.768066 12.6602 0.768066 12.9062 1.01416H12.9336Z"
                fill="white"
              />
            </svg>
          )}
        </button>

        <p className="text-[18px] font-calibre-regular text-primaryText">{amenity.title}</p>
      </div>
    )
  })

  return (
    <div
      className={`fixed z-[100] inset-0 bg-[#2e2d2d] flex transition-[opacity,transform] duration-700 ease-in-out ${
        filteredOpened ? 'opacity-100 translate-x-[0]' : 'opacity-0 translate-x-[100%]'
      }`}
    >
      <div className="w-full max-w-[634px] h-[calc(100vh-120px)] m-auto relative bg-primaryWhite rounded-[12px] overflow-y-auto">
        <div className="w-full py-4 flex justify-center items-center relative border-b-[1px] border-primaryCream">
          <button
            className="absolute z-[2] right-3 top-[50%] translate-y-[-50%] flex justify-center items-center"
            onClick={() => dispatch(setFiltersOpened())}
          >
            <CloseClear />
          </button>
          <p className="text-[30px] font-canela-regular text-primaryText leading-[42px]">Filters</p>
        </div>

        <div className="w-full flex flex-col py-[32px] px-[24px]">
          <div className="w-full flex flex-col gap-4 border-b-[1px] border-primaryCream pb-[32px]">
            <p className="font-canela-regular text-primaryText text-[20px] leading-[100%]">
              Type of place
            </p>

            <div className="w-full grid grid-cols-3 border-[1px] border-primaryText rounded-[8px] p-[10px]">
              <button
                className={`w-full text-primaryText h-[38px]  font-calibre-regular text-[18px] hover:bg-primaryCream rounded-[8px] ${
                  typeOfPlace === 'Any type' && 'bg-primaryCream'
                }`}
                onClick={() => setTypeOfPlace('Any type')}
              >
                Any type
              </button>
              <button
                className={`w-full text-primaryText h-[38px]  font-calibre-regular text-[18px] hover:bg-primaryCream rounded-[8px] ${
                  typeOfPlace === 'Room' && 'bg-primaryCream'
                }`}
                onClick={() => setTypeOfPlace('Room')}
              >
                Room
              </button>
              <button
                className={`w-full text-primaryText h-[38px]  font-calibre-regular text-[18px] hover:bg-primaryCream rounded-[8px] ${
                  typeOfPlace === 'Entire Apartment' && 'bg-primaryCream'
                }`}
                onClick={() => setTypeOfPlace('Entire Apartment')}
              >
                Entire Apartment
              </button>
            </div>
          </div>
          <div className="w-full flex flex-col gap-4 border-b-[1px] border-primaryCream py-[32px]">
            <p className="font-canela-regular text-primaryText text-[20px] leading-[100%]">
              Price Range
            </p>

            <PriceRange
              min={0}
              max={1000}
              onChange={({ min, max }) => {
                minValue_ref.current = min
                maxValue_ref.current = max
              }}
              initialMin={minValue_ref.current}
              initialMax={maxValue_ref.current}
              isResetPriceRange={isResetPriceRange}
              setIsResetPriceRange={setIsResetPriceRange}
            />
          </div>

          <div className="w-full flex flex-col gap-4 border-b-[1px] border-primaryCream py-[32px]">
            <p className="font-canela-regular text-primaryText text-[20px] leading-[100%]">
              Rooms and Beds
            </p>

            <div className="w-full p-2 flex justify-between items-center">
              <p className="text-[18px] text-primaryText font-calibre-regular  ">Bedrooms</p>

              <div className="flex items-center gap-2">
                <button
                  disabled={bedrooms === 'any'}
                  onClick={() => {
                    if (bedrooms === 1) {
                      setBedrooms('any')
                      return
                    }

                    if (bedrooms !== 'any') {
                      setBedrooms(bedrooms - 1)
                    }
                  }}
                >
                  <MinusIconSimple />
                </button>

                <p className="min-w-[30px] text-center">{bedrooms === 'any' ? 'Any' : bedrooms}</p>

                <button
                  onClick={() => {
                    if (bedrooms === 'any') {
                      setBedrooms(1)
                    }

                    if (bedrooms !== 'any') {
                      setBedrooms(bedrooms + 1)
                    }
                  }}
                >
                  <PlusIconSimple />
                </button>
              </div>
            </div>

            <div className="w-full p-2 flex justify-between items-center">
              <p className="text-[18px] text-primaryText font-calibre-regular  ">Beds</p>

              <div className="flex items-center gap-2">
                <button
                  disabled={beds === 'any'}
                  onClick={() => {
                    if (beds === 1) {
                      setBeds('any')
                      return
                    }

                    if (beds !== 'any') {
                      setBeds(beds - 1)
                    }
                  }}
                >
                  <MinusIconSimple />
                </button>

                <p className="min-w-[30px] text-center">{beds === 'any' ? 'Any' : beds}</p>

                <button
                  onClick={() => {
                    if (beds === 'any') {
                      setBeds(1)
                    }

                    if (beds !== 'any') {
                      setBeds(beds + 1)
                    }
                  }}
                >
                  <PlusIconSimple />
                </button>
              </div>
            </div>

            <div className="w-full p-2 flex justify-between items-center">
              <p className="text-[18px] text-primaryText font-calibre-regular">Bathrooms</p>

              <div className="flex items-center gap-2">
                <button
                  disabled={bathrooms === 'any'}
                  onClick={() => {
                    if (bathrooms === 1) {
                      setBathrooms('any')
                      return
                    }

                    if (bathrooms !== 'any') {
                      setBathrooms(bathrooms - 1)
                    }
                  }}
                >
                  <MinusIconSimple />
                </button>

                <p className="min-w-[30px] text-center">
                  {bathrooms === 'any' ? 'Any' : bathrooms}
                </p>

                <button
                  onClick={() => {
                    if (bathrooms === 'any') {
                      setBathrooms(1)
                    }

                    if (bathrooms !== 'any') {
                      setBathrooms(bathrooms + 1)
                    }
                  }}
                >
                  <PlusIconSimple />
                </button>
              </div>
            </div>
          </div>

          <div className="w-full flex flex-col gap-4 border-b-[1px] border-primaryCream pt-[32px] pb-[114px]">
            <p className="font-canela-regular text-primaryText text-[20px] leading-[100%]">
              Amenities
            </p>

            <div className="w-full grid grid-cols-1 md:grid-cols-2 gap-4">{amenitiesContent}</div>
          </div>
        </div>

        <div className="sticky bottom-0 left-0 right-0 flex gap-4 py-4 px-6 items-stretch bg-primaryWhite">
          <button
            onClick={() => {
              setTypeOfPlace('Any type')
              setBedrooms('any')
              setBeds('any')
              setBathrooms('any')
              setIsResetPriceRange(true)
              setSelectedAmenitiesFiltersIds([])
            }}
            className={`${buttonVariants({
              size: 'default',
              variant: 'outLineWhiteBg',
              className: 'flex-1',
            })}`}
          >
            CLEAR
          </button>
          <button
            onClick={() => {
              //add filters to url
              //first need to get current url with all existing search params
              const currentUrl = new URL(window.location.href)
              if (typeOfPlace !== 'Any type') {
                currentUrl.searchParams.set('typeOfPlace', typeOfPlace) //remove typeOfPlace param if Any type selected
              } else {
                currentUrl.searchParams.delete('typeOfPlace')
              }

              currentUrl.searchParams.set(
                'priceRange',
                `${minValue_ref.current}-${maxValue_ref.current}`,
              )
              if (!!bedrooms && bedrooms !== 'any') {
                currentUrl.searchParams.set('bedrooms', bedrooms?.toString())
              } else {
                currentUrl.searchParams.delete('bedrooms')
              }

              if (!!beds && beds !== 'any') {
                currentUrl.searchParams.set('beds', beds?.toString())
              } else {
                currentUrl.searchParams.delete('beds')
              }

              if (!!bathrooms && bathrooms !== 'any') {
                currentUrl.searchParams.set('bathrooms', bathrooms?.toString())
              } else {
                currentUrl.searchParams.delete('bathrooms')
              }

              if (!!selectedAmenitiesFiltersIds.length) {
                currentUrl.searchParams.set(
                  'amenities',
                  selectedAmenitiesFiltersIds.map((id) => id).join('-'),
                )
              } else {
                currentUrl.searchParams.delete('amenities')
              }

              window.history.pushState({}, '', currentUrl.href)

              //close filters
              dispatch(setFiltersOpened())
            }}
            className={`${buttonVariants({
              size: 'default',
              variant: 'link',
              className: 'flex-1',
            })}`}
          >
            APPLY
          </button>
        </div>
      </div>
    </div>
  )
}

export default SearchResultFilters
