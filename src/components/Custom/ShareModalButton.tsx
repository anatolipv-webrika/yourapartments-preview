'use client'

import {
  CloseModalIcon,
  CopyIcon,
  EmailIcon,
  EmbedShareIcon,
  FacebookIcon,
  LinkedInIcon,
  MessageIcon,
  MessengerIcon,
  ShareIcon,
  WhatsAppIcon,
  XIcon,
} from '@/icons/iconsGeneral2'
import React, { useEffect, useState } from 'react'
import { buttonVariants } from '../ui/button'

const ShareModalButton = () => {
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [shareURL, setShareURL] = useState<string>('')
  const [showCopySuccess, setShowCopySuccess] = useState(false)
  const isBrowser = typeof window !== 'undefined'

  const openModal = () => {
    setIsModalOpen(true)
  }

  const closeModal = () => {
    setIsModalOpen(false)
  }
  function copyToClipboard() {
    navigator.clipboard.writeText(shareURL)
    showCopyToClipboardSuccess()
  }
  function showCopyToClipboardSuccess() {
    setShowCopySuccess(true)
    setTimeout(() => {
      setShowCopySuccess(false)
    }, 1000)
  }

  // const iconsMapper = {
  //   email: <EmailIcon styleClass="size-[32px]" />,
  //   embed: <EmbedShareIcon styleClass="size-[32px]" />,
  //   whatsapp: <WhatsAppIcon styleClass="size-[32px]" />,
  //   messenger: <MessengerIcon styleClass="size-[32px]" />,
  //   facebook: <FacebookIcon styleClass="size-[32px]" />,
  //   message: <MessageIcon styleClass="size-[32px]" />,
  //   x: <XIcon styleClass="size-[32px]" />,
  //   linkedIn: <LinkedInIcon styleClass="size-[32px]" />,
  // }

  useEffect(() => {
    if (isModalOpen) {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = ''
    }
  }, [isModalOpen])

  useEffect(() => {
    if (isBrowser) setShareURL(window.location.href)
  }, [])
  return (
    <>
      <button
        onClick={openModal}
        className="absolute top-[16px] right-[15px] xl:top-[unset] xl:right-[unset] xl:relative flex xl:h-[32px] items-center justify-center gap-[8px] font-calibre-semibold text-[15px] leading-[100%] tracking-[1.5px] text-primaryText border bg-primaryText/80 xl:bg-white border-primaryText rounded-full p-[8px] xl:pr-[25px] xl:pl-[20px]"
      >
        <div className="block xl:hidden">
          <ShareIcon color="white" styleClass="size-[24px]" />
        </div>

        <div className="hidden xl:block">
          <ShareIcon styleClass="size-[24px] xl:size-[20px]" />
        </div>

        <p className="hidden xl:block">SHARE</p>
      </button>

      <div
        onClick={closeModal}
        className={`fixed inset-0 flex justify-center xl:py-[64px] items-end xl:items-center bg-[#000000CC] z-[120] transition-[opacity,transform] duration-700 ease-in-out ${
          isModalOpen
            ? 'opacity-100 translate-y-[0] xl:translate-y-[unset] xl:translate-x-[0]'
            : 'pointer-events-none opacity-0 translate-y-[100%] xl:translate-y-[unset] xl:translate-x-[100%]'
        }`}
      >
        {/* modal */}
        <div
          onClick={(e) => e.stopPropagation()}
          className="w-full xl:w-[650px] h-fit bg-primaryWhite rounded-t-[16px] xl:rounded-[16px] pb-[32px]"
        >
          {/* modal heading */}
          <div className="w-full py-[16px] border-b-[#B4AAA1] border-b  text-center relative">
            <h3 className="font-canela-regular text-[20px] leading-[24px] xl:text-[30px] xl:leading-[42px] text-primaryText">
              Share this apartment
            </h3>

            <button
              onClick={closeModal}
              className="absolute top-[15px] right-[22px]  xl:top-[25px] xl:right-[28px] rounded-full p-[4px] "
            >
              <CloseModalIcon styleClass="size-[20px] xl:size-[24px]" />
            </button>
          </div>

          {/* modal content */}
          <div className="w-full max-h-[calc(100%-128px)] flex flex-col gap-[32px] pt-[32px] xl:py-[32px] px-[24px] overflow-y-scroll hide_scroll_bar ">
            {/* share buttons */}
            <ul className=" grid grid-cols-4 gap-y-[32px]">
              {/* email */}
              <li className="flex flex-col gap-[16px] items-center justify-center">
                <button className="size-[48px] rounded-full border border-primaryText flex items-center justify-center p-[12px]">
                  <EmailIcon styleClass="size-[20px]" />
                </button>
                <p className="font-calibre-regular text-[18px] leading-[27px] text-primaryText">
                  Email
                </p>
              </li>

              {/* embed */}
              <li className="flex flex-col gap-[16px] items-center justify-center">
                <button className="size-[48px] rounded-full border border-primaryText flex items-center justify-center p-[12px]">
                  <EmbedShareIcon styleClass="size-[20px]" />
                </button>
                <p className="font-calibre-regular text-[18px] leading-[27px] text-primaryText">
                  Embed
                </p>
              </li>

              {/* whatsapp */}
              <li className="flex flex-col gap-[16px] items-center justify-center">
                <button className="size-[48px] rounded-full border border-primaryText flex items-center justify-center p-[12px]">
                  <WhatsAppIcon styleClass="size-[20px]" />
                </button>
                <p className="font-calibre-regular text-[18px] leading-[27px] text-primaryText">
                  Whatsapp
                </p>
              </li>

              {/* messenger */}
              <li className="flex flex-col gap-[16px] items-center justify-center">
                <button className="size-[48px] rounded-full border border-primaryText flex items-center justify-center p-[12px]">
                  <MessengerIcon styleClass="size-[20px]" />
                </button>
                <p className="font-calibre-regular text-[18px] leading-[27px] text-primaryText">
                  Messenger
                </p>
              </li>

              {/* facebook */}
              <li className="flex flex-col gap-[16px] items-center justify-center">
                <button className="size-[48px] rounded-full border border-primaryText flex items-center justify-center p-[12px]">
                  <FacebookIcon styleClass="size-[20px]" />
                </button>
                <p className="font-calibre-regular text-[18px] leading-[27px] text-primaryText">
                  Facebook
                </p>
              </li>

              {/* Message */}
              <li className="flex flex-col gap-[16px] items-center justify-center">
                <button className="size-[48px] rounded-full border border-primaryText flex items-center justify-center p-[12px]">
                  <MessageIcon styleClass="size-[20px]" />
                </button>
                <p className="font-calibre-regular text-[18px] leading-[27px] text-primaryText">
                  Message
                </p>
              </li>

              {/* X */}
              <li className="flex flex-col gap-[16px] items-center justify-center">
                <button className="size-[48px] rounded-full border border-primaryText flex items-center justify-center p-[12px]">
                  <XIcon styleClass="size-[20px]" />
                </button>
                <p className="font-calibre-regular text-[18px] leading-[27px] text-primaryText">
                  X
                </p>
              </li>

              {/* linkedin */}
              <li className="flex flex-col gap-[16px] items-center justify-center">
                <button className="size-[48px] rounded-full border border-primaryText flex items-center justify-center p-[12px]">
                  <LinkedInIcon styleClass="size-[20px]" />
                </button>
                <p className="font-calibre-regular text-[18px] leading-[27px] text-primaryText">
                  LinkedIn
                </p>
              </li>
            </ul>

            {/* share link */}
            <div className="flex items-center justify-between gap-[16px]">
              <p className="hidden xl:block font-calibre-regular text-[16px] select-all leading-[100%] text-primaryText line-clamp-1 truncate">
                {shareURL}
              </p>

              <div className="relative w-full">
                <button
                  onClick={copyToClipboard}
                  className={`hidden xl:block !px-[25px] !h-[32px] !text-[15px] ${buttonVariants({ variant: 'default', size: 'sm' })}`}
                >
                  COPY LINK
                </button>

                <button
                  onClick={copyToClipboard}
                  className={` xl:hidden w-full flex items-center justify-center gap-[8px] leading-[20px] !tracking-[2px] ${buttonVariants({ variant: 'outLineWhiteBg', size: 'sm' })}`}
                >
                  <CopyIcon styleClass="size-[20px]" />
                  <p>COPY LINK</p>
                </button>

                {showCopySuccess && (
                  <p className="absolute rounded-[8px] top-0 translate-y-[calc(-100%-5px)] left-[50%] translate-x-[-50%] bg-primaryYellow p-[5] font-calibre-regular text-[16px] leading-[100%] text-primaryText">
                    Copied
                  </p>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}

export default ShareModalButton
