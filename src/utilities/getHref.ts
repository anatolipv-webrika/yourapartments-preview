// import { Page, Post } from '@/payload-types'

export type HrefLink = {
  link: {
    type?: ('reference' | 'custom') | null
    newTab?: boolean | null
    reference?:
      | ({
          relationTo: 'pages'
          value: {
            id: string
            slug: string
            title: string
          }
        } | null)
      | ({
          relationTo: 'posts'
          value: {
            id: string
            slug: string
            title: string
          }
        } | null)
    url?: string | null
    label: string
  }
  id?: string | null
} | null

export const getHref = (item: HrefLink) => {
  if (!item) {
    return null
  }

  if (item?.link?.reference) {
    return item?.link?.reference?.value?.slug
  }

  return item?.link?.url as string
}
