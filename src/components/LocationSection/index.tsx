'use client'
import React, { useEffect, useRef } from 'react'
import { GenericImage } from '../Generic'
import { TrainIcon, SubwayIcon, AirportIcon } from '@/icons/iconsGeneral2'
import { PinWhite } from '@/icons/iconsGeneral'

const customMapStyle = [
  {
    featureType: 'all',
    elementType: 'geometry.fill',
    stylers: [
      {
        weight: '2.00',
      },
      {
        color: '#ff0000',
      },
      {
        visibility: 'on',
      },
    ],
  },
  {
    featureType: 'all',
    elementType: 'geometry.stroke',
    stylers: [
      {
        color: '#9c9c9c',
      },
    ],
  },
  {
    featureType: 'all',
    elementType: 'labels.text',
    stylers: [
      {
        visibility: 'simplified',
      },
    ],
  },
  {
    featureType: 'administrative',
    elementType: 'labels.text.fill',
    stylers: [
      {
        color: '#555555',
      },
      {
        visibility: 'on',
      },
    ],
  },
  {
    featureType: 'administrative',
    elementType: 'labels.text.stroke',
    stylers: [
      {
        visibility: 'on',
      },
    ],
  },
  {
    featureType: 'landscape',
    elementType: 'all',
    stylers: [
      {
        color: '#f2f2f2',
      },
      {
        visibility: 'on',
      },
    ],
  },
  {
    featureType: 'landscape',
    elementType: 'geometry.fill',
    stylers: [
      {
        visibility: 'on',
      },
      {
        color: '#f2f2f2',
      },
    ],
  },
  {
    featureType: 'poi',
    elementType: 'all',
    stylers: [
      {
        visibility: 'on',
      },
    ],
  },
  {
    featureType: 'poi',
    elementType: 'geometry.fill',
    stylers: [
      {
        visibility: 'simplified',
      },
    ],
  },
  {
    featureType: 'poi',
    elementType: 'labels.text.fill',
    stylers: [
      {
        visibility: 'on',
      },
      {
        color: '#767676',
      },
    ],
  },
  {
    featureType: 'poi',
    elementType: 'labels.icon',
    stylers: [
      {
        color: '#887667',
      },
    ],
  },
  {
    featureType: 'road',
    elementType: 'all',
    stylers: [
      {
        saturation: '-100',
      },
      {
        lightness: 45,
      },
      {
        visibility: 'on',
      },
    ],
  },
  {
    featureType: 'road',
    elementType: 'geometry.fill',
    stylers: [
      {
        color: '#eeeeee',
      },
    ],
  },
  {
    featureType: 'road',
    elementType: 'labels.text.fill',
    stylers: [
      {
        color: '#7b7b7b',
      },
    ],
  },
  {
    featureType: 'road',
    elementType: 'labels.text.stroke',
    stylers: [
      {
        color: '#ffffff',
      },
    ],
  },
  {
    featureType: 'road.highway',
    elementType: 'all',
    stylers: [
      {
        visibility: 'simplified',
      },
    ],
  },
  {
    featureType: 'road.arterial',
    elementType: 'labels.icon',
    stylers: [
      {
        visibility: 'off',
      },
    ],
  },
  {
    featureType: 'transit',
    elementType: 'all',
    stylers: [
      {
        visibility: 'off',
      },
    ],
  },
  {
    featureType: 'transit',
    elementType: 'labels.icon',
    stylers: [
      {
        visibility: 'on',
      },
    ],
  },
  {
    featureType: 'transit.station.airport',
    elementType: 'labels.icon',
    stylers: [
      {
        visibility: 'on',
      },
      {
        color: '#43382f',
      },
    ],
  },
  {
    featureType: 'water',
    elementType: 'all',
    stylers: [
      {
        color: '#46bcec',
      },
      {
        visibility: 'on',
      },
    ],
  },
  {
    featureType: 'water',
    elementType: 'geometry.fill',
    stylers: [
      {
        color: '#bed1d6',
      },
    ],
  },
  {
    featureType: 'water',
    elementType: 'labels.text.fill',
    stylers: [
      {
        color: '#070707',
      },
    ],
  },
  {
    featureType: 'water',
    elementType: 'labels.text.stroke',
    stylers: [
      {
        color: '#ffffff',
      },
    ],
  },
]

