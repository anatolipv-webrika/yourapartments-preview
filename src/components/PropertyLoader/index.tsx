'use client'
import { useAppSelector } from '@/hooks/redux-hooks'
import React from 'react'
import GlobalLoader from '../Custom/GlobalLoader'

const PropertyLoader = () => {
  const isLoading = useAppSelector((state) => state.root.isLoading)

  return isLoading ? (
    <div className="fixed inset-0 bg-primaryText/50 z-[150]">
      <GlobalLoader color="#FFF" />
    </div>
  ) : null
}

export default PropertyLoader
