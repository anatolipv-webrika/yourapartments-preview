'use client'

import { useEffect } from 'react'
import { useMap } from '@vis.gl/react-google-maps'

export default function DebugMapStyles() {
  const map = useMap()
  useEffect(() => {
    // Log whatever styles the map actually has
    if (!map) return
    console.log('🗺️ map.get("styles"):', map.get('styles'))
  }, [map])
  return null
}
