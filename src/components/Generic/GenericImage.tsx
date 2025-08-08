'use client'

import Image from 'next/image'
import React from 'react'
import ImageReveal from '../Custom/ImageReveal'

type ImageProps = {
  src: string
  alt: string
  wrapperClassName: string
  imageClassName?: string
  fill?: boolean
  sizes?: string
  priority?: boolean
  placeholderImage?: boolean
  unoptimized?: boolean
  observe?: boolean
}
const GenericImage = ({
  src,
  alt,
  wrapperClassName,
  imageClassName,
  fill = true,
  sizes = '(max-width: 768px) 100vw',
  priority = false,
  placeholderImage = true,
  unoptimized = false,
  observe = false,
}: ImageProps) => {
  const [loaded, setLoaded] = React.useState(false)

  return (
    <div className={`${wrapperClassName} overflow-x-clip`}>
      {!loaded && placeholderImage && (
        <div className="absolute z-[10] inset-0 flex">{/* <PlaceholderImage /> */}</div>
      )}
      {observe && <ImageReveal />}
      <Image
        src={`${process.env.NEXT_PUBLIC_SERVER_URL}/${src}`}
        alt={alt || 'Content'}
        fill={fill}
        sizes={sizes}
        className={imageClassName || ''}
        priority={priority}
        onLoad={() => {
          setLoaded(true)
        }}
        unoptimized={unoptimized}
      />
    </div>
  )
}

export default GenericImage
