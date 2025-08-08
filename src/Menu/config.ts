import type { Field, GlobalConfig } from 'payload'
import { link } from '@/fields/link'
import { revalidateMenu } from './hooks/revalidateMenu'
export const Menu: GlobalConfig = {
  slug: 'menu',
  access: {
    read: () => true,
  },
  fields: [
    {
      name: 'navItems',
      type: 'array',
      fields: [
        link({
          appearances: false,
        }),
        {
          name: 'children',
          label: 'Sub-Sub Items',
          type: 'array',
          fields: [link({ appearances: false })],
          maxRows: 20,
        },
      ],
      maxRows: 20,
      admin: {
        initCollapsed: true,
        components: {
          RowLabel: '@/Menu/RowLabel#RowLabel',
        },
      },
    },
    {
      name: 'socialLinks',
      type: 'array',
      fields: [
        link({
          appearances: false,
        }),
        {
          name: 'media',
          type: 'upload',
          label: 'Media',
          relationTo: 'media',
          required: false,
        } as Field,
      ],
      maxRows: 20,
      admin: {
        initCollapsed: true,
        components: {
          RowLabel: '@/Menu/RowLabel#RowLabel',
        },
      },
    },
    {
      name: 'backgroundMedia',
      label: 'Background Media',
      type: 'upload',
      relationTo: 'media',
      required: false,
    } as Field,
  ],
  hooks: {
    afterChange: [revalidateMenu],
  },
}
