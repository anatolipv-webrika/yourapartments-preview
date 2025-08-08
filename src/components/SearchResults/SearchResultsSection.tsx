'use client'

import React, { useEffect, useState } from 'react'
import CallToActionsBlock from './CallToActionsBlock'
import { useAppDispatch, useAppSelector } from '@/hooks/redux-hooks'
import { setFilters, setProperties } from '@/store/features/searchResults'
import { Property, SearchResultsPage } from '@/payload-types'
import PropertiesList from './PropertiesList'
import DiscountsBanner from '../DiscountsBanner'
import { buttonVariants } from '../ui/button'
import { useSearchParams } from 'next/navigation'
import { getSearchResultsByQuery } from '@/actions'
import dayjs from 'dayjs'
import { setIsLoading } from '@/store/features/root'
import GlobalLoader from '../Custom/GlobalLoader'

type RoomShort = {
  RoomCategoryId: string
}

const SearchResultsSection = ({
  properties,
  discountsBannerData,
}: {
  properties: Property[]
  discountsBannerData: SearchResultsPage['offers']
}) => {
  const isLoading = useAppSelector((state) => state.root.isLoading)
  const dispatch = useAppDispatch()
  const searchParams = useSearchParams()
  const [showMoreActive, setShowMoreActive] = useState(false)

  const bookingBar = useAppSelector((state) => state.bookingBar)

  const search = async () => {
    dispatch(setIsLoading(true))

    const configurationId = searchParams.get('configurationId')
    const checkIn = dayjs(searchParams.get('checkIn')).toISOString()
    const checkOut = dayjs(searchParams.get('checkOut')).toISOString()
    const adults = searchParams.get('adults')
    const children = searchParams.get('children')
    const data = {
      configurationId: configurationId,
      properties: properties
        .filter((property) => {
          return property.parentApiId === configurationId
        })
        .map((property) => ({
          id: property.apiId || '',
          apartments:
            property.apartments?.apartments?.map((apartment) => apartment.apiId || '') || [],
        })),
      startDate: checkIn,
      endDate: checkOut,
      adults: Number(adults),
      children: Number(children),
      currency: 'GBP',
    }

    try {
      const { results } = await getSearchResultsByQuery(
        data.configurationId || '',
        data.properties,
        data.startDate,
        data.endDate,
        data.adults,
        data.children,
        '',
        data.currency,
      )

      if (!results) return

      const filteredProperties = properties
        .filter((property) => {
          return results.find((result) => {
            if (result.data.RoomCategoryAvailabilities.length === 0) return false
            return result.propertyId === property.apiId
          })
        })
        .map((property) => {
          const currentProperty = results.find((result) => result.propertyId === property.apiId)
          const availableRoomIdsByRequest = currentProperty?.data.RoomCategoryAvailabilities.map(
            (room: RoomShort) => room.RoomCategoryId,
          )

          const apartmentsMap = property.apartments?.apartments?.map((apartment) => {
            const currentApartment = currentProperty?.data.RoomCategoryAvailabilities.find(
              (room: RoomShort) => room.RoomCategoryId === apartment.apiId,
            )

            let price =
              currentApartment?.RoomOccupancyAvailabilities?.[0]?.Pricing?.[1]?.Price?.Total?.GBP
            if (!price)
              price =
                currentApartment?.RoomOccupancyAvailabilities?.[0]?.Pricing?.[0]?.Price?.Total?.GBP

            return {
              ...apartment,
              price: !!price ? price : apartment.price,
              status: availableRoomIdsByRequest?.includes(apartment.apiId)
                ? 'available'
                : 'unavailable',
            }
          })

          return {
            ...property,
            apartments: {
              ...property.apartments,
              apartments: apartmentsMap,
            },
          }
        })

      if (configurationId !== 'db8ac122-545f-4778-b814-af570089aac1') {
        dispatch(setProperties([...filteredProperties]))
        return
      }
      //SECOND FOR LONDON

      data.configurationId = '4551723d-633a-4855-81c9-b2de00d1fc8a'
      data.properties = properties
        .filter((property) => {
          return property.parentApiId === '4551723d-633a-4855-81c9-b2de00d1fc8a'
        })
        .map((property) => ({
          id: property.apiId || '',
          apartments:
            property.apartments?.apartments?.map((apartment) => apartment.apiId || '') || [],
        }))

      const results2Data = await getSearchResultsByQuery(
        data.configurationId || '',
        data.properties,
        data.startDate,
        data.endDate,
        data.adults,
        data.children,
        '',
        data.currency,
      )

      if (!results2Data) return

      const filteredProperties2 = properties
        .filter((property) => {
          return results2Data.results.find((result) => {
            if (result.data.RoomCategoryAvailabilities.length === 0) return false
            return result.propertyId === property.apiId
          })
        })
        .map((property) => {
          const currentProperty = results2Data.results.find(
            (result) => result.propertyId === property.apiId,
          )
          const availableRoomIdsByRequest = currentProperty?.data.RoomCategoryAvailabilities.map(
            (room: RoomShort) => room.RoomCategoryId,
          )

          const apartmentsMap = property.apartments?.apartments?.map((apartment) => {
            const currentApartment = currentProperty?.data.RoomCategoryAvailabilities.find(
              (room: RoomShort) => room.RoomCategoryId === apartment.apiId,
            )

            let price =
              currentApartment?.RoomOccupancyAvailabilities?.[0]?.Pricing?.[1]?.Price?.Total?.GBP
            if (!price)
              price =
                currentApartment?.RoomOccupancyAvailabilities?.[0]?.Pricing?.[0]?.Price?.Total?.GBP

            return {
              ...apartment,
              price: !!price ? price : apartment.price,
              status: availableRoomIdsByRequest?.includes(apartment.apiId)
                ? 'available'
                : 'unavailable',
            }
          })

          return {
            ...property,
            apartments: {
              ...property.apartments,
              apartments: apartmentsMap,
            },
          }
        })

      dispatch(setProperties([...filteredProperties, ...filteredProperties2]))
    } catch (error) {
      console.log(error, 'error')
    } finally {
      dispatch(setIsLoading(false))
    }
  }

  useEffect(() => {
    const locationIsDifferent = bookingBar.location !== searchParams.get('location')
    const configurationIdIsDifferent =
      bookingBar.configurationId !== searchParams.get('configurationId')
    const checkInIsDifferent = bookingBar.calendar.checkIn !== searchParams.get('checkIn')
    const checkOutIsDifferent = bookingBar.calendar.checkOut !== searchParams.get('checkOut')
    const adultsIsDifferent =
      Number(bookingBar.guests.adults) !== Number(searchParams.get('adults'))
    const childrenIsDifferent =
      Number(bookingBar.guests.children) !== Number(searchParams.get('children'))

    const needToMakeSearch =
      locationIsDifferent ||
      configurationIdIsDifferent ||
      checkInIsDifferent ||
      checkOutIsDifferent ||
      adultsIsDifferent ||
      childrenIsDifferent

    if (needToMakeSearch) {
      search()
    }

    const typeOfPlace = searchParams.get('typeOfPlace') || undefined
    const priceRange = searchParams.get('priceRange') || undefined
    const bedrooms = searchParams.get('bedrooms') || undefined
    const beds = searchParams.get('beds') || undefined
    const bathrooms = searchParams.get('bathrooms') || undefined
    const amenities = searchParams.get('amenities') || undefined

    if (!typeOfPlace && !priceRange && !bedrooms && !beds && !bathrooms && !amenities) return

    dispatch(setFilters({ typeOfPlace, priceRange, bedrooms, beds, bathrooms, amenities }))
  }, [searchParams])

  const filteredProperties = useAppSelector((state) => state.searchResult.filteredProperties)

  return (
    <>
      {isLoading && (
        <div className="z-[150] fixed inset-0 bg-primaryText/80">
          <GlobalLoader color="#FFF" />
        </div>
      )}
      <div className="w-full flex flex-col gap-8 md:gap-6 py-6">
        <CallToActionsBlock />

        <div className="w-full flex justify-between">
          <p className="calibre-18-black">
            {filteredProperties.length} results <span className="hidden md:block">for VALUE</span>
          </p>

          <button
            className="underline border-none text-right canela-18-black"
            onClick={() => {
              const target = document?.querySelector('.REF_neighborhood') as HTMLDivElement

              if (target) {
                target.classList.add('scroll-mt-20')
                target.scrollIntoView({ behavior: 'smooth' })
              }
            }}
          >
            Explore The Neighbourhood
          </button>
        </div>

        {filteredProperties.length === 0 && (
          <p className="font-canela-medium font-xl text-primaryText text-center">
            No results found
          </p>
        )}
        <PropertiesList properties={filteredProperties.slice(0, 2)} />

        <DiscountsBanner {...discountsBannerData} />

        <PropertiesList properties={filteredProperties.slice(2, 5)} />

        {showMoreActive && <PropertiesList properties={filteredProperties.slice(5)} />}

        {filteredProperties.length > 5 && (
          <div className="w-fit mx-auto">
            <button
              className={`${buttonVariants({ variant: 'outLineWhiteBg', size: 'default' })}`}
              onClick={() => setShowMoreActive((prev) => !prev)}
            >
              {showMoreActive ? (
                <p className="uppercase border-none">Show less</p>
              ) : (
                <p className="uppercase border-none">Show more</p>
              )}
            </button>
          </div>
        )}
      </div>
    </>
  )
}

export default SearchResultsSection
