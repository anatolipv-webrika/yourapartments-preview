import React from 'react'

import type { Page } from '@/payload-types'

import { Media } from '@/components/Media'
import RichText from '@/components/RichText'
import { PinWhite } from '@/icons/iconsGeneral'

export const MediumImpactHero: React.FC<Page['hero']> = ({
  heading,
  media,
  richText,
  locationAddress,
  backgroundOverlay,
}) => {
  return (
    <section className="h-[100dvh] w-full flex items-center justify-start relative">
      <header className="content_wrapper relative z-[3] ">
        {heading && (
          <RichText
            className="font-canela-regular font-[500] mx-auto lg:mx-[unset] text-center lg:text-left leading-[125%] text-[32px] lg:text-[72px] text-white max-w-[50%]"
            data={heading}
          />
        )}
        {richText && (
          <RichText
            className="font-calibre-regular mx-auto lg:mx-[unset] text-[20px] text-center lg:text-left text-[#b6b7b7] mt-[32px] max-w-[450px]"
            data={richText}
          />
        )}
        {!!locationAddress && (
          <p className="flex gap-[20px] justify-center lg:justify-start items-center text-balance lg:items-end font-calibre-semibold text-[18px] mt-[32px] text-white ">
            <PinWhite />
            {locationAddress}
          </p>
        )}
      </header>
      {media && typeof media === 'object' && (
        <div>
          <Media
            className="z-[1]"
            imgClassName=""
            priority
            resource={media}
            backgroundOverlay={backgroundOverlay ?? false}
          />
          {media?.caption && (
            <div className="mt-3">
              <RichText data={media.caption} />
            </div>
          )}
        </div>
      )}
    </section>
  )
}
