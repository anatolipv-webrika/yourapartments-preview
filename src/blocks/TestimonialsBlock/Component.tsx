import { Testimonial } from '@/payload-types'
import { getCachedGlobal } from '@/utilities/getGlobals'
import React from 'react'
import TestimonialsSection from './Component.client'

export async function TestimonialsBlockRender() {
  const testimonialsData: Testimonial = await getCachedGlobal('testimonials', 1)()

  return <TestimonialsSection {...testimonialsData} />
}
