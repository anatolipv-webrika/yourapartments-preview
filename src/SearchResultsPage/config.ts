import type { GlobalConfig } from 'payload'
import { revalidateSearchResultsPage } from './hooks/index'
import {
  lexicalEditor,
  HeadingFeature,
  FixedToolbarFeature,
  InlineToolbarFeature,
  BoldFeature,
} from '@payloadcms/richtext-lexical'
import { Section } from '@/blocks/Section/config'
export const SearchResultsPage: GlobalConfig = {
  slug: 'search-results-page',
  access: {
    read: () => true,
  },
  fields: [
    {
      name: 'membershipBanner',
      type: 'group',
      fields: [
        {
          name: 'heading',
          type: 'richText',
          editor: lexicalEditor({
            features: ({ rootFeatures }) => {
              return [
                ...rootFeatures,
                HeadingFeature({ enabledHeadingSizes: ['h2', 'h3', 'h4', 'h5', 'h6'] }),
                BoldFeature(),
                FixedToolbarFeature(),
                InlineToolbarFeature(),
              ]
            },
          }),
        },
        {
          name: 'description',
          type: 'richText',
          editor: lexicalEditor({
            features: ({ rootFeatures }) => {
              return [...rootFeatures, BoldFeature(), FixedToolbarFeature(), InlineToolbarFeature()]
            },
          }),
        },
      ],
    },
    {
      name: 'offers',
      type: 'group',
      fields: [
        {
          name: 'heading',
          type: 'richText',
          editor: lexicalEditor({
            features: ({ rootFeatures }) => {
              return [
                ...rootFeatures,
                HeadingFeature({ enabledHeadingSizes: ['h2', 'h3', 'h4', 'h5', 'h6'] }),
                BoldFeature(),
                FixedToolbarFeature(),
                InlineToolbarFeature(),
              ]
            },
          }),
        },
        {
          name: 'discountOffers',
          type: 'array',
          fields: [
            {
              name: 'discount',
              type: 'text',
              label: 'Discount',
            },
            {
              name: 'condition',
              type: 'text',
              label: 'Condition',
            },
          ],
        },
      ],
    },
    {
      name: 'cancellationBanner',
      type: 'group',
      fields: [
        {
          name: 'heading',
          type: 'richText',
          editor: lexicalEditor({
            features: ({ rootFeatures }) => {
              return [
                ...rootFeatures,
                HeadingFeature({ enabledHeadingSizes: ['h2', 'h3', 'h4', 'h5', 'h6'] }),
                BoldFeature(),
                FixedToolbarFeature(),
                InlineToolbarFeature(),
              ]
            },
          }),
        },
        {
          name: 'description',
          type: 'richText',
          editor: lexicalEditor({
            features: ({ rootFeatures }) => {
              return [...rootFeatures, BoldFeature(), FixedToolbarFeature(), InlineToolbarFeature()]
            },
          }),
        },
      ],
    },
    {
      name: 'neighborhoodSection',
      type: 'blocks',
      blocks: [Section],
      label: 'Neighborhood (Select Slider Type 4 for section type!)',
      labels: {
        singular: 'Neighborhood Section',
        plural: 'Neighborhood Sections',
      },
      maxRows: 1,
      admin: {
        initCollapsed: true,
      },
    },
  ],
  hooks: {
    afterChange: [revalidateSearchResultsPage],
  },
}
