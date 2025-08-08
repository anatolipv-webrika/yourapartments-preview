import type { CollectionConfig, Field } from 'payload'

import { authenticated } from '@/access/authenticated'
import { authenticatedOrPublished } from '@/access/authenticatedOrPublished'
import {
  lexicalEditor,
  HeadingFeature,
  FixedToolbarFeature,
  InlineToolbarFeature,
  OrderedListFeature,
  UnorderedListFeature,
} from '@payloadcms/richtext-lexical'
import { linkGroup } from '@/fields/linkGroup'

export const BlogPreviewCard: CollectionConfig = {
  slug: 'blog-preview-cards',
  versions: false,
  access: {
    create: authenticated,
    delete: authenticated,
    read: authenticatedOrPublished,
    update: authenticated,
  },
  admin: {
    useAsTitle: 'title',
  },
  fields: [
    {
      name: 'title',
      type: 'text',
      required: true,
    },
    {
      name: 'parentLocation',
      label: 'Parent Location',
      type: 'relationship',
      relationTo: 'locations',
    },
    { name: '_status', type: 'text', hidden: true } as Field,
    {
      name: '_statusLog',
      type: 'array',
      hidden: true,
      fields: [
        { name: 'status', type: 'text' },
        { name: 'user', type: 'relationship', relationTo: 'users' },
        { name: 'date', type: 'date' },
      ],
    } as Field,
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
            OrderedListFeature(),
          ]
        },
      }),
    },
    linkGroup({
      overrides: {
        maxRows: 1,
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
    {
      name: 'publishedAt',
      type: 'date',
      admin: {
        position: 'sidebar',
      },
    },
  ],
}
