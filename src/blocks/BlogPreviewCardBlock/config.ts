import type { Block, Field } from 'payload'

export const BlogPreviewCardBlock: Block = {
  slug: 'blog-preview-card',
  interfaceName: 'BlogPreviewCardBlock',
  labels: {
    singular: 'Blog Preview Card',
    plural: 'Blog Preview Cards',
  },
  fields: [
    {
      name: 'blogPreviewCard',
      label: 'Blog Preview Card',
      type: 'relationship',
      relationTo: 'blog-preview-cards',
      hasMany: false,
      required: true,
      admin: {
        allowCreate: true,
        allowEdit: true,
        appearance: 'select',
        placeholder: 'Select or create…',
      },
    } as Field,
  ],
}
