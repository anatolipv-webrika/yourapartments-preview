import clsx from 'clsx'
import React from 'react'
import WebsiteLogo from '../Custom/Logo'

interface Props {
  className?: string
  loading?: 'lazy' | 'eager'
  priority?: 'auto' | 'high' | 'low'
  isSticky?: boolean
}

export const Logo = (props: Props) => {
  return <WebsiteLogo isSticky={props.isSticky as boolean} />
}
