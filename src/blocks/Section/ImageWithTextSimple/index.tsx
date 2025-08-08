'use client'

import React from 'react'

import type { SectionBlock } from '@/payload-types'
import RichText from '@/components/RichText'
import { TEXT_CLASSNAMES } from '@/components/Tokens/Text'
import { ListIcon } from '@/icons/iconsGeneral'
import { useAppSelector } from '@/hooks/redux-hooks'
import Link from 'next/link'
import { generateHref, LinkObject } from '@/utilities/generateHref'
import { Button, buttonVariants } from '@/components/ui/button'

export const ImageWithTextSimple: React.FC<SectionBlock> = (props) => {
  const { heading, description, links } = props

  const user = useAppSelector((state) => state.root.user)

  const isLinkLeadToLogin =
    !!links?.length &&
    generateHref(links[0] as LinkObject)
      ?.toLowerCase()
      ?.includes('login')

  return (
    <section className="w-full py-[40px] xl:py-[80px] flex max-w-[1110px] mx-auto">
      <div className="w-full content_wrapper flex flex-col">
        {props?.extraText && (
          <div className="w-full relative z-[2]">
            <RichText
              className={`font-baysoir-regular ${TEXT_CLASSNAMES.heading_l_baysoir} text-[#43382f] text-center pb-[26px] xl:pb-[52px]`}
              data={props.extraText}
            />
          </div>
        )}
        <div className="w-full rounded-[12px] relative overflow-hidden p-[42px] flex flex-col bg-[#d1c2b5] justify-center items-center">
          <div className="w-fit mx-auto">
            <ListIcon />
          </div>

          {!!heading && (
            <div className="relative z-[4] mt-[28px]">
              <RichText
                className="font-canela-regular text-[30px] text-white text-center"
                data={heading}
              />
              {!!description && (
                <RichText
                  className="font-canela-regular text-[24px] text-white leading-[38px] xl:text-[30px] text-center max-w-[750px] mx-auto opacity-75"
                  data={description}
                />
              )}
            </div>
          )}

          {!!links?.length && (
            <ul className="mx-auto mt-10">
              <li>
                <Link
                  href={
                    isLinkLeadToLogin && user ? '/account' : generateHref(links[0] as LinkObject)
                  }
                >
                  <Button
                    className={`${buttonVariants({
                      variant: 'link',
                      size: 'default',
                    })}`}
                  >
                    {isLinkLeadToLogin && user ? 'Account' : links[0]?.link?.label}
                  </Button>
                </Link>
              </li>
            </ul>
          )}
        </div>
      </div>
    </section>
  )
}
