import type { GlobalConfig } from 'payload'

import { revalidateTestimonials } from './hooks/revalidateTestimonials'

export const Testimonials: GlobalConfig = {
  slug: 'testimonials',
  access: {
    read: () => true,
  },
  fields: [
    {
      name: 'testimonials',
      type: 'array',
      fields: [
        {
          name: 'name',
          type: 'text',
        },
      ],
      admin: {
        initCollapsed: true,
      },
    },
  ],
  hooks: {
    afterChange: [revalidateTestimonials],
  },
}
