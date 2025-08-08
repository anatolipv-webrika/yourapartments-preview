'use client'

import React, { Suspense, useCallback, useEffect, useMemo, useState } from 'react'
import {
  APIProvider,
  Map,
  AdvancedMarker,
  AdvancedMarkerAnchorPoint,
  ControlPosition,
} from '@vis.gl/react-google-maps'
import DebugMapStyles from './DebugView'
import { mapStyles } from './mapStyles'
import { Amenity, Media } from '@/payload-types'
import { useAppDispatch, useAppSelector } from '@/hooks/redux-hooks'
import { setActiveView, setMobileList } from '@/store/features/searchResults'
import PropertyCardMap from './PropertyCardMap'
import GlobalLoader from '@/components/Custom/GlobalLoader'
type mapData = {
  id: number
  title: string
  slug: string | null | undefined
  apartments:
    | {
        title: string
        guests: number
        price: number
        taxIncluded?: ('true' | 'false') | null
        bedrooms?: number | null
        bathrooms?: number | null
        kitchens?: number | null
        beds?: {
          kingBeds?: number | null
          doubleBeds?: number | null
          doubleSofaBeds?: number | null
        }
        amenities?: (number | Amenity)[] | null
        mediaArray?:
          | {
              file: number | Media
              id?: string | null
            }[]
          | null
        id?: string | null
      }[]
    | null
    | undefined
  lat: string | null | undefined
  lng: string | null | undefined
  address: string | null | undefined
}[]

