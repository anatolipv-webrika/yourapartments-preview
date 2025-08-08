import { SerializedEditorState } from '@payloadcms/richtext-lexical/lexical'
import React from 'react'
import RichText from '../RichText'

const RichTextWithUl = ({
  description,
  className,
}: {
  description: SerializedEditorState
  className?: string
}) => {
  return (
    <RichText
      data={description}
      className={`${className} text-[16px] text-[#43382F] 
      px-0 py-4 [&>ul]:!mt-4 [&>ul]:!list-disc [&>ul]:!list-inside [&>ul]:!marker:text-[#43382F] 
      [&>li]:!list-disc [&>li]:!list-inside [&>li]:!marker:text-[#43382F] `}
    />
  )
}

export default RichTextWithUl
