'use client'

import React, { use, useEffect, useRef, useState } from 'react'
import { GenericImage } from '../Generic'
import { useAppDispatch } from '@/hooks/redux-hooks'
import { setHeroAppearAnimationDone } from '@/store/features/root'

const HeroStartAnimation = () => {
  const dispatch = useAppDispatch()
  const [animationStage, setAnimationStage] = useState(0)
  const ref_animation_stage = useRef(animationStage)

  const timeOut1 = useRef<NodeJS.Timeout | null>(null)
  const timeOut2 = useRef<NodeJS.Timeout | null>(null)
  const timeOut3 = useRef<NodeJS.Timeout | null>(null)
  const timeOut4 = useRef<NodeJS.Timeout | null>(null)

  useEffect(() => {
    ref_animation_stage.current = animationStage
    if (ref_animation_stage.current === 0) {
      timeOut1.current = setTimeout(() => {
        ref_animation_stage.current = 1
        setAnimationStage(1)
      }, 100)
    }
    if (ref_animation_stage.current === 1) {
      timeOut2.current = setTimeout(() => {
        ref_animation_stage.current = 2
        setAnimationStage(2)
      }, 700)
    }

    if (ref_animation_stage.current === 2) {
      timeOut3.current = setTimeout(() => {
        ref_animation_stage.current = 3
        setAnimationStage(3)
      }, 1000)
    }

    if (ref_animation_stage.current === 3) {
      timeOut4.current = setTimeout(() => {
        ref_animation_stage.current = 4
        setAnimationStage(4)

        dispatch(setHeroAppearAnimationDone(false))
        const target = document.querySelector('.OUR_LOCATION_BUTTON_REF') as HTMLButtonElement

        if (target) {
          target.click()
        }
      }, 1000)
    }

    return () => {
      if (timeOut1.current) clearTimeout(timeOut1.current)
      if (timeOut2.current) clearTimeout(timeOut2.current)
    }
  }, [animationStage])

  return (
    <div
      className={`${animationStage > 3 && 'hidden'} h-screen w-full fixed inset-0 z-[150] flex ${animationStage > 2 && 'opacity-0'} delay-1000 transition-opacity duration-500`}
    >
      <div
        className={`absolute inset-0 z-[24] ${animationStage > 1 && 'translate-x-[100%]'} transition-transform duration-1000 ease-in-out delay-500 bg-white`}
      ></div>
      <div
        className={`absolute inset-0 z-[25] translate-x-[-100%] ${animationStage > 0 && 'hero-slide-animation'} bg-primaryYellow`}
      ></div>
      <div
        className={`absolute inset-0 z-[26] translate-x-[-100%] ${animationStage > 1 && 'hero-second-slide-animation'} bg-primaryOrange`}
      ></div>
      <div className="m-auto flex justify-center items-center">
        <GenericImage
          src="/website-logo.png"
          alt="logo"
          fill
          wrapperClassName="w-[66px] h-[101px] relative mix-blend-difference z-[28]"
          imageClassName="w-full h-full object-contain"
        />
      </div>
    </div>
  )
}

export default HeroStartAnimation
