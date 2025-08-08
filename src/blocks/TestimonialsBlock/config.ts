import type { Block } from 'payload'

export const TestimonialsBlock: Block = {
  slug: 'testimonials-blog',
  interfaceName: 'TestimonialsBlock',
  fields: [
    {
      name: 'haveVideoSpinner',
      label: 'Have Video Spinner',
      type: 'checkbox',
      defaultValue: false,
    },
  ],
  labels: {
    plural: 'Testimonials',
    singular: 'Testimonial',
  },
}
