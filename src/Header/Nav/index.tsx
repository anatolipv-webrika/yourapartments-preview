'use client'

import React, { useEffect, useState } from 'react'

import type { Header as HeaderType } from '@/payload-types'

import { CMSLink } from '@/components/Link'
import { useAppDispatch, useAppSelector } from '@/hooks/redux-hooks'
import { Button } from '@payloadcms/ui'
import { buttonVariants } from '@/components/ui/button'
import Link from 'next/link'
import { generateHref, LinkObject } from '@/utilities/generateHref'
import { authClient } from 'lib/auth-client'
import { setUser } from '@/store/features/root'
import { useRouter } from 'next/navigation'
import { setHeaderBookingBarActive } from '@/store/features/bookingBar'

export const HeaderNav = ({ data, isSticky }: { data: HeaderType; isSticky: boolean }) => {
  const [hydrated, setHydrated] = useState(false)

  const dispatch = useAppDispatch()
  const router = useRouter()
  const [isDropdownOpen, setIsDropdownOpen] = useState(false)
  const user = useAppSelector((state) => state.root.user)
  const navItems = data?.navItems || []

  const isMenuOpen = useAppSelector((state) => state.root.openMenu)

  useEffect(() => {
    setHydrated(true)
  }, [])

  const navContent = navItems.map(({ link }, i) => {
    if (i < 1) {
      return (
        <div className="hidden md:block" key={i}>
          <Button
            onClick={() => {
              dispatch(setHeaderBookingBarActive(true))
            }}
            className={buttonVariants({
              size: 'default',
              variant: `${!isMenuOpen ? 'link' : 'headerLinkMenu'}`,
            })}
          >
            {link?.label}
          </Button>
        </div>
      )
    } else {
      if (user) {
        return (
          <React.Fragment key={i}>
            <button
              className={`md:hidden transition-color w-[50px] aspect-square rounded-full flex items-center justify-center border-[1px] duration-300 ease-in-out  font-calibre-semibold !text-[20px] ${isSticky ? 'bg-transparent text-primaryBrown border-primaryBrown' : 'bg-transparent text-white border-white'}`}
              onClick={() => {
                setIsDropdownOpen(!isDropdownOpen)
              }}
            >
              <p className="md:hidden">{`${user.name[0]}`}</p>
            </button>

            <div className="hidden md:block">
              <Button
                key={i}
                onClick={() => {
                  setIsDropdownOpen(!isDropdownOpen)
                }}
                className={buttonVariants({
                  size: 'default',
                  variant: isSticky ? 'outLineWhiteBg' : 'outLine',
                })}
              >
                <p className="hidden md:block">{`Hi, ${user.name}`}</p>
              </Button>
            </div>
          </React.Fragment>
        )
      } else {
        return (
          <React.Fragment key={i}>
            <button
              className={`md:hidden ${isSticky ? '[&>svg>path]:fill-primaryText [&>svg>rect]:stroke-primaryText' : ''}`}
            >
              <svg
                width="50"
                height="50"
                viewBox="0 0 49 48"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <rect x="1" y="0.5" width="47" height="47" rx="23.5" stroke="white" />
                <path
                  d="M28.25 19.5C28.25 18.1719 27.5078 16.9609 26.375 16.2578C25.2031 15.5938 23.7578 15.5938 22.625 16.2578C21.4531 16.9609 20.75 18.1719 20.75 19.5C20.75 20.8672 21.4531 22.0781 22.625 22.7812C23.7578 23.4453 25.2031 23.4453 26.375 22.7812C27.5078 22.0781 28.25 20.8672 28.25 19.5ZM19.5 19.5C19.5 17.7422 20.4375 16.1016 22 15.2031C23.5234 14.3047 25.4375 14.3047 27 15.2031C28.5234 16.1016 29.5 17.7422 29.5 19.5C29.5 21.2969 28.5234 22.9375 27 23.8359C25.4375 24.7344 23.5234 24.7344 22 23.8359C20.4375 22.9375 19.5 21.2969 19.5 19.5ZM17 33.25H32C31.9219 30.1641 29.3828 27.625 26.2578 27.625H22.7031C19.5781 27.625 17.0391 30.1641 17 33.25ZM15.75 33.3672C15.75 29.5 18.8359 26.375 22.7031 26.375H26.2578C30.125 26.375 33.25 29.5 33.25 33.3672C33.25 33.9922 32.7031 34.5 32.0781 34.5H16.8828C16.2578 34.5 15.75 33.9922 15.75 33.3672Z"
                  fill="white"
                />
              </svg>
            </button>
            <div className="hidden md:block">
              <CMSLink key={i} {...link} appearance={isSticky ? 'outLineWhiteBg' : 'outLine'} />
            </div>
          </React.Fragment>
        )
      }
    }
  })

  const userNav = data?.userItems?.map((item) => {
    return (
      <Link key={item?.id} href={generateHref(item as LinkObject)}>
        <button
          className="w-full bg-white hover:bg-[#edeceb] font-calibre-regular px-4 text-[22px] text-left h-[50px]  text-primaryText"
          onClick={() => {
            setIsDropdownOpen(false)
          }}
        >
          {item?.link?.label}
        </button>
      </Link>
    )
  })

  const handleLogout = async () => {
    await authClient.signOut({
      fetchOptions: {
        onSuccess: () => {
          console.log('SUCCESS FOR LOG OUT')
          dispatch(setUser(null))
          router.push('/')
        },
      },
    })
  }

  if (!hydrated) return null

  return (
    <nav className="flex gap-3 items-center relative">
      {navContent}

      {isDropdownOpen && (
        <div className="absolute bottom-0 right-[-56px] md:right-0 bg-white rounded-[8px] flex flex-col w-[250px] translate-y-[110%] py-4">
          <div className="flex flex-col gap-2">
            {userNav}
            <button
              className="w-full bg-white hover:bg-[#edeceb] font-calibre-regular px-4 text-[22px] text-left h-[50px]  text-primaryText"
              onClick={() => {
                handleLogout()
                setIsDropdownOpen(false)
              }}
            >
              Log out
            </button>
          </div>
        </div>
      )}
    </nav>
  )
}
