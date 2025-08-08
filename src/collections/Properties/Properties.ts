import type { CollectionConfig, Field } from 'payload'

import { anyone } from '../../access/anyone'
import { authenticated } from '../../access/authenticated'
import { slugField } from '@/fields/slug'
import { generatePreviewPath } from '@/utilities/generatePreviewPath'

import {
  OverviewField,
  MetaTitleField,
  MetaImageField,
  MetaDescriptionField,
  PreviewField,
} from '@payloadcms/plugin-seo/fields'
import { propertyHero } from '@/heros/PropertyHero/config'
import {
  BoldFeature,
  FixedToolbarFeature,
  HeadingFeature,
  InlineToolbarFeature,
  lexicalEditor,
  OrderedListFeature,
  UnorderedListFeature,
} from '@payloadcms/richtext-lexical'
import { link } from '@/fields/link'
import { revalidateDeleteProperty, revalidateProperty } from './hooks/revalidateProperty'
// import { revalidateDeleteLocation, revalidateLocation } from './hooks/revalidateLocation'

export const Properties: CollectionConfig = {
  slug: 'properties',
  labels: {
    singular: 'Property',
    plural: 'Properties',
  },
  access: {
    create: authenticated,
    delete: authenticated,
    read: anyone,
    update: authenticated,
  },
  defaultPopulate: {
    title: true,
    slug: true,
    cardData: {
      description: true,
    },
    propertyHero: {
      mediaArray: true,
    },
    locationParent: true,
    id: true,
  },
  admin: {
    defaultColumns: ['title', 'slug', 'updatedAt', 'parent'],
    livePreview: {
      url: ({ data, req }) => {
        const path = generatePreviewPath({
          slug: typeof data?.slug === 'string' ? data.slug : '',
          collection: 'properties',
          req,
        })

        return path
      },
    },
    preview: (data, { req }) =>
      generatePreviewPath({
        slug: typeof data?.slug === 'string' ? data.slug : '',
        collection: 'properties',
        req,
      }),
    useAsTitle: 'title',
  },
  fields: [
    {
      name: 'title',
      type: 'text',
      required: true,
    },
    {
      type: 'tabs',
      tabs: [
        {
          fields: [propertyHero],
          label: 'Hero',
        },
        {
          fields: [
            // green banner
            {
              name: 'propertyOverviewBanner',
              type: 'group',
              fields: [
                {
                  name: 'title',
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
                  name: 'content',
                  type: 'richText',
                  editor: lexicalEditor({
                    features: ({ rootFeatures }) => {
                      return [
                        ...rootFeatures,
                        BoldFeature(),
                        FixedToolbarFeature(),
                        InlineToolbarFeature(),
                      ]
                    },
                  }),
                },
              ],
            },

            // red banner
            {
              name: 'offersBanner',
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
            // Amenities section
            {
              name: 'amenities',
              type: 'group',
              fields: [
                {
                  name: 'standardAmenities',
                  type: 'relationship',
                  relationTo: 'amenities',
                  hasMany: true,
                  required: false,
                  admin: {
                    allowCreate: true,
                    appearance: 'select',
                  },
                  filterOptions: ({ data, siblingData, user }) => {
                    return {
                      type: { equals: 'standardAmenities' },
                    }
                  },
                },
                {
                  name: 'otherAmenities',
                  type: 'relationship',
                  relationTo: 'amenities',
                  hasMany: true,
                  required: false,
                  admin: {
                    allowCreate: true,
                    appearance: 'select',
                  },
                  filterOptions: ({ data, siblingData, user }) => {
                    return {
                      type: { not_equals: 'standardAmenities' },
                    }
                  },
                },
              ],
            },

            // Location Section
            {
              name: 'locationSection',
              type: 'group',
              fields: [
                {
                  name: 'locaition',
                  type: 'group',

                  fields: [
                    {
                      name: 'address',
                      type: 'text',
                    },
                    {
                      name: 'latitude',
                      type: 'text',
                    },
                    {
                      name: 'longitude',
                      type: 'text',
                    },
                  ],
                },
                {
                  name: 'nearbyPlaces',
                  type: 'array',
                  fields: [
                    {
                      name: 'title',
                      type: 'text',
                    },
                    {
                      name: 'distance',
                      type: 'text',
                    },
                    {
                      name: 'time',
                      type: 'text',
                    },
                    {
                      name: 'icon',
                      type: 'radio',
                      options: [
                        {
                          label: 'Train',
                          value: 'train',
                        },
                        {
                          label: 'Subway',
                          value: 'subway',
                        },
                        {
                          label: 'Airport',
                          value: 'airport',
                        },
                      ],
                    },
                  ],
                },
              ],
            },

            // Neighborhood Section
            {
              name: 'neighborhoodSection',
              type: 'group',
              fields: [
                {
                  name: 'title',
                  type: 'text',
                  defaultValue: 'More to explore, just for you...',
                },
                {
                  name: 'sectionTitle',
                  type: 'richText',
                  editor: lexicalEditor({
                    features: ({ rootFeatures }) => {
                      return [
                        ...rootFeatures,
                        BoldFeature(),
                        FixedToolbarFeature(),
                        InlineToolbarFeature(),
                        HeadingFeature({ enabledHeadingSizes: ['h2', 'h3', 'h4', 'h5', 'h6'] }),
                      ]
                    },
                  }),
                },
                {
                  name: 'content',
                  type: 'richText',
                  editor: lexicalEditor({
                    features: ({ rootFeatures }) => {
                      return [
                        ...rootFeatures,
                        BoldFeature(),
                        FixedToolbarFeature(),
                        InlineToolbarFeature(),
                        HeadingFeature({ enabledHeadingSizes: ['h3', 'h4', 'h5', 'h6'] }),
                      ]
                    },
                  }),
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
                link({
                  overrides: {
                    label: 'Button',
                  },
                }),
              ],
            },

            // Booking Policy
            {
              name: 'bookingPolicy',
              type: 'group',
              fields: [
                {
                  name: 'title',
                  type: 'text',
                  defaultValue: 'Booking Policy',
                },
                {
                  name: 'highlights',
                  type: 'array',
                  fields: [
                    {
                      name: 'title',
                      type: 'text',
                    },
                    {
                      name: 'icon',
                      type: 'radio',
                      options: [
                        {
                          label: 'Check In/Out',
                          value: 'checkInOut',
                        },
                        {
                          label: 'Guests',
                          value: 'guests',
                        },
                        {
                          label: 'No Smoking',
                          value: 'noSmoking',
                        },
                        {
                          label: 'Pets',
                          value: 'pets',
                        },
                      ],
                    },
                  ],
                },
                {
                  name: 'content',
                  type: 'richText',
                  editor: lexicalEditor({
                    features: ({ rootFeatures }) => {
                      return [
                        ...rootFeatures,
                        BoldFeature(),
                        HeadingFeature({ enabledHeadingSizes: ['h2', 'h3', 'h4', 'h5', 'h6'] }),
                        UnorderedListFeature(),
                        OrderedListFeature(),
                        FixedToolbarFeature(),
                        InlineToolbarFeature(),
                      ]
                    },
                  }),
                },
              ],
            },

            // Cancellation Information
            {
              name: 'cancellationInformation',
              type: 'group',
              fields: [
                {
                  name: 'leftText',
                  type: 'text',
                  defaultValue: 'Not sure you`ll make it?',
                },
                {
                  name: 'rightText',
                  type: 'text',
                  defaultValue: 'Free cancellation up to 24 hour prior to your arrival...',
                },
              ],
            },

            // FAQ
            {
              name: 'faqSection',
              type: 'group',
              fields: [
                {
                  name: 'title',
                  type: 'text',
                  defaultValue: 'FAQ',
                },
                {
                  name: 'questions',
                  type: 'array',
                  fields: [
                    {
                      name: 'question',
                      type: 'text',
                    },
                    {
                      name: 'answer',
                      type: 'richText',
                      editor: lexicalEditor({
                        features: ({ rootFeatures }) => {
                          return [
                            ...rootFeatures,
                            BoldFeature(),
                            FixedToolbarFeature(),
                            InlineToolbarFeature(),
                            OrderedListFeature(),
                            UnorderedListFeature(),
                          ]
                        },
                      }),
                    },
                  ],
                },
              ],
            },

            // Other apartments section
            {
              name: 'otherApartmentsSection',
              type: 'group',
              fields: [
                {
                  name: 'title',
                  type: 'richText',
                  editor: lexicalEditor({
                    features: ({ rootFeatures }) => {
                      return [
                        ...rootFeatures,
                        BoldFeature(),
                        FixedToolbarFeature(),
                        InlineToolbarFeature(),
                        HeadingFeature({ enabledHeadingSizes: ['h2', 'h3', 'h4', 'h5', 'h6'] }),
                      ]
                    },
                  }),
                },
                {
                  name: 'apartments',
                  type: 'relationship',
                  relationTo: 'properties',
                  hasMany: true,
                  admin: {
                    allowCreate: false,
                    appearance: 'select',
                  },
                },
              ],
            },
          ],

          label: 'Content',
        },
        // Card Data
        {
          label: 'Card data',
          name: 'cardData',
          fields: [
            {
              name: 'description',
              type: 'text',
              required: true,
            },
            {
              name: 'features',
              type: 'relationship',
              relationTo: 'amenities',
              hasMany: true,
            },
            {
              name: 'mediaArray',
              type: 'array',
              label: 'Media Items',
              minRows: 1,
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
        },
        // Apartments
        {
          name: 'apartments',
          label: 'Apartments',
          fields: [
            {
              name: 'apartments',
              type: 'array',

              fields: [
                {
                  name: 'title',
                  type: 'text',
                  required: true,
                },
                {
                  name: 'apiId',
                  type: 'text',
                  required: false,
                },
                {
                  type: 'row',
                  fields: [
                    {
                      name: 'guests',
                      type: 'number',
                      required: true,
                      min: 1,
                    },
                    {
                      name: 'price',
                      type: 'number',
                      required: true,
                      min: 0,
                    },
                    {
                      name: 'taxIncluded',
                      label: 'Tax included in price?',
                      type: 'radio',
                      options: [
                        {
                          label: 'Yes',
                          value: 'true',
                        },
                        {
                          label: 'No',
                          value: 'false',
                        },
                      ],
                      defaultValue: 'true',
                    },
                  ],
                },
                {
                  label: 'Type of Place',
                  name: 'typeOfPlace',
                  type: 'radio',
                  options: [
                    {
                      label: 'Room',
                      value: 'room',
                    },
                    {
                      label: 'Entire Apartment',
                      value: 'entireApartment',
                    },
                  ],
                },
                {
                  label: 'Rooms',
                  type: 'group',
                  fields: [
                    {
                      type: 'row',
                      fields: [
                        {
                          name: 'bedrooms',
                          type: 'number',
                          defaultValue: 0,
                          min: 0,
                        },
                        {
                          name: 'bathrooms',
                          type: 'number',
                          defaultValue: 0,

                          min: 0,
                        },
                        {
                          name: 'kitchens',
                          type: 'number',
                          defaultValue: 0,
                          min: 0,
                        },
                      ],
                    },
                  ],
                },
                {
                  name: 'beds',
                  type: 'group',
                  fields: [
                    {
                      type: 'row',
                      fields: [
                        {
                          name: 'kingBeds',
                          type: 'number',
                          min: 0,
                        },
                        {
                          name: 'doubleBeds',
                          type: 'number',
                          min: 0,
                        },
                        {
                          name: 'doubleSofaBeds',
                          type: 'number',
                          min: 0,
                        },
                      ],
                    },
                  ],
                },
                {
                  name: 'amenities',
                  type: 'relationship',
                  relationTo: 'amenities',
                  hasMany: true,
                },
                {
                  name: 'mediaArray',
                  type: 'array',
                  label: 'Media Items',
                  minRows: 1,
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
            },
          ],
        },
        {
          name: 'meta',
          label: 'SEO',
          fields: [
            OverviewField({
              titlePath: 'meta.title',
              descriptionPath: 'meta.description',
              imagePath: 'meta.image',
            }),
            MetaTitleField({
              hasGenerateFn: true,
            }),
            MetaImageField({
              relationTo: 'media',
            }),

            MetaDescriptionField({}),
            PreviewField({
              // if the `generateUrl` function is configured
              hasGenerateFn: true,

              // field paths to match the target field for data
              titlePath: 'meta.title',
              descriptionPath: 'meta.description',
            }),
          ],
        },
      ],
    },
    {
      name: 'locationParent',
      type: 'relationship',
      relationTo: 'locations',
      required: true,
      hasMany: false,
      admin: {
        appearance: 'drawer',
        allowCreate: false,
        position: 'sidebar',
      },
    },
    {
      name: 'parentApiId',
      type: 'text',
      required: true,
      admin: {
        position: 'sidebar',
      },
    },
    {
      name: 'apiId',
      type: 'text',
      required: false,
      admin: {
        position: 'sidebar',
      },
    },
    {
      name: 'publishedAt',
      type: 'date',
      admin: {
        position: 'sidebar',
      },
    },
    ...slugField(),
  ],
  hooks: {
    afterChange: [revalidateProperty],
    afterDelete: [revalidateDeleteProperty],
  },
  versions: {
    drafts: {
      autosave: {
        interval: 100, // We set this interval for optimal live preview
      },
      schedulePublish: true,
    },
    maxPerDoc: 50,
  },
}
