'use client'

import React from 'react'
import { APIProvider, Map, AdvancedMarker } from '@vis.gl/react-google-maps'

interface MapComponentProps {
  className?: string
  location?: any // You can replace `any` with a better type if your RichText shape is consistent
}

const MapComponent: React.FC<MapComponentProps> = ({ className, location }) => {
  const coordString = location?.root?.children?.[0]?.children?.[0]?.text || ''
  const [latStr, lngStr] = coordString.split(',').map((val: string) => val.trim())

  const lat = parseFloat(latStr)
  const lng = parseFloat(lngStr)

  const hasValidCoords = !isNaN(lat) && !isNaN(lng)

  const center = hasValidCoords ? { lat, lng } : { lat: 0, lng: 0 }

  return (
    <APIProvider apiKey={process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY || ''}>
      <Map
        className={className}
        mapId={process.env.NEXT_PUBLIC_GOOGLE_MAPS_MAP_ID || ''}
        defaultCenter={center}
        defaultZoom={15}
        gestureHandling="greedy"
        disableDefaultUI
      >
        <AdvancedMarker position={center}>
          <img src="./pin.svg" alt="Marker" className="w-8 h-8" />
        </AdvancedMarker>
      </Map>
    </APIProvider>
  )
}

export default MapComponent
