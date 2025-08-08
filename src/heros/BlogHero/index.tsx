import React from 'react'

import type { Page } from '@/payload-types'
import { Media } from '@/components/Media'

export const BlogHero: React.FC<{
  media: Page['hero']['media']
}> = ({ media }) => {
  return (
    <div className={`relative flex flex-col items-center justify-center w-full min-h-[100svh]`}>
      <div className={`w-full content_wrapper z-10 flex flex-col`}>
        <div className={`'w-full'`}>
          <div className={`w-full md:w-fit mr-auto`}>
            <h1
              className="mb-6 font-canela-regular text-[32px] leading-[40px] 
                    sm:text-[48px] sm:leading-[56px] md:text-[60px] md:leading-[72px] 
                    lg:text-[72px] lg:leading-[90px] 2xl:text-[72px] 2xl:leading-[90px] w-full text-center md:text-left text-white"
            >
              Blog
            </h1>
          </div>
        </div>
      </div>
      <div className="select-none">
        <Media
          fill
          imgClassName="z-[0] object-cover absolute inset-0"
          priority
          resource={media}
          backgroundOverlay={true}
        />
      </div>
    </div>
  )
}
