import React from 'react'
import { GenericImage } from '../Generic'

interface ICancellationBanner {
  leftText?: string | null
  rightText?: string | null
}

const CancellationBanner = (props: ICancellationBanner) => {
  return (
    <div className="w-full p-4 relative rounded-[8px] overflow-hidden">
      <GenericImage
        src="/images/green-bg.png"
        alt="Membership Banner"
        wrapperClassName="absolute inset-0 z-[0] "
        fill
        imageClassName="w-full h-full object-cover"
      />
      <div className="w-full flex flex-col xl:flex-row relative z-[2] items-center justify-between">
        {props?.leftText && (
          <div>
            <p className="text-[18px] leading-[30px] font-canela-medium text-primaryText w-fit ">
              {props.leftText}
            </p>
          </div>
        )}

        {props?.rightText && (
          <p className="text-[18px] leading-[27px] font-calibre-regular text-center  text-primaryText w-fit ">
            {props.rightText}
          </p>
        )}
      </div>
    </div>
  )
}

export default CancellationBanner
