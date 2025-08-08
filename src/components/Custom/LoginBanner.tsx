'use client'

import { SearchResultsPage } from '@/payload-types'
import React from 'react'
import { GenericImage } from '../Generic'
import RichText from '../RichText'
import { DefaultTypedEditorState } from '@payloadcms/richtext-lexical'
import { Button } from '@payloadcms/ui'
import Link from 'next/link'
import { buttonVariants } from '../ui/button'
import { useAppSelector } from '@/hooks/redux-hooks'

const LoginBanner = ({
  loginBannerData,
}: {
  loginBannerData: SearchResultsPage['membershipBanner']
}) => {
  const user = useAppSelector((state) => state.root.user)

  return !!user ? (
    <></>
  ) : (
    <div className="w-full p-[15px] md:p-[16px] relative rounded-[8px] overflow-hidden">
      <GenericImage
        src="/images/dark-green-bg.png"
        alt="Membership Banner"
        wrapperClassName="absolute inset-0 z-[0] "
        fill
        imageClassName="w-full h-full object-cover"
      />
      <div className="w-full flex items-center justify-between relative z-[2]">
        <div className="flex md:items-center gap-4">
          <GenericImage
            src="/gif/crown.gif"
            alt="Crown"
            wrapperClassName="w-[36px] h-[36px] md:w-[48px] md:h-[48px] min-w-[48px] relative"
            imageClassName="w-full h-full object-contain"
            fill
          />

          <div className="flex flex-col gap-[2px]">
            {loginBannerData?.heading && (
              <RichText
                data={loginBannerData?.heading as DefaultTypedEditorState}
                className="text-[18px] font-canela-regular text-white"
              />
            )}

            {loginBannerData?.description && (
              <RichText
                data={loginBannerData.description as DefaultTypedEditorState}
                className="text-[18px] text-left font-calibre-regular text-white"
              />
            )}

            <div className="md:hidden mt-4">
              <Link href="/login">
                <Button className={`!h-[32px] !px-[25px] !text-[15px] ${buttonVariants({ variant: 'link', size: 'sm' })}`}>JOIN NOW</Button>
              </Link>
            </div>
          </div>
        </div>

        <div className="hidden md:block">
          <Link href="/login">
            <Button className={`${buttonVariants({ variant: 'link' })}`}>JOIN NOW</Button>
          </Link>
        </div>
      </div>
    </div>
  )
}

export default LoginBanner
