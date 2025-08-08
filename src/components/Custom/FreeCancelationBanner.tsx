'use client'

import { SearchResultsPage } from '@/payload-types'
import React from 'react'
import { GenericImage } from '../Generic'
import RichText from '../RichText'
import { DefaultTypedEditorState } from '@payloadcms/richtext-lexical'
import { useAppSelector } from '@/hooks/redux-hooks'

const FreeCancelationBanner = ({
  cancellationBannerData,
}: {
  cancellationBannerData: SearchResultsPage['cancellationBanner']
}) => {
  const user = useAppSelector((state) => state.root.user)

  return (
    <div className="w-full p-4 relative rounded-[8px] overflow-hidden">
      <GenericImage
        src="/images/green-bg.png"
        alt="Membership Banner"
        wrapperClassName="absolute inset-0 z-[0] "
        fill
        imageClassName="w-full h-full object-cover"
      />
      <div className="w-full flex flex-col md:flex-row relative z-[2] items-center justify-between">
        {cancellationBannerData?.heading && (
          <div>
            <RichText
              data={cancellationBannerData?.heading as DefaultTypedEditorState}
              className="text-[18px] font-canela-regular text-primaryText w-fit "
            />
          </div>
        )}

        {cancellationBannerData?.description && (
          <div>
            <RichText
              data={cancellationBannerData.description as DefaultTypedEditorState}
              className="text-[18px] font-calibre-regular text-primaryText text-center md:text-left mt-2 md:mt-0 w-fit"
            />
          </div>
        )}
      </div>
    </div>
  )
}

export default FreeCancelationBanner
