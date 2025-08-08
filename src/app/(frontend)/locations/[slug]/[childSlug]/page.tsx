import type { Metadata } from 'next'

import { PayloadRedirects } from '@/components/PayloadRedirects'
import configPromise from '@payload-config'
import { getPayload } from 'payload'
import { draftMode } from 'next/headers'
import React, { cache, Suspense } from 'react'

import type { Location } from '@/payload-types'

import { generateMeta } from '@/utilities/generateMeta'
import { LivePreviewListener } from '@/components/LivePreviewListener'

import PropertyHero from '@/heros/PropertyHero'
import PropertyOverviewBanner from '@/components/PropertyOverview'
import DiscountsBanner from '@/components/DiscountsBanner'
import Amenities from '@/components/Amenities'
import LocationSection from '@/components/LocationSection'
import ComponentSliderType4 from '@/components/ComponentSliderType4'
import NeighbourhoodGuideSection from '@/components/NeighbourhoodGuideSection'
import BookingPolicySection from '@/components/BookingPolicySection'
import CancellationBanner from '@/components/CancellationBanner'
import FAQSection from '@/components/FAQSection'
import AnchorMenu from '@/components/AnchorMenu'
import ApartmentsList from '@/components/ApartmentsList'
import BecomeMemberBanner from '@/components/Custom/BecomeMemberBanner'
import ApartmentBookingWidget from '@/components/ApartmentBookingWidget'
import ApartmentBookingWidgetMobile from '@/components/ApartmentBookingWidgetMobile'
import PropertyLoader from '@/components/PropertyLoader'
import MobileReserveModal from '@/components/ApartmentBookingWidgetMobile/MobileReserveModal'

export async function generateStaticParams() {
  const payload = await getPayload({ config: configPromise })
  const properties = await payload.find({
    collection: 'properties',
    draft: false,
    limit: 1000,
    overrideAccess: false,
    pagination: false,
    select: {
      slug: true,
      locationParent: true,
    },
    where: {
      _status: {
        equals: 'published',
      },
    },
  })

  const params = properties.docs.map(({ slug, locationParent }) => {
    return { slug: `${(locationParent as Location)?.slug}`, childSlug: slug }
  })
  return params
}

type Args = {
  params: Promise<{
    slug?: string
    childSlug?: string
  }>
}

export default async function LocationChild({ params: paramsPromise }: Args) {
  const { isEnabled: draft } = await draftMode()
  const { slug = '', childSlug = '' } = await paramsPromise
  const url = '/locations/' + slug + '/' + childSlug

  const property = await queryPropertyBySlug({ slug: childSlug })

  if (!property) return <PayloadRedirects url={url} />

  const { propertyHero, ...sections } = property

  return (
    <article className="w-full flex flex-col gap-[52px] pt-[90px] xl:pt-[142px] bg-primaryWhite">
      {/* lodader */}
      <PropertyLoader />
      {/* Allows redirects for valid pages too */}
      <PayloadRedirects disableNotFound url={url} />

      {draft && <LivePreviewListener />}

      {/* <RenderHero {...hero} /> */}
      {/* <RenderBlocks blocks={layout} /> */}
      <PropertyHero {...propertyHero} />

      {/* anchor menu */}
      <AnchorMenu />

      <div className="content_wrapper flex justify-between">
        {/* sections */}
        <div className="w-full flex flex-col gap-[32px] xl:max-w-[calc(100%-375px-80px)]">
          {/* property overview */}
          <PropertyOverviewBanner {...sections.propertyOverviewBanner} />

          {/* offer banner / red banner */}
          <DiscountsBanner {...sections.offersBanner} />

          {/* apartment list   */}
          <ApartmentsList {...sections.apartments} />

          {/* amenities */}
          <Amenities {...sections.amenities} />

          {/* location section */}
          <LocationSection {...sections.locationSection} />

          {/* neighbourhood guide */}
          <NeighbourhoodGuideSection {...sections.neighborhoodSection} />

          {/* booking policy */}
          <BookingPolicySection {...sections.bookingPolicy} />

          {/* free cancelation banner */}
          <CancellationBanner {...sections.cancellationInformation} />

          {/* faq */}
          <FAQSection {...sections.faqSection} />
        </div>

        {/* aside */}
        <aside className="hidden xl:flex sticky top-[142px]  min-w-[375px] w-[375px] h-[min(calc(100svh-152px),100%)]  flex-col gap-[24px]">
          <Suspense>
            <ApartmentBookingWidget
              apartments={sections.apartments?.apartments || []}
              property={property}
            />
          </Suspense>
          <BecomeMemberBanner />
        </aside>
      </div>
      <ApartmentBookingWidgetMobile
        locationId={(property.locationParent as Location).id}
        configurationId={property.parentApiId}
      />
      {/* Other apartments */}
      <ComponentSliderType4 {...sections.otherApartmentsSection} />

      {/* mobile modal */}
      <MobileReserveModal />
    </article>
  )
}

export async function generateMetadata({ params: paramsPromise }: Args): Promise<Metadata> {
  const { slug = '' } = await paramsPromise
  const property = await queryPropertyBySlug({ slug })

  return generateMeta({ doc: property })
}

const queryPropertyBySlug = cache(async ({ slug }: { slug: string }) => {
  const { isEnabled: draft } = await draftMode()

  const payload = await getPayload({ config: configPromise })

  const result = await payload.find({
    collection: 'properties',
    draft,
    limit: 1,
    overrideAccess: draft,
    pagination: false,
    where: {
      slug: {
        equals: slug,
      },
    },
    depth: 3,
  })

  return result.docs?.[0] || null
})
