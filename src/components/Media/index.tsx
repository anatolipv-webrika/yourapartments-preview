import React, { Fragment } from 'react'

import type { Props } from './types'

import { ImageMedia } from './ImageMedia'
import { VideoMedia } from './VideoMedia'
import BackgroundOverlay from '../Custom/BackgroundOverlay'

export const Media: React.FC<Props> = (props) => {
  const { className, htmlElement = 'div', resource } = props

  const isVideo = typeof resource === 'object' && resource?.mimeType?.includes('video')
  const Tag = htmlElement || Fragment

  const haveBackgroundOverlay = props?.backgroundOverlay

  return (
    <Tag
      {...(htmlElement !== null
        ? {
            className,
          }
        : {})}
    >
      {isVideo ? (
        <div className="absolute inset-0">
          {haveBackgroundOverlay && <BackgroundOverlay />}
          <VideoMedia {...props} />
        </div>
      ) : (
        <>
          {haveBackgroundOverlay && <BackgroundOverlay />}
          <ImageMedia {...props} />
        </>
      )}
    </Tag>
  )
}
