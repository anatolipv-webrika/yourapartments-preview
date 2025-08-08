import React from 'react'
import { SliderType1 } from '../Section/SliderType1'
import { SectionBlock } from '@/payload-types'

type Props = SectionBlock

export const BlogPreviewCardComponent: React.FC<Props> = (props) => {
  return <SliderType1 {...props} />
}
