import { linkGroup } from '@/fields/linkGroup'
import {
  lexicalEditor,
  HeadingFeature,
  FixedToolbarFeature,
  InlineToolbarFeature,
  UnorderedListFeature,
  OrderedListFeature,
} from '@payloadcms/richtext-lexical'
import { Block, Field } from 'payload'
import { Component } from '../Component/config'

export const Section: Block = {
  slug: 'section',
  interfaceName: 'SectionBlock',
  labels: {
    singular: 'Section',
    plural: 'Sections',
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
          label: 'ImageWithText',
          value: 'image',
        },
        {
          label: 'Cards Type 1',
          value: 'cardsType1',
        },
        {
          label: 'Cards Type 2',
          value: 'cardsType2',
        },
        {
          label: 'Images With Modals',
          value: 'imagesWithModals',
        },
        {
          label: 'Image With Text Simple',
          value: 'imageWithTextSimple',
        },
        {
          label: 'Info And Slider',
          value: 'infoAndSlider',
        },
        {
          label: 'Tabs',
          value: 'tabs',
        },
        {
          label: 'Image With Text Slider',
          value: 'imageWithTextSlider',
        },
        {
          label: 'Image Text Icons',
          value: 'imageTextIcons',
        },
        {
          label: 'Booking Filters Section',
          value: 'bookingFiltersSection',
        },
        {
          label: 'Slider Type 1',
          value: 'sliderType1',
        },
        {
          label: 'Location Slider',
          value: 'locationSlider',
        },
        {
          label: 'Slider Type 2',
          value: 'sliderType2',
        },
        {
          label: 'FAQ',
          value: 'faq',
        },
        {
          label: 'Image With Text Type 2',
          value: 'imageWithTextType2',
        },
        {
          label: 'Slider Type 3',
          value: 'sliderType3',
        },
        {
          label: 'Text Section Type 1',
          value: 'textSectionType1',
        },
        {
          label: 'Image Text Type 1',
          value: 'imageTextType1',
        },
        {
          label: 'Slider Type 4',
          value: 'sliderType4',
        },
        {
          label: 'Slider Type 5',
          value: 'sliderType5',
        },
        {
          label: 'Image With Text Type 3',
          value: 'imageWithTextType3',
        },
        {
          label: 'Image With Text Type 4',
          value: 'imageWithTextType4',
        },
        {
          label: 'Map Section Type 1',
          value: 'mapSectionType1',
        },
        {
          label: 'Slider Type 6',
          value: 'sliderType6',
        },
        {
          label: 'Image With Text Type 5',
          value: 'imageWithTextType5',
        },
        {
          label: 'Info and Image Two Columns',
          value: 'infoAndImage',
        },
        {
          label: 'Heading',
          value: 'heading',
        },
        {
          label: 'Text Section',
          value: 'textSection',
        },
      ],
      required: true,
    },
    {
      name: 'sectionPreview',
      type: 'ui',
      admin: {
        components: {
          Field: '@/components/ComponentThumbnail',
        },
      },
    },
    {
      name: 'parentLocation',
      label: 'Parent Location',
      type: 'relationship',
      relationTo: 'locations',
      admin: {
        condition: (_, { type } = {}) => ['bookingFiltersSection'].includes(type),
      },
    },
    {
      name: 'filterByLocations',
      label: 'Filter By Locations',
      type: 'relationship',
      relationTo: 'locations',
      hasMany: true,
      admin: {
        description: 'Choose one or more locations to filter this section by',
        condition: (_, { type } = {}) => ['bookingFiltersSection'].includes(type),
      },
    },
    {
      name: 'reverseSectionColumns',
      type: 'checkbox',
      label: 'Reverse Section Columns',
      defaultValue: false,
      admin: {
        description: 'Represent the section columns in reverse order',
        condition: (_, { type } = {}) => ['imageTextIcons', 'sliderType1'].includes(type),
      },
    },
    {
      name: 'anchorLinkID',
      type: 'text',
      label: 'Anchor Link ID',
      admin: {
        description:
          'Anchor link ID for this section (needs to be the same with the anchor field in the tabs section',
        condition: (_, { type } = {}) =>
          [
            'cardsType2',
            'imagesWithModals',
            'imageWithTextSlider',
            'imageTextIcons',
            'sliderType1',
            'locationSlider',
            'sliderType2',
            'faq',
            'sliderType3',
            'imageTextType1',
            'sliderType4',
            'sliderType5',
            'imageWithTextType3',
            'imageWithTextType4',
            'mapSectionType1',
            'sliderType6',
            'infoAndImage',
            'textSection',
          ].includes(type),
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
      admin: {
        description: 'Heading of the section',
        condition: (_, { type } = {}) =>
          [
            'heading',
            'image',
            'cardsType2',
            'imagesWithModals',
            'imageWithTextSimple',
            'infoAndSlider',
            'imageWithTextSlider',
            'imageTextIcons',
            'sliderType1',
            'locationSlider',
            'sliderType2',
            'faq',
            'imageWithTextType2',
            'sliderType3',
            'imageTextType1',
            'sliderType4',
            'sliderType5',
            'imageWithTextType3',
            'imageWithTextType4',
            'mapSectionType1',
            'sliderType6',
            'imageWithTextType5',
            'infoAndImage',
            'textSection',
          ].includes(type),
      },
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
      admin: {
        description: 'Description of the section',
        condition: (_, { type } = {}) =>
          [
            'image',
            'imagesWithModals',
            'imageWithTextSlider',
            'imageTextIcons',
            'sliderType1',
            'imageWithTextType2',
            'imageTextType1',
            'sliderType5',
            'imageWithTextType3',
            'imageWithTextType4',
            'mapSectionType1',
            'imageWithTextType5',
            'infoAndImage',
            'textSection',
          ].includes(type),
      },
    },
    linkGroup({
      overrides: {
        admin: {
          description: 'Links for the section',
          condition: (_, { type } = {}) =>
            [
              'imageWithTextSimple',
              'infoAndSlider',
              'tabs',
              'imageTextIcons',
              'sliderType1',
              'imageWithTextType2',
              'imageTextType1',
              'imageWithTextType4',
            ].includes(type),
        },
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
      admin: {
        description: 'Media, please use images consistent with the section layout',
        condition: (_, { type } = {}) =>
          [
            'image',
            'imagesWithModals',
            'imageTextIcons',
            'sliderType1',
            'sliderType2',
            'faq',
            'imageWithTextType2',
            'imageTextType1',
            'imageWithTextType3',
            'imageWithTextType4',
            'imageWithTextType5',
            'infoAndImage',
          ].includes(type),
      },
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
      admin: {
        description: 'extra text (italic)',
        condition: (_, { type } = {}) =>
          [
            'cardsType1',
            'imageWithTextSimple',
            'textSectionType1',
            'mapSectionType1',
            'infoAndImage',
          ].includes(type),
      },
    },
    {
      name: 'components',
      label: 'Components',
      type: 'blocks',
      blocks: [Component],
      minRows: 0,
      maxRows: 100,
      admin: {
        description: 'Array of components',
        condition: (_, { type } = {}) =>
          [
            'cardsType1',
            'cardsType2',
            'imagesWithModals',
            'imageWithTextSimple',
            'infoAndSlider',
            'imageWithTextSlider',
            'imageTextIcons',
            'bookingFiltersSection',
            'sliderType1',
            'locationSlider',
            'faq',
            'sliderType3',
            'textSectionType1',
            'sliderType4',
            'sliderType5',
            'sliderType6',
          ].includes(type),
      },
    },
    {
      name: 'backgroundColorHex',
      type: 'select',
      label: 'Background Color',
      options: [
        {
          label: 'Transparent',
          value: 'transparent',
        },
        {
          label: 'Peach',
          value: '#f2a594',
        },
      ],
      admin: {
        condition: (_, { type } = {}) => {
          return ['cardsType2'].includes(type)
        },
      },
    },
  ],
}
