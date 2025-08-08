import React from 'react'

import type { SectionBlock } from '@/payload-types'
import { ImageWithText } from './ImageWithText'
import { Section } from '@/types/Section.type'
import { CardsType1 } from './CardsType1'
import { CardsType2 } from './CardsType2'
import { Tabs } from './Tabs'
import { ImageWithTextSlider } from './ImageWithTextSlider'
import { ImageWithModals } from './ImagesWithModals'
import { ImageTextIcons } from './ImageTextIcons'
import { ImageWithTextSimple } from './ImageWithTextSimple'
import { InfoAndSlider } from './InfoAndSlider'
import { SliderType1 } from './SliderType1'
import { LocationSlider } from './LocationSlider'
import { FAQ } from './FAQ'
import { SliderType2 } from './SliderType2'
import { ImageWithTextType2 } from './ImageWithTextType2'
import { SliderType3 } from './SliderType3'
import { TextSectionType1 } from './TextSectionType1'
import { ImageTextType1 } from './ImageTextType1'
import { SliderType4 } from './SliderType4'
import { SliderType5 } from './SliderType5'
import { ImageWithTextType3 } from './ImageWithTextType3'
import { ImageWithTextType4 } from './ImageWithTextType4'
import { MapSectionType1 } from './MapSectionType1'
import { SliderType6 } from './SliderType6'
import { BookingFiltersSection } from './BookingFiltersSection'
import { ImageWithTextType5 } from './ImageWithTextType5'
import { InfoAndImage } from './InfoAndImage'
import { HeadingSection } from './Heading'
import { TextSection } from './TextSection'

export const RenderSection: React.FC<SectionBlock> = (props) => {
  const { type } = (props as unknown as Section) || {}

  if (!type || type === 'default') return null

  const sections = {
    image: ImageWithText,
    cardsType1: CardsType1,
    cardsType2: CardsType2,
    tabs: Tabs,
    imageWithTextSlider: ImageWithTextSlider,
    imagesWithModals: ImageWithModals,
    imageTextIcons: ImageTextIcons,
    sliderType1: SliderType1,
    imageWithTextSimple: ImageWithTextSimple,
    infoAndSlider: InfoAndSlider,
    locationSlider: LocationSlider,
    faq: FAQ,
    sliderType2: SliderType2,
    imageWithTextType2: ImageWithTextType2,
    sliderType3: SliderType3,
    textSectionType1: TextSectionType1,
    imageTextType1: ImageTextType1,
    sliderType4: SliderType4,
    sliderType5: SliderType5,
    imageWithTextType3: ImageWithTextType3,
    imageWithTextType4: ImageWithTextType4,
    mapSectionType1: MapSectionType1,
    sliderType6: SliderType6,
    bookingFiltersSection: BookingFiltersSection,
    imageWithTextType5: ImageWithTextType5,
    infoAndImage: InfoAndImage,
    heading: HeadingSection,
    textSection: TextSection,
  }

  const SectionToRender = sections[type as keyof typeof sections]

  if (!SectionToRender) return null

  return (
    <>
      <SectionToRender {...props} />
    </>
  )
}
