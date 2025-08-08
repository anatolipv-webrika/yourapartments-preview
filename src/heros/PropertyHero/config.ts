import type { Field } from 'payload'

import {
  FixedToolbarFeature,
  HeadingFeature,
  InlineToolbarFeature,
  lexicalEditor,
} from '@payloadcms/richtext-lexical'

export const propertyHero: Field = {
  name: 'propertyHero',
  type: 'group',
  fields: [
    {
      name: 'heading',
      type: 'richText',
      editor: lexicalEditor({
        features: ({ rootFeatures }) => {
          return [
            ...rootFeatures,
            HeadingFeature({ enabledHeadingSizes: ['h1', 'h2', 'h3', 'h4', 'h5', 'h6'] }),
            FixedToolbarFeature(),
            InlineToolbarFeature(),
          ]
        },
      }),
      label: 'Title',
    },
    {
      name: 'propertyAddress',
      type: 'text',
      label: 'Property Address',
    },
    {
      name: 'media',
      type: 'upload',
      relationTo: 'media',
      required: true,
    },
    {
      name: 'mediaArray',
      type: 'array',
      label: 'Media Items',
      minRows: 0,
      maxRows: 20,
      fields: [
        {
          name: 'file',
          type: 'upload',
          label: 'Image or Video',
          relationTo: 'media',
          required: true,
        } as Field,
      ],
    },
  ],
  label: false,
}
