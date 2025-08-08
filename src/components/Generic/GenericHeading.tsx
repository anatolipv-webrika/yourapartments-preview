import React from 'react'

type heading1Props = {
  children: React.ReactNode
  extraClass?: string
  headingType?: 'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6' | 'h4-gio-consider'
  fontStyle?: string // add fonts here
  textColor?: string
  align?: 'text-left' | 'text-center' | 'text-right' | ''
  customStyles?: boolean
}

const GenericHeading = ({
  children,
  extraClass,
  headingType = 'h1',
  fontStyle = 'font-gio-extraLight',
  textColor = 'text-[#1C2826]',
  customStyles = false,
  align = '',
}: heading1Props) => {
  const isNeedCapHeight = fontStyle.includes('font-neuzeit')

  switch (headingType) {
    case 'h1': {
      return (
        <h1
          className={`${!customStyles && 'heading1'} ${extraClass} ${
            isNeedCapHeight && 'cap_height'
          } ${fontStyle !== 'custom' && fontStyle} ${textColor} ${align && align}`}
        >
          {children}
        </h1>
      )
    }
    case 'h2': {
      return (
        <h2
          className={`${!customStyles && 'heading2'} ${extraClass} ${
            isNeedCapHeight && 'cap_height'
          } ${fontStyle !== 'custom' && fontStyle} ${textColor}`}
        >
          {children}
        </h2>
      )
    }
    case 'h3': {
      return (
        <h3
          className={`${!customStyles && 'heading3'} ${extraClass} ${
            isNeedCapHeight && 'cap_height'
          } ${fontStyle !== 'custom' && fontStyle} ${textColor}`}
        >
          {children}
        </h3>
      )
    }
    case 'h4': {
      return (
        <h4
          className={`${!customStyles && 'heading4'} ${extraClass} ${
            isNeedCapHeight && 'cap_height'
          } ${fontStyle !== 'custom' && fontStyle} ${textColor}`}
        >
          {children}
        </h4>
      )
    }
    case 'h4-gio-consider': {
      return (
        <h4
          className={`${
            !customStyles && 'heading4-gio-consider'
          } ${extraClass} ${isNeedCapHeight && 'cap_height'} ${
            fontStyle !== 'custom' && fontStyle
          } ${textColor}`}
        >
          {children}
        </h4>
      )
    }
    case 'h5': {
      return (
        <h4
          className={`${!customStyles && 'heading5'} ${extraClass} ${
            isNeedCapHeight && 'cap_height'
          } ${fontStyle !== 'custom' && fontStyle} ${textColor}`}
        >
          {children}
        </h4>
      )
    }
    case 'h6': {
      return (
        <h6
          className={`${!customStyles && 'heading6'} ${extraClass} ${
            isNeedCapHeight && 'cap_height'
          } ${fontStyle !== 'custom' && fontStyle} ${textColor}`}
        >
          {children}
        </h6>
      )
    }
    default: {
      return (
        <h1
          className={`${!customStyles && 'heading1'} ${extraClass} ${
            isNeedCapHeight && 'cap_height'
          } ${fontStyle !== 'custom' && fontStyle} ${textColor}`}
        >
          {children}
        </h1>
      )
    }
  }
}

export default GenericHeading
