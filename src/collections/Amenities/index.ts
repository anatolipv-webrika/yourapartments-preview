import type { CollectionConfig } from 'payload'

import { anyone } from '../../access/anyone'
import { authenticated } from '../../access/authenticated'
import { slugField } from '@/fields/slug'
import { generatePreviewPath } from '@/utilities/generatePreviewPath'
// import { FormBlock } from '@/blocks/Form/config'
// import { MediaBlock } from '@/blocks/MediaBlock/config'
// import { Section } from '@/blocks/Section/config'
import {
  OverviewField,
  MetaTitleField,
  MetaImageField,
  MetaDescriptionField,
  PreviewField,
} from '@payloadcms/plugin-seo/fields'
import { propertyHero } from '@/heros/PropertyHero/config'
import { BoldFeature, HeadingFeature, lexicalEditor } from '@payloadcms/richtext-lexical'
// import { revalidateDeleteLocation, revalidateLocation } from './hooks/revalidateLocation'

export const Amenities: CollectionConfig = {
  slug: 'amenities',
  labels: {
    singular: 'Amenity',
    plural: 'Amenities',
  },
  access: {
    create: authenticated,
    delete: authenticated,
    read: anyone,
    update: authenticated,
  },
  defaultPopulate: {
    title: true,
    id: true,
    amenityImage: true,
    type: true
  },
  admin: {
    defaultColumns: ['title', 'type', 'updatedAt',],
    useAsTitle: 'title',
  },
  fields: [
    {
      name: 'title',
      type: 'text',
      required: true,
    },
    {
      name: 'amenityImage',
      type: 'upload',
      relationTo: 'media',
    },
    {
      name: 'type',
      type: 'radio',
      required: true,
      options: [
        {
          label: 'Standard Amenity',
          value: 'standardAmenities'
        },
        {
          label: 'Other Amenity',
          value: 'otherAmenities'
        },
        {
          label: 'Kitchen',
          value: 'kitchenAmenities'
        },
        {
          label: 'Bathroom',
          value: 'bathroomAmenities'
        },
        {
          label: 'Tech & TV',
          value: 'techAndTVAmenities'
        },
        {
          label: 'Laundry & Linen',
          value: 'laundryAndLinenAmenities'
        },
        {
          label: 'Utilities & Security',
          value: 'utilitiesAndSecurityAmenities'
        },
        {
          label: 'Kids & Dogs',
          value: 'kidsAndDogsAmenities'
        },
      ]
    },
    {
      name: 'publishedAt',
      type: 'date',
      admin: {
        position: 'sidebar',
      },
    },
  ],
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
