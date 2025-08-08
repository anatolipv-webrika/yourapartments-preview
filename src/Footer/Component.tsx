import { getCachedGlobal } from '@/utilities/getGlobals'
import React from 'react'

import type { Footer, Media } from '@/payload-types'

import RichText from '@/components/RichText'
import { TEXT_CLASSNAMES } from '@/components/Tokens/Text'
import { CMSLink } from '@/components/Link'
import { GenericImage } from '@/components/Generic'
import Link from 'next/link'
import ScrollToTop from '@/components/Custom/ScrollToTop'
import { generateHref, LinkObject } from '@/utilities/generateHref'
import { BackToBlogs } from '@/components/Custom'

export async function Footer() {
  const footerData: Footer = await getCachedGlobal('footer', 1)()

  const navItemsContent = footerData?.navItems?.map((item, i) => {
    if (!item?.link?.label) return null

    return (
      <li className="w-fit" key={`${item?.link?.label}${i}`}>
        <Link
          href={generateHref(item as LinkObject)}
          aria-label={item?.link?.label}
          target={item?.link?.newTab ? '_blank' : '_self'}
        >
          <span className="text-primaryText/80 text-base font-calibre-regular">
            {item?.link?.label}
          </span>
        </Link>
      </li>
    )
  })

  const socialIconsContent = footerData?.socialLinks?.map((icon) => {
    const file = icon.media as Media

    return (
      <li key={icon?.id} className="w-fit flex items-start justify-center gap-2">
        <GenericImage
          src={file?.url || ''}
          alt={file?.alt || ''}
          fill={true}
          wrapperClassName="w-[32px] h-[32px] relative"
          imageClassName="w-full h-full object-contain"
        />
      </li>
    )
  })

  return (
    <footer className="border-t border-border pt-[40px] pb-[80px] xl:py-[80px] relative mt-[100px]">
      <ScrollToTop />
      <BackToBlogs />
      <GenericImage
        src={(footerData?.backgroundMedia as Media)?.url || ''}
        alt={(footerData?.backgroundMedia as Media)?.alt || ''}
        fill={true}
        wrapperClassName="w-full h-full absolute inset-0 z-[0]"
        imageClassName="w-full h-full object-cover"
      />
      <div className="content_wrapper flex flex-col pb-10 relative z-[2]">
        <div className="flex flex-col">
          {footerData.heading && (
            <div className="text-center mx-auto">
              <RichText
                data={footerData?.heading}
                className={`${TEXT_CLASSNAMES.heading_l_canela} text-[#43382f]`}
              />
            </div>
          )}
          {footerData?.description && (
            <div className="text-center mx-auto mt-[32px]">
              <RichText
                data={footerData?.description}
                className={`text-[18px] xl:text-[26px] text-[#43382f]`}
              />
            </div>
          )}

          {footerData?.ctaButtons && (
            <div className="flex justify-center mt-[32px] mx-auto">
              <CMSLink {...footerData?.ctaButtons[0]?.link} appearance={'link'} />
            </div>
          )}
        </div>
      </div>

      <div className="content_wrapper grid grid-cols-1 md:grid-cols-3 gap-4 justify-center mt-[52px] relative z-[2]">
        <div className="w-full justify-center flex">
          <GenericImage
            src={(footerData?.logo as Media).url || ''}
            alt={(footerData?.logo as Media).alt || ''}
            fill={true}
            wrapperClassName="w-[67px] h-[100px] relative"
            imageClassName="w-full h-full object-contain"
            sizes="(max-width: 768px) 70px"
          />
        </div>

        {footerData?.navItems && (
          <ul className="flex flex-col gap-2 w-full justify-center items-center mx-auto">
            {navItemsContent}
          </ul>
        )}
        <div className="flex flex-col gap-2 w-full items-center">
          {footerData?.mainEmail && (
            <div className="">
              <p className="text-[#43382f] text-base">{footerData?.mainEmail}</p>
            </div>
          )}

          <ul className="flex items-center gap-2">{socialIconsContent}</ul>
        </div>
      </div>

      <div className="w-full content_wrapper relative z-[2] flex justify-between items-center mt-8">
        <p className="text-primaryText text-[12px] font-calibre-regular">
          &copy; Copyright {new Date().getFullYear()} Your Apartment
        </p>

        <p className="text-primaryText text-[12px] font-calibre-regular">Site by UMI Digital</p>
      </div>
    </footer>
  )
}
