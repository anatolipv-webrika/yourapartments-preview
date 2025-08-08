'use client'

import React from 'react'

import type { Media as MediaType, Page } from '@/payload-types'

import { Media } from '@/components/Media'
import RichText from '@/components/RichText'
import Link from 'next/link'
import { FormBlock } from '@/blocks/Form/Component'
import type { Form as FormType } from '@payloadcms/plugin-form-builder/types'
import { GenericImage } from '@/components/Generic'
import { usePathname } from 'next/navigation'
import { AnimatedHeading } from '@/components/Custom'
import { generateHref, LinkObject } from '@/utilities/generateHref'

export const HighImpactHero: React.FC<Page['hero']> = (props) => {
  const { links, media, richText, backgroundOverlay, heading, showLocations } = props

  const logoMedia = props?.logoMobile as MediaType

  const pathname = usePathname()

  const itsHome = pathname === '/'

  return (
    <div
      className={`relative flex flex-col items-center justify-center text-black w-full min-h-[100svh] ${itsHome && 'pt-[60  px] md:pt-[unset]'}`}
      // data-theme="dark"
    >
      <div
        className={`w-full content_wrapper z-10 flex ${props?.form ? 'flex-col xl:flex-row xl:justify-between xl:items-center' : 'flex-col'}`}
      >
        <div className={`${props?.form ? 'w-1/2' : 'w-full'}`}>
          <div className={`w-full md:w-fit ${itsHome ? 'mx-auto md:mx-[unset]' : 'mr-auto'}`}>
            {props?.logoMobile && (
              <div className="md:hidden mx-auto flex justify-center items-center">
                <GenericImage
                  src={logoMedia.url || ''}
                  alt="logo"
                  wrapperClassName="w-[255px] h-[22px] relative mb-8"
                  fill={true}
                  imageClassName="object-contain w-full h-full"
                />
              </div>
            )}
            {heading && (
              <>
                {itsHome ? (
                  <h1
                    className={`mb-6 font-canela-regular
                  text-[32px] leading-[40px] sm:text-[48px] sm:leading-[56px] 
                  md:text-[60px] md:leading-[72px] lg:text-[72px] lg:leading-[90px] 
                  2xl:text-[72px] 2xl:leading-[90px] text-center md:text-left ${itsHome ? 'text-white' : 'text-primaryText md:text-white'}`}
                  >
                    <AnimatedHeading heading={heading} />
                  </h1>
                ) : (
                  <RichText
                    className="mb-6 font-canela-regular text-[32px] leading-[40px] 
                    sm:text-[48px] sm:leading-[56px] md:text-[60px] md:leading-[72px] 
                    lg:text-[72px] lg:leading-[90px] 2xl:text-[72px] 2xl:leading-[90px] w-full text-center md:text-left text-white"
                    data={heading}
                  />
                )}
              </>
            )}
          </div>

          <div className={`${itsHome ? 'max-w-[90%] mx-auto md:mx-[unset]' : ''}`}>
            {richText && (
              <RichText
                className={`font-calibre-regular text-[20px] text-center md:text-left text-pretty  text-white`}
                data={richText}
                enableGutter={false}
              />
            )}
          </div>
        </div>
        {props?.form ? (
          <div className="content_wrapper w-full xl:w-1/2 xl:flex xl:flex-col xl:items-end absolute bottom-[60px] xl:relative xl:bottom-0">
            {typeof props.form === 'object' && 'id' in props.form && (
              <FormBlock
                form={props.form as unknown as FormType}
                id={String(props.form.id)}
                enableIntro={false}
                wrapperClassName="bg-[#E2DDD1] max-w-[540px] w-full rounded-[20px] xl:px-[80px] 2xl:px-[96px] py-[32px] hidden xl:block"
                inputWrapperClassName="mb-4"
                buttonClassName="w-full"
              />
            )}
            <div className="text-center sm:text-left xl:hidden">
              <h3 className="mb-6 text-[24px] font-canela-regular">Quick Contact</h3>
              <Link
                href="#getInTouch"
                className="bg-[#F29D7E] rounded-[36px] px-[40px] md:px-[72px] pt-[17px] pb-[12px] font-bold w-full block sm:w-fit"
              >
                GET IN TOUCH
              </Link>
            </div>
          </div>
        ) : null}
      </div>
      <div className="select-none">
        {media && typeof media === 'object' && (
          <Media
            fill
            imgClassName="z-[0] object-cover absolute inset-0"
            priority
            resource={media}
            backgroundOverlay={backgroundOverlay ?? false}
          />
        )}
      </div>

      {!!links?.length && !!showLocations && <></>}

      {!!links?.length && !showLocations && (
        <>
          {links[0]?.link.type === 'anchorSectionId' ? (
            <button
              onClick={() => {
                const target = document.querySelector(`.REF_${links[0]?.link.url}`)

                if (target) {
                  target.classList.add('scroll-mt-20')
                  target.scrollIntoView({ behavior: 'smooth' })
                }
              }}
              className="mt-auto absolute z-[3] bottom-0 left-0 right-0 mb-[60px] w-full 
              pr-4 text-white underline font-calibre-semibold text-[20px]"
            >
              <p className="content_wrapper text-left">{links?.[0]?.link?.label ?? ''}</p>
            </button>
          ) : (
            <Link
              className="mt-auto absolute z-[3] bottom-0 left-0 right-0 pb-[60px] max-w-[1920px] 
        mx-auto pl-[40px] pr-4 text-white underline font-calibre-semibold text-[20px]"
              href={generateHref(links[0] as LinkObject)}
            >
              {links?.[0]?.link?.label ?? ''}
            </Link>
          )}
        </>
      )}
    </div>
  )
}
