import type { Field } from 'payload'

import {
  FixedToolbarFeature,
  HeadingFeature,
  InlineToolbarFeature,
  lexicalEditor,
} from '@payloadcms/richtext-lexical'

import { linkGroup } from '@/fields/linkGroup'

export const hero: Field = {
  name: 'hero',
  type: 'group',
  fields: [
    {
      name: 'type',
      type: 'select',
      defaultValue: 'lowImpact',
      label: 'Type',
      options: [
        {
          label: 'None',
          value: 'none',
        },
        {
          label: 'High Impact',
          value: 'highImpact',
        },
        {
          label: 'Medium Impact',
          value: 'mediumImpact',
        },
        {
          label: 'Low Impact',
          value: 'lowImpact',
        },
        {
          label: 'Hero Slider',
          value: 'heroSlider',
        },
        {
          label: 'Hero Background and Info',
          value: 'heroBackgroundInfo',
        },
        {
          label: 'Hero Slider with Form',
          value: 'heroSliderWithForm',
        },
        {
          label: 'Our Story Hero',
          value: 'ourStoryHero',
        },
        {
          label: 'Auth Hero',
          value: 'authHero',
        },
      ],
      required: true,
    },
    {
      name: 'showLocations',
      type: 'checkbox',
      label: 'Show Locations',
      defaultValue: false,
      admin: {
        condition: (_, { type } = {}) => ['highImpact', 'heroBackgroundInfo'].includes(type),
        description: 'Represent if the hero should show Locations links',
      },
    },
    {
      name: 'locationAddress',
      type: 'text',
      label: 'Location Address',
      admin: {
        condition: (_, { type } = {}) => {
          return ['mediumImpact', 'heroSliderWithForm'].includes(type)
        },
      },
    },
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
      label: false,
    },
    {
      name: 'richText',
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
      label: false,
    },
    linkGroup({
      overrides: {
        maxRows: 10,
        admin: {
          condition: (_, { type } = {}) =>
            ['highImpact', 'heroBackgroundInfo', 'authHero'].includes(type),
        },
      },
    }),
    {
      name: 'media',
      type: 'upload',
      admin: {
        condition: (_, { type } = {}) =>
          ['highImpact', 'mediumImpact', 'heroBackgroundInfo', 'ourStoryHero', 'authHero'].includes(
            type,
          ),
      },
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
      admin: {
        condition: (_, { type } = {}) => ['heroSlider', 'heroSliderWithForm'].includes(type),
      },
    },
    {
      name: 'backgroundOverlay',
      type: 'checkbox',
      label: 'Background Overlay',
      defaultValue: false,
      admin: {
        condition: (_, { type } = {}) =>
          [
            'highImpact',
            'mediumImpact',
            'heroBackgroundInfo',
            'heroSliderWithForm',
            'ourStoryHero',
            'authHero',
          ].includes(type),
      },
    },
    {
      name: 'form',
      type: 'relationship',
      relationTo: 'forms',
      admin: {
        condition: (_, { type } = {}) =>
          ['highImpact', 'heroSliderWithForm', 'authHero'].includes(type),
      },
    },
    {
      name: 'logoMobile',
      type: 'upload',
      label: 'Logo (Mobile only)',
      relationTo: 'media',
      admin: {
        condition: (_, { type } = {}) => ['highImpact', 'heroBackgroundInfo'].includes(type),
      },
    },
    {
      name: 'nightBooked',
      type: 'text',
      label: 'Night Booked',
      admin: {
        condition: (_, { type } = {}) => ['ourStoryHero'].includes(type),
      },
    },
    {
      name: 'happyGuests',
      type: 'text',
      label: 'Happy Guests',
      admin: {
        condition: (_, { type } = {}) => ['ourStoryHero'].includes(type),
      },
    },
  ],
  label: false,
}
