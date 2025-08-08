'use client'

import { GenericImage } from '@/components/Generic'
import { useAppSelector } from '@/hooks/redux-hooks'
import {  PlusIcon } from '@/icons/iconsGeneral'
import { Media, Menu } from '@/payload-types'
import { generateHref, LinkObject } from '@/utilities/generateHref'
import Link from 'next/link'
import React from 'react'

interface MenuClientProps {
  data: Menu
}

export const MenuClient: React.FC<MenuClientProps> = ({ data }) => {
  const isOpen = useAppSelector((state) => state.root.openMenu)

  const [openSubLinksIndex, setOpenSubLinksIndex] = React.useState(-1)

  const file = data?.backgroundMedia as Media

  const socialLinks = data?.socialLinks?.map((social, i) => {
    return (
      <li className="w-fit flex items-start justify-center gap-2" key={`${social.link.label}${i}`}>
        <Link
          className="text-primaryText/80 text-base font-calibre-regular text-right"
          prefetch={true}
          href={social.link.url || '/'}
          target={social.link.newTab ? '_blank' : '_self'}
        >
          {social.link.label}
        </Link>
      </li>
    )
  })

  const linksContent = data?.navItems?.map((item, i) => {
    if (!item?.link?.label) return null

    const subLinks = item?.children?.map((subItem, i) => {
      return (
        <li
          className="w-fit flex items-start justify-center gap-2"
          key={`${subItem.link.label}${i}`}
        >
          <Link
            className="text-primaryText/80 text-[22px] leading-[100%] font-calibre-regular text-right"
            prefetch={true}
            href={generateHref(subItem as LinkObject)}
            target={subItem.link?.newTab ? '_blank' : '_self'}
          >
            {subItem.link.label}
          </Link>
        </li>
      )
    })

    return (
      <li className="w-fit" key={`${item.link.label}${i}`}>
        <div className="flex items-start justify-center gap-2 xl:gap-4">
          {!!item?.children?.length && (
            <button
              className={`[&>svg]:w-[20px] [&>svg]:h-[20px] md:[&>svg]:w-[36px] md:[&>svg]:h-[36px] [&>svg]:stroke-primaryText translate-y-[4px] xl:translate-y-[8px]
                transition-[transform] ease-in-out duration-500 ${openSubLinksIndex === i ? 'rotate-45' : ''}`}
              onClick={() => {
                if (openSubLinksIndex === i) {
                  setOpenSubLinksIndex(-1)
                } else {
                  setOpenSubLinksIndex(i)
                }
              }}
            >
              <PlusIcon />
            </button>
          )}
          <Link
            className="text-primaryText text-[26px] xl:text-[50px] leading-[100%] font-calibre-semibold text-right"
            prefetch={true}
            href={generateHref(item as LinkObject)}
            onClick={() => {
              if (item?.children?.length) {
                if (openSubLinksIndex === i) {
                  setOpenSubLinksIndex(-1)
                } else {
                  setOpenSubLinksIndex(i)
                }
              }
            }}
          >
            {item.link.label}
          </Link>
        </div>

        <div
          className={`w-full grid transition-[grid-template-rows,opacity] overflow-hidden ease-in-out duration-500 
            ${openSubLinksIndex === i ? 'grid-rows-[1fr] opacity-100 pb-3' : 'grid-rows-[0fr] opacity-0'}`}
        >
          <ul className="min-h-0 flex flex-col w-full items-end gap-6 pt-[20px]">{subLinks}</ul>
        </div>
      </li>
    )
  })

  return (
    <aside
      className={`w-full min-h-screen overflow-y-auto max-w-[1920px] fixed inset-0 
    bg-[#aacbb4] z-[98] pt-[120px] pr-[5%] pb-6 
    ${isOpen ? 'translate-x-0 opacity-100' : 'translate-x-full opacity-0'}
    transition-[transform,opacity] ease-in-out duration-1000
    `}
    >
      <GenericImage
        alt={file?.alt || ''}
        src={file?.url || ''}
        fill={true}
        wrapperClassName="w-full h-full absolute z-[1] inset-0"
        imageClassName="w-full h-full object-cover"
        sizes="(max-width: 768px) 100vw"
      />

      <div className="w-full flex flex-col relative z-[4] h-full">
        <ul className="ml-auto flex flex-col items-end gap-2">{linksContent}</ul>

        <div className="mt-auto">
          <ul className="flex flex-col items-end">{socialLinks}</ul>
        </div>
      </div>
    </aside>
  )
}
