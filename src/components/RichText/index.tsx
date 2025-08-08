import { MediaBlock } from '@/blocks/MediaBlock/Component'
import {
  DefaultNodeTypes,
  SerializedBlockNode,
  SerializedLinkNode,
  type DefaultTypedEditorState,
} from '@payloadcms/richtext-lexical'
import {
  JSXConvertersFunction,
  LinkJSXConverter,
  RichText as ConvertRichText,
} from '@payloadcms/richtext-lexical/react'

import { CodeBlockProps } from '@/blocks/Code/Component'

import type {
  BannerBlock as BannerBlockProps,
  Form,
  FormBlock as FormBlockProps,
  MediaBlock as MediaBlockProps,
  SectionBlock as SectionBlockProps,
} from '@/payload-types'
import { cn } from '@/utilities/ui'
import { RenderSection } from '@/blocks/Section/RenderSection'
import { FormBlock } from '@/blocks/Form/Component'

type NodeTypes =
  | DefaultNodeTypes
  | SerializedBlockNode<
      MediaBlockProps | BannerBlockProps | CodeBlockProps | SectionBlockProps | FormBlockProps
    >

const internalDocToHref = ({ linkNode }: { linkNode: SerializedLinkNode }) => {
  const { value, relationTo } = linkNode.fields.doc!
  if (typeof value !== 'object') {
    throw new Error('Expected value to be an object')
  }
  const slug = value.slug

  if (!!relationTo) {
    return `/${relationTo}/${slug}`
  }

  return `/${slug}`
}

const jsxConverters: JSXConvertersFunction<NodeTypes> = ({ defaultConverters }) => ({
  ...defaultConverters,
  ...LinkJSXConverter({ internalDocToHref }),
  blocks: {
    mediaBlock: ({ node }) => (
      <MediaBlock
        className="w-full"
        imgClassName="w-full h-full object-cover"
        {...node.fields}
        captionClassName="mx-auto max-w-[48rem]"
        enableGutter={false}
        disableInnerContainer={true}
      />
    ),
    section: ({ node }) => {
      return <RenderSection {...node.fields} />
    },
    formBlock: ({ node }) => {
      const form = node.fields.form as Form
      return (
        <FormBlock
          enableIntro={node.fields.enableIntro ?? false}
          form={form as any}
          id={String(form?.id)}
          wrapperClassName="w-full"
          inputWrapperClassName="mb-4"
          buttonClassName="w-full"
        />
      )
    },
  },
})

type Props = {
  data: DefaultTypedEditorState
  enableGutter?: boolean
  enableProse?: boolean
} & React.HTMLAttributes<HTMLDivElement>

export default function RichText(props: Props) {
  const { className, enableProse = true, enableGutter = false, ...rest } = props
  return (
    <ConvertRichText
      converters={jsxConverters}
      className={cn(
        'payload-richtext',
        {
          container: enableGutter,
          'max-w-none': !enableGutter,
          'mx-auto prose md:prose-md dark:prose-invert': enableProse,
        },
        className,
      )}
      {...rest}
    />
  )
}
