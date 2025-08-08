import type { Metadata } from 'next/types'

import configPromise from '@payload-config'
import { getPayload } from 'payload'
import React, { Suspense } from 'react'
import { getCachedGlobal } from '@/utilities/getGlobals'
import { SearchResultsPage, SectionBlock } from '@/payload-types'
import LoginBanner from '@/components/Custom/LoginBanner'
import {
  PropertiesListAside,
  SearchResultFilters,
  SearchResultsSection,
} from '@/components/SearchResults'
import NotFound from '../not-found'
import { FreeCancelationBanner } from '@/components/Custom'
import MapSearch from '@/components/Booking/MapSearch'
import BookingContentWrapper from '@/components/Booking/BookingContentWrapper'
import MapMobileButton from '@/components/Booking/MapButton'
import MobileList from '@/components/Booking/MobileList'
import { SliderType4 } from '@/blocks/Section/SliderType4'

export const dynamic = 'force-dynamic'

export default async function Page({
  searchParams,
}: {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>
}) {
  const payload = await getPayload({ config: configPromise })

  const filters = await searchParams

  const pageData: SearchResultsPage = await getCachedGlobal('search-results-page', 1)()

  const loginBannerData = pageData?.membershipBanner

  const locationId = 'location' in filters ? filters['location'] : undefined

  if (!locationId) return <NotFound />

  const equalsArray = locationId === '9' ? [Number(locationId), 19] : [Number(locationId)]

  //I need to find all properties that have parentLocation object and in that object I need to find locationId
  const locationProperties = await payload.find({
    collection: 'properties',
    draft: false,
    limit: 1000,
    overrideAccess: false,
    pagination: false,
    select: {
      locationParent: true,
      id: true,
      title: true,
      slug: true,
      cardData: true,
      apartments: true,
      locationSection: true,
      apiId: true,
      parentApiId: true,
    },
    where: {
      _status: {
        equals: 'published',
      },
      locationParent: {
        in: equalsArray,
      },
    },
  })

  const discountsBannerData = pageData?.offers

  const neigbourhoodSectionData = pageData?.neighborhoodSection?.[0] as SectionBlock

  return (
    <div className="w-full min-h-screen bg-primaryWhite">
      <div className="w-full flex pt-[160px] md:pt-[115px] relative">
        <MapMobileButton />
        <Suspense>
          <SearchResultFilters />
        </Suspense>
        <Suspense>
          <PropertiesListAside />
        </Suspense>
        <BookingContentWrapper>
          <LoginBanner loginBannerData={loginBannerData} />
          <Suspense>
            <SearchResultsSection
              properties={locationProperties.docs || []}
              discountsBannerData={discountsBannerData}
            />
          </Suspense>
          <FreeCancelationBanner cancellationBannerData={pageData?.cancellationBanner} />
        </BookingContentWrapper>

        <MapSearch />
        <MobileList />
      </div>
      <div className="REF_neighborhood">
        <SliderType4 {...neigbourhoodSectionData} />
      </div>
    </div>
  )
}

export function generateMetadata(): Metadata {
  return {
    title: `Search Results | Your Apartment`,
    description: `Your Apartment Search Results`,
  }
}
