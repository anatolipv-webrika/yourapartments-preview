import { SliderArrowLeft } from '@/icons/iconsGeneral2'
import React from 'react'

export function SamplePrevArrow(props: any) {
  const { className, style, onClick, customClasses, color, arrow } = props
  return (
    <div
      className={`
      transition-none
      block
      absolute
      z-[3]
      h-16
      w-16
      leading-0
      text-[0px]
      cursor-pointer
      text-transparent
      p-0
      m-0s
      shadow-none
      outline-none
      bg-transparent
      border-[3px]
      rounded-2xl
      top-1/2
      -translate-y-1/2
      rotate-[-45deg]
      left-[-80px]
      [&_svg]:hover:top-[45%] [&_svg]:hover:left-[45%]
    ${customClasses}`}
      style={{
        borderColor: color ? color : '#febd03',
      }}
      onClick={onClick}
    >
      <SliderArrowLeft
        color={color}
        styleClass="rotate-[45deg] absolute top-1/2 left-1/2 w-[19px] h-[12px]  
        transition-all duration-300 -translate-x-1/2 -translate-y-1/2"
      />
    </div>
  )
}

export function SampleNextArrow(props: any) {
  const { className, style, onClick, customClasses, color, arrow } = props
  return (
    <div
      className={`
      transition-none
      block
      absolute
      z-[3]
      h-16
      w-16
      leading-0
      text-[0px]
      cursor-pointer
      text-transparent
      p-0
      m-0
      shadow-none
      outline-none
      bg-transparent
      border-[3px]
      rounded-2xl
      top-1/2
      -translate-y-1/2
      rotate-[-45deg]
      right-[-80px]
      [&_svg]:hover:top-[55%] [&_svg]:hover:!left-[55%]
    ${customClasses}`}
      style={{
        borderColor: color ? color : '#febd03',
      }}
      onClick={onClick}
    >
      <SliderArrowLeft
        color={color}
        styleClass="rotate-[225deg]  absolute top-1/2 left-1/2 
        w-[19px] h-[12px] transition-all duration-300 -translate-x-1/2 -translate-y-1/2"
      />
    </div>
  )
}
