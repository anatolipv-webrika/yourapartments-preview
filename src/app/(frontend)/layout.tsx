import type { Metadata } from 'next'

import { cn } from '@/utilities/ui'
import { GeistMono } from 'geist/font/mono'
import { GeistSans } from 'geist/font/sans'
import React from 'react'

import { AdminBar } from '@/components/AdminBar'
import { Footer } from '@/Footer/Component'
import { Header } from '@/Header/Component'
import { Menu } from '@/Menu/Component'
import { mergeOpenGraph } from '@/utilities/mergeOpenGraph'
import { draftMode } from 'next/headers'

import './globals.css'
import { getServerSideURL } from '@/utilities/getURL'
import { StoreProvider } from '@/store/StoreProvider'
import { HeroStartAnimation, MenuChanger } from '@/components/Custom'
import ObserverWrapper from '@/components/Wrappers/ObserverWrapper'
import ClientSetter from '@/components/Custom/ClientSetter'
import { Media } from '@/payload-types'
import { getPayload } from 'payload'
import configPromise from '@payload-config'
import MobileBookingBarWrapper from '@/components/Wrappers/MobileBookingBarWrapper'

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const { isEnabled } = await draftMode()

  let locations:
    | {
        id: number
        title: string
        BookingMedia?: number | Media | null | undefined
        apiId?: string | null | undefined
      }[]
    | null = null

  const payload = await getPayload({ config: configPromise })
  const locationsResponse = await payload.find({
    collection: 'locations',
    depth: 1,
    limit: 100,
    overrideAccess: false,
    select: {
      title: true,
      apiId: true,
      BookingMedia: true,
    },
    where: {
      and: [
        { _status: { equals: 'published' } },
        { apiId: { not_equals: null } },
        { apiId: { not_equals: '' } },
        { apiId: { not_equals: '4551723d-633a-4855-81c9-b2de00d1fc8a' } },
      ],
    },
  })

  const propertiesResponse = await payload.find({
    collection: 'properties',
    depth: 1,
    limit: 100,
    overrideAccess: false,
    select: {
      parentApiId: true,
    },
    where: {
      and: [{ _status: { equals: 'published' } }],
    },
  })

  locations = locationsResponse?.docs && locationsResponse.docs

  return (
    <StoreProvider>
      <html
        className={cn(GeistSans.variable, GeistMono.variable)}
        lang="en"
        suppressHydrationWarning
      >
        <head>
          <link href="/favicon.ico" rel="icon" sizes="32x32" />
          <link href="/favicon.svg" rel="icon" type="image/svg+xml" />
        </head>
        <body>
          <main className="min-h-screen overflow-x-clip w-full">
            <AdminBar
              adminBarProps={{
                preview: isEnabled,
              }}
            />

            <Header />
            <ObserverWrapper>{children}</ObserverWrapper>
            <Footer />
            <Menu />
            <MenuChanger />
            <HeroStartAnimation />
            <ClientSetter locations={locations} properties={propertiesResponse.docs} />
            <MobileBookingBarWrapper />
          </main>
        </body>
      </html>
    </StoreProvider>
  )
}

export const metadata: Metadata = {
  metadataBase: new URL(getServerSideURL()),
  openGraph: mergeOpenGraph(),
  twitter: {
    card: 'summary_large_image',
    creator: '@payloadcms',
  },
}
