'use client'

import { useAppDispatch } from '@/hooks/redux-hooks'
import { Media } from '@/payload-types'
import { setLocations } from '@/store/features/bookingBar'
import { setUser } from '@/store/features/root'
import { authClient } from 'lib/auth-client'
import React, { useEffect } from 'react'

const ClientSetter = ({
  locations,
  properties,
}: {
  locations:
    | {
        id: number
        title: string
        BookingMedia?: number | Media | null | undefined
        apiId?: string | null | undefined
      }[]
    | null
  properties: {
    id: number
    parentApiId: string
  }[]
}) => {
  const dispatch = useAppDispatch()

  //TODO set loader for indicating that user status is pending
  const getSession = async () => {
    const session = await authClient.getSession()

    if (!session?.data?.user) return

    const { createdAt, updatedAt, ...user } = session?.data?.user
    dispatch(setUser(user))
  }

  useEffect(() => {
    getSession()
  }, [])

  useEffect(() => {
    if (!locations) return
    const locationsWithLengthOfProperties = locations.map((location) => ({
      ...location,
      propertiesLength: properties.filter((property) => property.parentApiId === location.apiId)
        .length,
    }))
    dispatch(setLocations(locationsWithLengthOfProperties))
  }, [locations])

  return <></>
}

export default ClientSetter
