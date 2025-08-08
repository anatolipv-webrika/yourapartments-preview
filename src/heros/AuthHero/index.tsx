'use client'

import React from 'react'

import type { Page } from '@/payload-types'

import { Media } from '@/components/Media'
import RichText from '@/components/RichText'
import { FormBlock } from '@/blocks/Form/Component'
import type { Form as FormType } from '@payloadcms/plugin-form-builder/types'
import { buttonVariants } from '@/components/ui/button'
import { useAppSelector } from '@/hooks/redux-hooks'

export const AuthHero: React.FC<Page['hero']> = (props) => {
  const { links, media, richText, backgroundOverlay, heading } = props

  const user = useAppSelector((state) => state.root.user)

  return (
    <div
      className={`relative flex flex-col items-center justify-center text-black w-full min-h-[100svh]`}
    >
      <div
        className={`w-full content_wrapper min-h-[100svh] xl:min-h-[unset] z-10 flex relative
          ${props?.form ? 'flex-col xl:flex-row xl:justify-between xl:items-center' : 'flex-col'}`}
      >
        <div
          className="z-[5] absolute left-[50%] translate-x-[-50%] bottom-4 
        portrait:block landscape:hidden flex flex-col"
        >
          <p className="font-calibre-medium text-[15px] text-white mb-2 tracking-[1.5px]">
            SCROLL TO FORM
          </p>
          <button
            className="w-[48px] aspect-square relative mx-auto flex"
            onClick={() => {
              const target = document?.querySelector('.REF_form') as HTMLElement

              if (!target) return
              target.classList.add('scroll-mt-20')
              target?.scrollIntoView({ behavior: 'smooth' })
            }}
          >
            <div className="absolute inset-0 border-[1px] border-primaryWhite rounded-[16px] rotate-[45deg]"></div>
            <div className="m-auto animate-bounce">
              <svg
                width="11"
                height="16"
                viewBox="0 0 11 16"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M6.44253 0.692261L6.44253 13.6327L9.53082 10.5452C9.59512 10.4809 9.67146 10.4299 9.75547 10.3951C9.83948 10.3603 9.92952 10.3424 10.0205 10.3424C10.1114 10.3424 10.2014 10.3603 10.2854 10.3951C10.3694 10.4299 10.4458 10.4809 10.5101 10.5452C10.5744 10.6095 10.6254 10.6858 10.6602 10.7698C10.695 10.8538 10.7129 10.9439 10.7129 11.0348C10.7129 11.1258 10.695 11.2158 10.6602 11.2998C10.6254 11.3838 10.5744 11.4602 10.5101 11.5245L6.2399 15.7971C6.17561 15.8614 6.09928 15.9125 6.01527 15.9473C5.93125 15.9821 5.84121 16 5.75027 16C5.65933 16 5.56928 15.9821 5.48527 15.9473C5.40126 15.9125 5.32493 15.8614 5.26064 15.7971L0.99046 11.5269C0.926161 11.4626 0.875154 11.3863 0.840355 11.3023C0.805557 11.2183 0.787648 11.1282 0.787648 11.0373C0.787648 10.9464 0.805557 10.8563 0.840355 10.7723C0.875154 10.6883 0.926161 10.612 0.99046 10.5477C1.05476 10.4834 1.13109 10.4324 1.2151 10.3976C1.29911 10.3628 1.38915 10.3449 1.48008 10.3449C1.57102 10.3449 1.66106 10.3628 1.74507 10.3976C1.82908 10.4324 1.90542 10.4834 1.96971 10.5477L5.05801 13.6351L5.05801 0.692261C5.05801 0.508662 5.13094 0.332583 5.26077 0.202759C5.39059 0.0729345 5.56667 7.13383e-08 5.75027 6.87932e-08C5.93387 6.62481e-08 6.10995 0.0729345 6.23977 0.202759C6.3696 0.332583 6.44253 0.508662 6.44253 0.692261Z"
                  fill="white"
                />
              </svg>
            </div>
          </button>
        </div>
        <div className={`w-full xl:w-1/2 my-auto`}>
          <div className={`w-full xl:w-fit mr-auto`}>
            {heading && (
              <div className="flex flex-col mb-6">
                <RichText
                  className="font-canela-regular text-[32px] leading-[40px] 
                    sm:text-[48px] sm:leading-[56px] md:text-[60px] md:leading-[72px] 
                    lg:text-[72px] lg:leading-[90px] 2xl:text-[72px] 2xl:leading-[90px] w-full text-left text-white"
                  data={heading}
                />
                {user?.name && (
                  <p
                    className="font-canela-regular text-[32px] leading-[40px] 
                    sm:text-[48px] sm:leading-[56px] md:text-[60px] md:leading-[72px] 
                    lg:text-[72px] lg:leading-[90px] 2xl:text-[72px] 2xl:leading-[90px] w-full text-left text-white"
                  >
                    {user?.name}
                  </p>
                )}
              </div>
            )}
          </div>

          <div className={``}>
            {richText && (
              <RichText
                className={`font-calibre-regular text-[20px] text-left text-pretty  text-white`}
                data={richText}
                enableGutter={false}
              />
            )}
          </div>
          {!!links?.length && (
            <div className="w-fit mt-8">
              <button
                onClick={() => {
                  const target = document.querySelector(`.REF_${links[0]?.link.url}`)

                  if (target) {
                    target.classList.add('scroll-mt-20')
                    target.scrollIntoView({ behavior: 'smooth' })
                  }
                }}
                className={`${buttonVariants({
                  variant: 'linkOrange',
                  size: 'default',
                })} w-fit font-calibre-semibold uppercase`}
              >
                {links?.[0]?.link?.label ?? ''}
              </button>
            </div>
          )}
        </div>
        {props?.form ? (
          <div className="content_wrapper w-1/2 flex-col items-end hidden xl:flex">
            {typeof props.form === 'object' && 'id' in props.form && (
              <FormBlock
                key={'1'}
                form={props.form as unknown as FormType}
                id={String(props.form.id)}
                enableIntro={false}
                wrapperClassName="bg-[#E2DDD1] max-w-[540px] w-full rounded-[20px] xl:px-[80px] 2xl:px-[96px] py-[32px]"
                inputWrapperClassName="mb-4"
                buttonClassName="w-full"
                typeOfForm={'authForm'}
              />
            )}
          </div>
        ) : null}
      </div>
      <div className="select-none h-[100svh] absolute top-0 w-full">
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

      {props?.form ? (
        <div className="content_wrapper xl:hidden relative z-[10] mt-10 w-full REF_form">
          {typeof props.form === 'object' && 'id' in props.form && (
            <FormBlock
              key={'2'}
              form={props.form as unknown as FormType}
              id={String(props.form.id)}
              enableIntro={false}
              wrapperClassName="bg-[#E2DDD1] max-w-[540px] w-full rounded-[20px] px-4 py-8 mx-auto"
              inputWrapperClassName="mb-4"
              buttonClassName="w-full"
              typeOfForm={'authForm'}
            />
          )}
        </div>
      ) : null}
    </div>
  )
}
