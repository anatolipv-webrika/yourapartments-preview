import React from 'react'

import type { Page } from '@/payload-types'

import { HighImpactHero } from '@/heros/HighImpact'
import { LowImpactHero } from '@/heros/LowImpact'
import { MediumImpactHero } from '@/heros/MediumImpact'
import { HeroSlider } from '@/heros/HeroSlider'
import { BackgroundAndInfoHero } from './BackgroundAndInfo'
import { HeroSliderWithForm } from './HeroSliderWithForm'
import { OurStoryHero } from './OurStoryHero'
import { AuthHero } from './AuthHero'
import BookingBarWrapper from '@/components/Wrappers/BookingBarWrapper'

const heroes = {
  highImpact: HighImpactHero,
  lowImpact: LowImpactHero,
  mediumImpact: MediumImpactHero,
  heroSlider: HeroSlider,
  heroBackgroundInfo: BackgroundAndInfoHero,
  heroSliderWithForm: HeroSliderWithForm,
  ourStoryHero: OurStoryHero,
  authHero: AuthHero,
}

export const RenderHero: React.FC<Page['hero'] & { haveBookingBar?: boolean }> = (props) => {
  const { type } = props || {}

  if (!type || type === 'none') return null

  const HeroToRender = heroes[type]

  if (!HeroToRender) return null

  return (
    <div className="min-h-[100svh] w-full relative">
      <HeroToRender {...props} />
      {!!props?.haveBookingBar && <BookingBarWrapper />}
    </div>
  )
}