const MapSearch: React.FC = () => {
  const dispatch = useAppDispatch()
  const activeView = useAppSelector((state) => state.searchResult.activeView)
  const [activeOpenId, setActiveOpenId] = useState<number | null>(null)
  const setActiveOpenIdHandler = useCallback((id: number | null) => {
    setActiveOpenId(id)
  }, [])
  const rootSticky = useAppSelector((state) => state.root.rootSticky)

  const filteredProperties = useAppSelector((state) => state.searchResult.filteredProperties)

  const mapData: mapData = filteredProperties.map((property) => ({
    id: property.id,
    title: property.title,
    slug: property.slug,
    apartments: property.apartments?.apartments,
    lat: property.locationSection?.locaition?.latitude,
    lng: property.locationSection?.locaition?.longitude,
    address: property.locationSection?.locaition?.address,
  }))

  useEffect(() => {
    if (activeView === 'map') {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = ''
    }
  }, [activeView])

  const defaultBounds = useMemo(() => {
    const lats = mapData.map((d) => parseFloat(d.lat?.trim() ?? '')).filter((n) => !Number.isNaN(n))
    const lngs = mapData.map((d) => parseFloat(d.lng?.trim() ?? '')).filter((n) => !Number.isNaN(n))

    if (!lats.length || !lngs.length) return undefined

    return {
      north: Math.max(...lats),
      south: Math.min(...lats),
      east: Math.max(...lngs),
      west: Math.min(...lngs),
      // optional padding in pixels
      padding: 50,
    } as google.maps.LatLngBoundsLiteral
  }, [filteredProperties])

  //TODO Map configuration in the Map account overides the mapStyles
  return (
    <article
      className={`w-full h-screen sticky top-0 transition-[max-width] duration-300 ease-linear  ${
        activeView === 'map' ? 'max-w-[100%]' : 'xl:max-w-[38%] 2xl:max-w-[45%]'
      }`}
    >
      <button
        className={`absolute z-[2] left-6  justify-center bg-white pl-[12px] pr-[12px] py-2 rounded-[8px] flex items-center gap-2
        shadow-lg hover:opacity-90 transition-opacity duration-300 ease-in-out
        ${rootSticky ? 'top-[80px] md:top-6' : 'top-[20px] md:top-6'}
        `}
        onClick={() => {
          if (activeView === 'map') {
            dispatch(setActiveView('list'))
            return
          }
          dispatch(setActiveView('map'))
        }}
      >
        <div className={`${activeView === 'map' && 'rotate-180'}`}>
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
        {activeView === 'map' && (
          <p className="uppercase font-calibre-semibold text-[18px] text-primaryText tracking-[2px]">
            show list
          </p>
        )}
      </button>
      {activeView === 'map' && (
        <button
          className={`md:hidden absolute z-[2] right-6 top-[80px] md:top-6 justify-center bg-white pl-[12px] pr-[12px] py-2 rounded-[8px] flex items-center gap-2
        shadow-lg hover:opacity-90 transition-opacity duration-300 ease-in-out
        ${rootSticky ? 'top-[80px] md:top-6' : 'top-[20px] md:top-6'}
        `}
          onClick={() => {
            dispatch(setMobileList())
          }}
        >
          <div className={``}>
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
          </div>
        </button>
      )}
      {!defaultBounds ? (
        <div className="absolute z-[10] inset-0">
          <GlobalLoader color="#43382F" />
        </div>
      ) : (
        <APIProvider apiKey={process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY || ''}>
          <Map
            mapId={'e5ac10ada35bc06ef40cd656'}
            className="w-full h-full"
            defaultBounds={defaultBounds}
            defaultCenter={defaultBounds ? undefined : { lat: 0, lng: 0 }}
            defaultZoom={13}
            gestureHandling="greedy"
            zoomControl={true}
            zoomControlOptions={{
              position: ControlPosition.RIGHT_BOTTOM,
            }}
            zoom={defaultBounds ? undefined : 13}
            disableDefaultUI={false}
            streetViewControl={false}
            fullscreenControl={false}
            mapTypeControl={false}
          >
            <DebugMapStyles />
            {mapData.map(({ id, lat, lng, apartments }) => {
              const latNum = parseFloat(lat?.trim() ?? '')
              const lngNum = parseFloat(lng?.trim() ?? '')

              if (!apartments) return null

              const prices = apartments?.map((apartment) => apartment.price)
              const minPrice = Math.min(...prices)

              if (Number.isNaN(latNum) || Number.isNaN(lngNum)) return null

              const currentProperty = filteredProperties?.find((p) => p.id === id)
              return (
                <AdvancedMarker
                  key={id}
                  position={{ lat: latNum, lng: lngNum }}
                  anchorPoint={AdvancedMarkerAnchorPoint.BOTTOM_CENTER}
                  className="!m-0 p-0 bg-transparent"
                >
                  <div className="relative z-[10]">
                    <button
                      id={`marker-${id}`}
                      className={`w-[58px] h-[25px] rounded-[1000px] border-[1px] border-white bg-[#ffcd71] relative flex cursor-pointer hover:bg-primaryText hover:text-white transition-colors duration-300 ease-in-out
                    [&_article]:hover:bg-primaryText [&_div]:hover:bg-primaryText
                    ${activeOpenId === id && 'bg-primaryText text-white [&_article]:bg-primaryText [&_div]:bg-primaryText'}
                    `}
                      onClick={() => {
                        if (activeOpenId === id) {
                          setActiveOpenId(null)
                          return
                        }
                        setActiveOpenId(id)
                      }}
                    >
                      <article
                        className="REF_marker_triangle absolute z-[-1] bottom-0 translate-y-[50%] left-[50%] translate-x-[-50%] bg-[#ffcd71] w-[16px] 
                    h-[16px] rotate-[45deg] border-[1px] border-white transition-colors duration-300"
                      ></article>
                      <div className="REF_marker_triangle absolute z-[2] bg-[#ffcd71] bottom-[-1px] left-[50%] translate-x-[-50%] h-[1px] w-[18px] transition-colors duration-300"></div>
                      <p className="font-calibre-semibold text-[15px] leading-[100%] text-center m-auto">
                        £{minPrice.toFixed(0)}
                      </p>
                    </button>

                    {activeOpenId === id && !!currentProperty && (
                      <div className="absolute z-[3] top-[100%] left-0 translate-x-[-50%] pt-4">
                        <Suspense>
                          <PropertyCardMap
                            property={currentProperty}
                            setActiveOpenIdHandler={setActiveOpenIdHandler}
                          />
                        </Suspense>
                      </div>
                    )}
                  </div>
                </AdvancedMarker>
              )
            })}
          </Map>
        </APIProvider>
      )}
    </article>
  )
}

export default MapSearch
