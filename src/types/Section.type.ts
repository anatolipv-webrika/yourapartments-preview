import { Page, Post, Media } from '@/payload-types'

export interface Section {
  anchorLinkID: string | null
  type:
    | 'default'
    | 'image'
    | 'cardsType1'
    | 'cardsType2'
    | 'imagesWithModals'
    | 'imageWithTextSimple'
    | 'infoAndSlider'
    | 'tabs'
    | 'imageWithTextSlider'
  heading?: {
    root: {
      type: string
      children: {
        type: string
        version: number
        [k: string]: unknown
      }[]
      direction: ('ltr' | 'rtl') | null
      format: 'left' | 'start' | 'center' | 'right' | 'end' | 'justify' | ''
      indent: number
      version: number
    }
    [k: string]: unknown
  } | null
  description?: {
    root: {
      type: string
      children: {
        type: string
        version: number
        [k: string]: unknown
      }[]
      direction: ('ltr' | 'rtl') | null
      format: 'left' | 'start' | 'center' | 'right' | 'end' | 'justify' | ''
      indent: number
      version: number
    }
    [k: string]: unknown
  } | null
  links?:
    | {
        link: {
          type?: ('reference' | 'custom') | null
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
          url?: string | null
          label: string
          /**
           * Choose how the link should be rendered.
           */
          appearance?: ('default' | 'outline') | null
        }
        id?: string | null
      }[]
    | null
  media?:
    | {
        file: number | Media
        id?: string | null
      }[]
    | null
  extraText?: {
    root: {
      type: string
      children: {
        type: string
        version: number
        [k: string]: unknown
      }[]
      direction: ('ltr' | 'rtl') | null
      format: 'left' | 'start' | 'center' | 'right' | 'end' | 'justify' | ''
      indent: number
      version: number
    }
    [k: string]: unknown
  } | null
  components?:
    | {
        type: 'default' | 'cardType1' | 'cardGif' | 'cardModal' | 'sliderCardSocial'
        heading?: {
          root: {
            type: string
            children: {
              type: string
              version: number
              [k: string]: unknown
            }[]
            direction: ('ltr' | 'rtl') | null
            format: 'left' | 'start' | 'center' | 'right' | 'end' | 'justify' | ''
            indent: number
            version: number
          }
          [k: string]: unknown
        } | null
        description?: {
          root: {
            type: string
            children: {
              type: string
              version: number
              [k: string]: unknown
            }[]
            direction: ('ltr' | 'rtl') | null
            format: 'left' | 'start' | 'center' | 'right' | 'end' | 'justify' | ''
            indent: number
            version: number
          }
          [k: string]: unknown
        } | null
        links?:
          | {
              link: {
                type?: ('reference' | 'custom') | null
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
                url?: string | null
                label: string
                /**
                 * Choose how the link should be rendered.
                 */
                appearance?: ('default' | 'outline') | null
              }
              id?: string | null
            }[]
          | null
        media?:
          | {
              file: number | Media
              id?: string | null
            }[]
          | null
        extraText?: {
          root: {
            type: string
            children: {
              type: string
              version: number
              [k: string]: unknown
            }[]
            direction: ('ltr' | 'rtl') | null
            format: 'left' | 'start' | 'center' | 'right' | 'end' | 'justify' | ''
            indent: number
            version: number
          }
          [k: string]: unknown
        } | null
        id?: string | null
        blockName?: string | null
        blockType: 'Component'
      }[]
    | null
  id?: string | null
  blockName?: string | null
  blockType: 'section'
}
