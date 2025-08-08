'use client'

import React from 'react'

import type { Page } from '@/payload-types'

import { Media } from '@/components/Media'
import RichText from '@/components/RichText'

export const OurStoryHero: React.FC<Page['hero']> = (props) => {
  const { media, backgroundOverlay, heading } = props

  const haveAtLeastOneAdditionalFields = props?.nightBooked || props?.happyGuests

  return (
    <div className="relative flex flex-col items-center justify-center text-black w-full min-h-[100svh]">
      <div
        className={`w-full content_wrapper z-10 flex ${props?.form ? 'flex-col xl:flex-row xl:justify-between xl:items-center' : 'flex-col'}`}
      >
        <div className={`${props?.form ? 'w-1/2' : 'w-full'}`}>
          <div className="w-fit mx-auto md:mx-[unset]">
            {heading && (
              <RichText
                className="mb-6 font-canela-regular text-[32px] leading-[40px] sm:text-[48px] sm:leading-[56px] md:text-[60px] md:leading-[72px] lg:text-[72px] text-white"
                data={heading}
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

      {haveAtLeastOneAdditionalFields && (
        <div className="absolute xl:left-[5%] bottom-[4%] flex flex-col md:flex-row z-[10] text-white gap-5">
          {props?.nightBooked && (
            <div className="rounded-[88px] bg-primaryOrange h-[50px] text-[25px] font-canela-regular  px-8 text-center">
              <p>{props?.nightBooked}</p>
            </div>
          )}
          {props?.happyGuests && (
            <div className="rounded-[88px] bg-primaryOrange h-[50px] text-[25px] font-canela-regular  px-8 text-center">
              <p>{props?.happyGuests}</p>
            </div>
          )}
        </div>
      )}
    </div>
  )
}