interface ILocationSection {
  locaition?: {
    address?: string | null
    latitude?: string | null
    longitude?: string | null
  }
  nearbyPlaces?:
    | {
        title?: string | null
        distance?: string | null
        time?: string | null
        icon?: ('train' | 'subway' | 'airport') | null
        id?: string | null
      }[]
    | null
}

type StyledMapProps = {
  /** Defaults to Sofia */
  center?: { lat: number; lng: number }
  /** Defaults to 12 */
  zoom?: number
}

const LocationSection = (props: ILocationSection) => {
  const mapRef = useRef<HTMLDivElement>(null)

  const center = {
    lat: Number(props.locaition?.latitude),
    lng: Number(props.locaition?.longitude),
  }
  const zoom = 12

  const iconMapper = {
    train: <TrainIcon styleClass="size-[20px]" />,
    subway: <SubwayIcon styleClass="size-[20px]" />,
    airport: <AirportIcon styleClass="size-[20px]" />,
  }
  //TODO add map
  const nearbyList = props.nearbyPlaces?.map((place, index) => {
    return (
      <li key={`l-np-${index}`} className="flex gap-[16px]">
        {place?.icon && (
          <div className="bg-[#F7BCAC] flex items-center justify-center px-[4px] rounded-[8px] w-[32px] h-[32px]">
            {iconMapper[place.icon]}
          </div>
        )}

        <div className="flex flex-col gap-[4px]">
          <p className="font-calibre-regular text-[18px] leading-[100%]">{place?.title}</p>
          <div className="flex gap-[8px] items-center">
            <p className="font-calibre-regular text-[16px] leading-[100%]">{place?.distance}</p>
            <div className="size-[4px] bg-[#BEC4BF] rounded-full"> </div>
            <p className="font-calibre-regular text-[16px] leading-[100%]">{place?.time}</p>
          </div>
        </div>
      </li>
    )
  })

  useEffect(() => {
    // Skip on server render
    if (!window || !mapRef.current) return

    const callbackName = '__initGoogleMap__'

    // If the script is already there, init immediately
    if ((window as any).google?.maps) {
      init()
      return
    }

    // Otherwise add script tag once
    if (!(window as any)[callbackName]) {
      ;(window as any)[callbackName] = init

      const script = document.createElement('script')
      script.src = `https://maps.googleapis.com/maps/api/js?key=${
        process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY ?? ''
      }&loading=async&callback=${callbackName}`
      script.async = true
      script.defer = true
      document.head.appendChild(script)
    }

    function init() {
      /* global google */
      const map = new google.maps.Map(mapRef.current as HTMLDivElement, {
        center,
        zoom,
        styles: customMapStyle, // 👈 inline style
        disableDefaultUI: true,
        gestureHandling: 'greedy',
      })

      new google.maps.Marker({
        position: center,
        map,
        icon: {
          url: '/Map_Pin.svg',
          scaledSize: new google.maps.Size(48, 48),
          anchor: new google.maps.Point(24, 48),
        },
        title: 'Our location',
      })
    }
  }, [center, zoom])

  return (
    <section
      data-anchor="location"
      data-label="Location"
      className="anchor_section scroll-mt-[95px] relative rounded-[8px] bg-transparent p-[15px] xl:p-[24px] text-white flex flex-col gap-[24px]"
    >
      {/* bg image */}
      <GenericImage
        src="/images/navi-green-bg.png"
        alt="background"
        fill
        wrapperClassName="absolute inset-0 object-cover rounded-[8px]"
        imageClassName="w-full h-full object-cover object-top rounded-[8px]"
        sizes="(max-width: 768px) 100vw"
      />
      <div className="absolute top-[24px] right-[24px]">
        <PinWhite />
      </div>
      <hgroup className="relative flex flex-col gap-[27px]">
        <h2 className=" font-canela-medium text-[24px] leading-[29px] xl:text-[30px] xl:leading-[42px]">
          Location
        </h2>

        {props.locaition?.address && (
          <p className="font-calibre-regular text-[18px] leading-[27px]">
            {props.locaition.address}
          </p>
        )}
      </hgroup>
      {/* map */}
      <div
        ref={mapRef}
        className="relative w-full h-[415px] xl:h-[432px] bg-cyan-100 rounded-[8px] overflow-hidden"
      ></div>
      {/* nearby */}
      <ul className="relative grid grid-cols-1 xl:grid-cols-3 gap-[16px] xl:gap-[24px]">
        {nearbyList}
      </ul>
    </section>
  )
}

export default LocationSection
