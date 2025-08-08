'use client'
import React from 'react'
import { GenericImage } from '../Generic'
import { Button, buttonVariants } from '../ui/button'
import { useAppSelector } from '@/hooks/redux-hooks'

const BecomeMemberBanner = () => {
  return (
    <div className="h-[344px]  bg-[#000000A8] relative flex flex-col items-center justify-center gap-[16px] p-[32px] rounded-[8px] overflow-hidden text-white">
      <GenericImage
        wrapperClassName="absolute inset-0 z-[-1] object-cover"
        imageClassName="w-full h-full object-cover"
        src="/images/leaf-bg.jpg"
        alt="background"
        fill
      />

      <GenericImage
        src="/gif/crown.gif"
        alt="Crown"
        wrapperClassName="w-[36px] h-[36px] min-h-[36px] md:min-h-[56px]  md:w-[56px] md:h-[56px] relative pointer-events-none select-none"
        imageClassName="w-full h-full object-contain"
        fill
      />

      <h3 className="relative text-center font-canela-medium text-[24px] leading-[36px] tracking-[0px]">
        Become a member of the Your Apartment family!
      </h3>

      <p className="relative text-center font-calibre-regular text-[18px] leading-[27px] ">
        Lorem ipsum dolor sit amet, consectetur adipiscing elit.
      </p>

      <Button
        className={`uppercase !h-[50px] !border-white !text-white py-[13px] ${buttonVariants({ variant: 'outLineWhiteBg', size: 'default' })}`}
      >
        join now
      </Button>
    </div>
  )
}

export default BecomeMemberBanner
