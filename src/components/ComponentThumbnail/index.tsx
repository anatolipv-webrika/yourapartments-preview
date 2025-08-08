'use client'
import React from 'react'

import { useAllFormFields } from '@payloadcms/ui'

/**
 * A mapping from your `type` values to the thumbnail URL.
 * Keys must exactly match the select `value`s.
 */
const previewMap: Record<string, string> = {
  default: '/admin-thumbnails/sections/imageWithText.png',
  image: '/admin-thumbnails/sections/imageWithText.png',
  cardsType1: '/admin-thumbnails/sections/Cards Type 1.png',
  cardsType2: '/admin-thumbnails/sections/Cards Type 2.png',
  imagesWithModals: '/admin-thumbnails/sections/Images With Modals.png',
  imageWithTextSimple: '/admin-thumbnails/sections/Image With Text Simple.png',
  infoAndSlider: '/admin-thumbnails/sections/Info And Slider.png',
  tabs: '/admin-thumbnails/sections/Tabs.png',
  imageWithTextSlider: '/admin-thumbnails/sections/Image With Text Slider.png',
  imageTextIcons: '/admin-thumbnails/sections/Image Text Icons.png',
  sliderType1: '/admin-thumbnails/sections/Slider Type 1.png',
  sliderType2: '/admin-thumbnails/sections/Slider Type 2.png',
  sliderType3: '/admin-thumbnails/sections/Slider Type 3.png',
  sliderType4: '/admin-thumbnails/sections/Slider Type 4.png',
  sliderType5: '/admin-thumbnails/sections/Slide Type 5.png',
  sliderType6: '/admin-thumbnails/sections/Slider Type 6.png',
  bookingFiltersSection: '/admin-thumbnails/sections/bookingFiltersSection.png',
  imageWithTextType5: '/admin-thumbnails/sections/Image With Text Type 5.png',
  locationSlider: '/admin-thumbnails/sections/Location Slider.png',
  imageWithTextType2: '/admin-thumbnails/sections/Image WIth Text Type 2.png',
  imageWithTextType4: '/admin-thumbnails/sections/Image WIth Text Type 4.png',
  faq: '/admin-thumbnails/sections/FAQ.png',
  mapSectionType1: '/admin-thumbnails/sections/Map Section Type 1.png',
  infoAndImage: '/admin-thumbnails/sections/Info and Image Two Columns.png',
  heading: '/admin-thumbnails/sections/Heading.png',
  textSection: '/admin-thumbnails/sections/Text Section.png',
  textSectionType1: '/admin-thumbnails/sections/Text Section Type 1.png',
  imageTextType1: '/admin-thumbnails/sections/Image Text Type 1.png',
}

const SectionTypePreview: React.FC<any> = ({ path }) => {
  const [fields] = useAllFormFields()

  const typePath = path.replace(/\.sectionPreview$/, '.type')

  const typeFieldState = fields[typePath]

  const typeValue = typeof typeFieldState?.value === 'string' ? typeFieldState.value : 'default'

  const src = previewMap[typeValue] || previewMap.default
  return (
    <div style={{ margin: '1rem 0', position: 'relative' }}>
      <div
        style={{
          width: '100%',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
        }}
      >
        <strong>Desktop Presentation</strong>
        <strong>Mobile Presentation</strong>
      </div>
      <div
        style={{
          marginTop: '0.5rem',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          gap: '8px',
        }}
      >
        <img
          src={src}
          alt={`Section preview for ${typeValue}`}
          style={{
            maxWidth: '70%',
            aspectRatio: '16/9',
            objectFit: 'contain',
          }}
        />
        <img
          src={`${src?.replace('.png', '-mobile.png')}`}
          alt={`Section preview for ${typeValue}`}
          style={{
            maxWidth: '30%',
            aspectRatio: '3/4',
            objectFit: 'contain',
          }}
        />
      </div>
    </div>
  )
}

export default SectionTypePreview

const test = {
  value: 'cardsType1',
  initialValue: 'default',
  lastRenderedPath: 'layout.1.type',
  valid: true,
  passesCondition: true,
}
