'use client'
import { ApartmentListBottomPattern, ApartmentListTopPattern } from '@/icons/iconsGeneral2'
import { Amenity, Media } from '@/payload-types'
import React, { useState } from 'react'
import ApartmentCard from './ApartmentCard'
import { Button, buttonVariants } from '../ui/button'
import { useDispatch } from 'react-redux'
import { setApartments } from '@/store/features/propertyPage'
import { useAppSelector } from '@/hooks/redux-hooks'

interface ApartmentListProps {
  apartments?:
    | {
        title: string
        guests: number
        price: number
        taxIncluded?: ('true' | 'false') | null
        bedrooms?: number | null
        bathrooms?: number | null
        kitchens?: number | null
        apiId?: string | null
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
}

const ApartmentsList = (props: ApartmentListProps) => {
  const [showAll, setShowAll] = useState(false)
  const dispatch = useDispatch()

  const apartments = useAppSelector((state) => state.propertyPage.availableApartments)

  const apartmentListContent = apartments.map((apartment, index) => {
    return <ApartmentCard key={`al-a-${index}`} {...apartment} />
  })

  return (
    <section
      data-anchor="apartments"
      data-label="Select your apartment"
      className="anchor_section scroll-mt-[95px] "
    >
      <div className="bg-[#f6f1ec] relative overflow-hidden rounded-[8px] px-[15px] py-[24px] xl:px-[24px]">
        <ApartmentListTopPattern styleClass="absolute top-0 right-0 opacity-75 z-[1] pointer-events-none" />
        <h2 className="font-baysoir-regular text-[32px] leading-[29px] xl:text-[48px] xl:leading-[62px] tracking-[0px] text-primaryText relative z-[2]">
          Select your apartment
        </h2>

        <ul className="relative z-[2]">
          {showAll ? apartmentListContent : apartmentListContent?.slice(0, 4)}
        </ul>

        {!showAll && apartments.length > 4 && (
          <div className="w-full text-center">
            <Button
              onClick={() => setShowAll(true)}
              className={`relative mt-[40px] ${buttonVariants({ variant: 'outLineWhiteBg', size: 'sm' })}`}
            >
              SHOW {apartments.length - 4} MORE
            </Button>
          </div>
        )}

        <ApartmentListBottomPattern styleClass="absolute bottom-0 left-0 opacity-75 z-[1]" />
      </div>
    </section>
  )
}

export default ApartmentsList
