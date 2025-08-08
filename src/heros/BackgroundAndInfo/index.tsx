'use client'

import React from 'react'

import type { Media as MediaType, Page } from '@/payload-types'

import { Media } from '@/components/Media'
import RichText from '@/components/RichText'
import Link from 'next/link'
import AnimatedNavigation from '@/components/Custom/AnimatedNavigation'
import { GenericImage } from '@/components/Generic'
import { generateHref, LinkObject } from '@/utilities/generateHref'

export const BackgroundAndInfoHero: React.FC<Page['hero']> = (props) => {
  const { links, media, richText, backgroundOverlay, heading, showLocations } = props

  const logoMedia = props?.logoMobile as MediaType

  return (
    <div
      className="relative flex flex-col items-center justify-center text-black w-full min-h-[100svh]"
      // data-theme="dark"
    >
      <div
        className={`w-full content_wrapper z-10 flex ${props?.form ? 'flex-col xl:flex-row xl:justify-between xl:items-center' : 'flex-col'}`}
      >
        <div className={`${props?.form ? 'w-1/2' : 'w-full'} portrait:glass py-4`}>
          <div className="portrait:w-full landscape:w-fit mx-auto md:mx-[unset]">
            {props?.logoMobile && (
              <div className="md:hidden">
                <GenericImage
                  src={logoMedia.url || ''}
                  alt="logo"
                  wrapperClassName="w-[255px] h-[22px] relative mb-8"
                  fill={true}
                  imageClassName="object-contain w-full h-full"
                />
              </div>
            )}
            {heading && (
              <RichText
                className="mb-6 font-canela-regular text-[32px] leading-[40px] sm:text-[48px] sm:leading-[56px] md:text-[60px] md:leading-[72px] lg:text-[72px] lg:leading-[90px] 2xl:text-[72px] 2xl:leading-[90px] portrait:text-center landscape:text-left text-white"
                data={heading}
                enableGutter={false}
              />
            )}
          </div>

          <div className="max-w-[90%] portrait:mx-auto landscape:mx-[unset]">
            {richText && (
              <RichText
                className="font-calibre-regular text-[20px]
                  portrait:text-center landscape:text-left text-pretty text-white"
                data={richText}
                enableGutter={false}
              />
            )}
          </div>
        </div>
      </div>
      <div className="select-none">
        {media && typeof media === 'object' && (
          <Media
            fill
            imgClassName="z-[0] object-cover absolute inset-0"
            priority
            resource={media}
            backgroundOverlay={backgroundOverlay ?? false}
          />
        )}
      </div>

      {!!links?.length && !!showLocations && <AnimatedNavigation links={links} />}
      {!!links?.length && !showLocations && (
        <Link
          className="mt-auto absolute z-[3] bottom-0 left-0 right-0 pb-[60px] max-w-[1920px] 
        mx-auto pl-[40px] pr-4 text-white underline font-calibre-semibold text-[20px]"
          href={generateHref(links?.[0] as LinkObject)}
        >
          {links?.[0]?.link?.label ?? ''}
        </Link>
      )}
    </div>
  )
}
