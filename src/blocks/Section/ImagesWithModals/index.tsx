'use client'

import { GenericImage } from '@/components/Generic'
import { CMSLink } from '@/components/Link'
import RichText from '@/components/RichText'
import { Media, SectionBlock } from '@/payload-types'
import React, { useLayoutEffect } from 'react'

export const ImageWithModals: React.FC<SectionBlock> = (props) => {
  const [activeModal, setActiveModal] = React.useState(0)

  const selectorsContent = ['', '', ''].map((_, i) => {
    return (
      <div
        key={`${i}-selector`}
        className={`w-[9px] aspect-square rotate-45 border-[1px] transition-colors duration-300 ease-in-out ${activeModal === i ? 'border-white' : 'border-white/50'}`}
      ></div>
    )
  })

  useLayoutEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!!entry && entry.isIntersecting && entry.target.id) {
          const id = +entry.target.id

          setActiveModal(id)
        }
      },
      {
        root: null,
        threshold: 0.8,
      },
    )

    const elements = document.querySelectorAll('.REF_OBSERVE_ME')

    elements.forEach((element) => {
      observer.observe(element)
    })
  }, [])

  const componentContent = props?.media?.map((component, i) => {
    const file = component?.file as Media

    return (
      <li
        key={component?.id}
        id={i.toString()}
        className="w-full REF_OBSERVE_ME translate-x-[-3px]"
        onClick={() => setActiveModal(i)}
      >
        {file?.url && (
          <GenericImage
            src={file?.url || ''}
            alt={file?.alt || ''}
            fill={true}
            wrapperClassName="w-full h-full overflow-hidden mb-10 relative min-h-[880px] aspect-[8.5/7] rounded-[12px] hidden xl:block"
            imageClassName="w-full h-full object-cover"
            sizes="(max-width: 768px) 100vw (max-width: 1200px) 50vw"
            observe={true}
          />
        )}
      </li>
    )
  })

  const mobileComponentsContent = props?.components?.map((component, i) => {
    const file = props?.media?.[i]?.file as Media

    return (
      <div className="flex flex-col w-full py-6" key={component?.id}>
        {file?.url && (
          <GenericImage
            src={file?.url || ''}
            alt={file?.alt || ''}
            fill={true}
            wrapperClassName="w-full h-full overflow-hidden mb-10 relative aspect-[5/4] rounded-[12px]"
            imageClassName="w-full h-full object-cover"
            sizes="(max-width: 768px) 100vw (max-width: 1200px) 50vw"
            observe={true}
          />
        )}

        <div className="w-full px-6">
          {component?.heading && (
            <div className="w-full">
              <RichText
                className="font-canela-medium text-[24px] text-primaryText landscape:text-left portrait:text-center"
                data={component?.heading}
                enableGutter={false}
              />
            </div>
          )}

          {component?.description && (
            <div className="w-full mb-6">
              <RichText
                className="font-calibre-regular text-[18px] text-primaryText/80 text-left mt-6 [&_a]:text-blue-500 landscape:text-left portrait:text-center"
                data={component?.description}
                enableGutter={false}
              />
            </div>
          )}

          <div className="mt-auto">
            {!!component?.links?.length && (
              <ul className="flex justify-center">
                {component?.links.map(({ link }, i) => {
                  return (
                    <li key={link.url}>
                      <CMSLink {...link} appearance="link" />
                    </li>
                  )
                })}
              </ul>
            )}
          </div>
        </div>
      </div>
    )
  })

  const extraClassRef = props?.anchorLinkID ? `REF_${props.anchorLinkID}` : ''

  return (
    <section
      id={props.id as string}
      className={`${extraClassRef} py-[40px] xl:py-[80px] w-full flex flex-col observe-me`}
    >
      <div className="mx-auto mb-6">
        {props?.heading && (
          <div className="text-center mx-auto">
            <RichText
              data={props?.heading}
              className="font-canela-regular text-[24px] lg:text-[48px] text-[#43382f]"
            />
          </div>
        )}

        {props?.description && (
          <div className="text-center mx-auto max-w-[90%] md:max-w-[unset]">
            <RichText
              data={props?.description}
              className="font-calibre-regular text-[26px] leading-[120%] xl:leading-[150%] text-[#43382F]/80 text-balance mt-6 xl:mt-10 mb-10 xl:mb-[unset]"
            />
          </div>
        )}
      </div>

      <div className="w-full content_wrapper flex relative xl:min-h-[2720px]">
        <div className="hidden top-0 left-0 w-full z-[4] max-w-[550px] rounded-[12px] h-[880px] sticky xl:flex">
          <article className="m-auto w-full flex flex-col bg-primaryCardGreen pb-8 pt-10 px-[56px] rounded-[12px] min-h-[442px] ">
            {props?.components?.[activeModal]?.heading && (
              <div className="w-full">
                <RichText
                  className="font-canela-medium text-[48px] text-white text-left"
                  data={props?.components?.[activeModal]?.heading}
                  enableGutter={false}
                />
              </div>
            )}

            {props?.components?.[activeModal]?.description && (
              <div className="w-full">
                <RichText
                  className="font-calibre-regular text-[18px] text-white text-left mt-6 [&_a]:text-blue-500"
                  data={props?.components?.[activeModal]?.description}
                  enableGutter={false}
                />
              </div>
            )}

            <div className="mt-8">
              {!!props?.components?.[activeModal]?.links?.length && (
                <ul className="">
                  {props?.components?.[activeModal]?.links.map(({ link }, i) => {
                    return (
                      <li key={link.url}>
                        <CMSLink {...link} appearance="linkWhite" />
                      </li>
                    )
                  })}
                </ul>
              )}
            </div>
            <div className="w-fit flex justify-center items-center gap-2 mt-auto">{selectorsContent}</div>
          </article>
        </div>
        <ul className="ml-auto hidden flex-col gap-10 absolute top-0 right-0 xl:flex">
          {componentContent}
        </ul>
        <ul className="w-full flex-col gap-10 xl:hidden">{mobileComponentsContent}</ul>
      </div>
    </section>
  )
}
