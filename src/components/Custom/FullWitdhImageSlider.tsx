import React, { useLayoutEffect } from 'react'

import type { Media } from '@/payload-types'
import Slider, { Settings } from 'react-slick'
import 'slick-carousel/slick/slick.css'
import 'slick-carousel/slick/slick-theme.css'
import { SampleNextArrow, SamplePrevArrow } from '@/components/Custom/SliderArrows'
import { GenericImage } from '@/components/Generic'

const FullWitdhImageSlider = ({
  media,
  setIsImagesSliderOpen,
}: {
  media: {
    file: number | Media
    id?: string | null
  }[]
  setIsImagesSliderOpen: React.Dispatch<React.SetStateAction<boolean>>
}) => {
  useLayoutEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setIsImagesSliderOpen(false)
      }
    }
    document.addEventListener('keydown', handleKeyDown)
    return () => {
      document.removeEventListener('keydown', handleKeyDown)
    }
  })

  const settings: Settings = {
    slidesToShow: 1,
    slidesToScroll: 1,
    arrows: true,
    nextArrow: <SampleNextArrow customClasses="!right-[12px]" />,
    prevArrow: <SamplePrevArrow customClasses="!left-[12px]" />,
    responsive: [
      {
        breakpoint: 1024,
        settings: {
          arrows: false,
          slidesToShow: 1,
          slidesToScroll: 1,
          centerMode: true,
          centerPadding: '24px',
        },
      },
    ],
  }

  const slides = media?.map((component, index) => {
    return (
      <GenericImage
        key={index}
        src={
          typeof component?.file === 'object' && 'url' in component.file
            ? component.file.url || '/fallback-image.jpg'
            : '/fallback-image.jpg'
        }
        alt={
          typeof component?.file === 'object' && 'alt' in component.file
            ? component.file.alt || 'Slide Image'
            : 'Slide Image'
        }
        fill
        sizes="(min-width: 1024px) 60vw, 100vw"
        imageClassName="w-full h-full object-cover"
        wrapperClassName="w-full aspect-[4/2.5] relative"
        observe={true}
      />
    )
  })

  return (
    <div
      className="fixed bg-black/80 inset-0 z-[51] flex"
      onClick={() => setIsImagesSliderOpen(false)}
    >
      <div
        className="m-auto w-full md:w-[60%] aspect-[4/2.5] border-[4px] border-white rounded-[8px] overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="w-full h-full relative rounded-[4px] overflow-hidden">
          <Slider {...settings}>{slides}</Slider>
        </div>
      </div>
    </div>
  )
}

export default FullWitdhImageSlider
