import { Page, Post } from '@/payload-types'

export type LinkObject = {
  link: {
    type?: ('reference' | 'custom' | 'anchorSectionId') | null
    newTab?: boolean | null
    reference?:
    | ({
      relationTo: 'pages'
      value: number | Page
    } | null)
    | ({
      relationTo: 'posts'
      value: number | Post
    } | null)
    | ({
      relationTo: 'locations'
      value: number | Location
    } | null)
    url?: string | null
    label: string
  }
  children?:
  | {
    link: {
      type?: ('reference' | 'custom' | 'anchorSectionId') | null
      newTab?: boolean | null
      reference?:
      | ({
        relationTo: 'pages'
        value: number | Page
      } | null)
      | ({
        relationTo: 'posts'
        value: number | Post
      } | null)
      | ({
        relationTo: 'locations'
        value: number | Location
      } | null)
      url?: string | null
      label: string
    }
    id?: string | null
  }[]
  | null
  id?: string | null
}

export const generateHref = (linkObject: LinkObject) => {
  const linkValue = linkObject?.link?.reference?.value as Post
  if (!linkObject || linkValue?.slug === 'home') {
    return '/'
  }
  //internal
  if (linkObject?.link?.type === 'reference') {
    if (linkObject?.link?.reference?.relationTo === 'pages') {
      return `/${linkValue?.slug}`
    } else {
      return `/${linkObject?.link?.reference?.relationTo}/${linkValue?.slug}`
    }
    //external
  } else if (linkObject?.link.type === 'custom') {
    return linkObject?.link?.url || '/'
  } else {
    return '/'
  }
}
