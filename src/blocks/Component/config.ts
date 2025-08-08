import { linkGroup } from '@/fields/linkGroup'
import {
  lexicalEditor,
  HeadingFeature,
  FixedToolbarFeature,
  InlineToolbarFeature,
  UnorderedListFeature,
} from '@payloadcms/richtext-lexical'
import { Block, Field } from 'payload'

export const Component: Block = {
  slug: 'Component',
  interfaceName: 'ComponentBlock',
  labels: {
    singular: 'Component',
    plural: 'Components',
  },
  fields: [
    {
      name: 'type',
      type: 'select',
      defaultValue: 'default',
      options: [
        {
          label: 'Default',
          value: 'default',
        },
        {
          label: 'Card Type 1',
          value: 'cardType1',
        },
        {
          label: 'Card with Gif',
          value: 'cardGif',
        },
        {
          label: 'Card With Modal',
          value: 'cardModal',
        },
        {
          label: 'Slider Card with Social Link',
          value: 'sliderCardSocial',
        },
        {
          label: 'Booking Filter Card',
          value: 'bookingFilterCard',
        },
      ],
      required: true,
      admin: {
        description: 'Please use `Default` or `Booking Filter Card`',
      },
    },
    {
      name: 'parentLocation',
      label: 'Parent Location',
      type: 'relationship',
      relationTo: 'locations',
      admin: {
        condition: (_, { type } = {}) => ['bookingFilterCard'].includes(type),
      },
    },
    {
      name: 'heading',
      type: 'richText',
      label: 'Heading',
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
    },
    {
      name: 'description',
      type: 'richText',
      label: 'description',
      editor: lexicalEditor({
        features: ({ rootFeatures }) => {
          return [
            ...rootFeatures,
            HeadingFeature({ enabledHeadingSizes: ['h1', 'h2', 'h3', 'h4', 'h5', 'h6'] }),
            FixedToolbarFeature(),
            InlineToolbarFeature(),
            UnorderedListFeature(),
          ]
        },
      }),
    },
    linkGroup({
      overrides: {
        maxRows: 2,
      },
    }),
    {
      name: 'media',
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
    {
      name: 'extraText',
      type: 'richText',
      label: 'Extra Text',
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
    },
  ],
}
