'use client'
import Link from 'next/link'
import React, { useEffect, useState } from 'react'

import type { Header } from '@/payload-types'

import { Logo } from '@/components/Logo/Logo'
import { HeaderNav } from './Nav'
import { useAppDispatch, useAppSelector } from '@/hooks/redux-hooks'
import HamburgerButton from './HamburgerMenu'
import BookingBar from '@/components/Booking/BookingBar'
import { buttonVariants } from '@/components/ui/button'
import { setHeaderBookingBarActive, setOpenDropdown } from '@/store/features/bookingBar'
import { usePathname, useRouter } from 'next/navigation'
import { generateHref, LinkObject } from '@/utilities/generateHref'
import { authClient } from 'lib/auth-client'
import { setRootSticky, setUser } from '@/store/features/root'
import MobileMiniBar from '@/components/Booking/MobileMiniBar'
import LogoBlack from '@/components/Custom/LogoBlack'

interface HeaderClientProps {
  data: Header
}

export const HeaderClient: React.FC<HeaderClientProps> = ({ data }) => {
  const dispatch = useAppDispatch()
  const rootSticky = useAppSelector((state) => state.root.rootSticky)
  const [isDropdownOpen, setIsDropdownOpen] = useState(false)
  const router = useRouter()

  const isBookingBarActive = useAppSelector((state) => state.bookingBar.headerBookingBarActive)
  const isSearchResultsPage = usePathname().includes('search-results')
  const isPropertyPage = useAppSelector((state) => state.root.isPropertyPage)

  const user = useAppSelector((state) => state.root.user)

  const [isSticky, setItsSticky] = useState(false)
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 0) {
        setItsSticky(true)
        if (!rootSticky) dispatch(setRootSticky(true))
      } else {
        setItsSticky(false)
        if (rootSticky) dispatch(setRootSticky(false))
      }
    }
    window.addEventListener('scroll', handleScroll)
    return () => {
      window.removeEventListener('scroll', handleScroll)
    }
  }, [dispatch])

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

  return (
    <>
      <header
        className={`w-full z-[99] fixed top-0 left-0 right-0 flex transition-colors duration-500 ease-linear ${
          isSticky ? 'bg-[#fdf8f5]' : 'bg-transparent'
        } ${isSearchResultsPage && 'md:border-b-[1px] md:border-primaryCream'}
        ${isSticky && isSearchResultsPage ? 'opacity-0 pointer-events-none md:opacity-100 md:pointer-events-auto' : 'opacity-100'}
        `}
      >
        <div
          className={`absolute left-0 right-0 w-full z-[50] top-0 flex items-center
            ${isBookingBarActive ? 'translate-y-[calc(0%+7.5px)]' : 'translate-y-[-100%] overflow-hidden'} transition-transform duration-300 ease-in-out`}
        >
          <BookingBar isSticky={isSticky} />
        </div>
        {isSearchResultsPage ? (
          <div
            className={`w-full py-5 flex justify-between content_wrapper mx-auto items-center
              ${isBookingBarActive ? 'opacity-0' : 'opacity-100'} transition-opacity duration-300 ease-in-out`}
          >
            <Link href="/">
              <Logo
                loading="eager"
                priority="high"
                isSticky={isSearchResultsPage ? true : isSticky}
              />
            </Link>

            <div className="max-w-[700px] xl:max-w-[881px] w-full hidden md:block">
              <BookingBar isSticky={isSticky} isSearchResultsPage={true} />
            </div>

            <div className="flex items-center gap-3 relative">
              {!!user ? (
                <button
                  className={`transition-color w-[50px] aspect-square rounded-full flex items-center justify-center border-[1px] duration-300 ease-in-out  font-calibre-semibold !text-[20px] ${isSticky ? 'bg-transparent text-primaryBrown border-primaryBrown' : 'bg-transparent text-primaryText border-primaryText'}`}
                  onClick={() => {
                    setIsDropdownOpen(!isDropdownOpen)
                  }}
                >
                  {!!user ? (
                    <p>{`${user.name[0]}`}</p>
                  ) : (
                    <div>
                      <svg
                        width="24"
                        height="24"
                        viewBox="0 0 24 24"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                      >
                        <path
                          d="M15.75 7.5C15.75 6.17188 15.0078 4.96094 13.875 4.25781C12.7031 3.59375 11.2578 3.59375 10.125 4.25781C8.95312 4.96094 8.25 6.17188 8.25 7.5C8.25 8.86719 8.95312 10.0781 10.125 10.7812C11.2578 11.4453 12.7031 11.4453 13.875 10.7812C15.0078 10.0781 15.75 8.86719 15.75 7.5ZM7 7.5C7 5.74219 7.9375 4.10156 9.5 3.20312C11.0234 2.30469 12.9375 2.30469 14.5 3.20312C16.0234 4.10156 17 5.74219 17 7.5C17 9.29688 16.0234 10.9375 14.5 11.8359C12.9375 12.7344 11.0234 12.7344 9.5 11.8359C7.9375 10.9375 7 9.29688 7 7.5ZM4.5 21.25H19.5C19.4219 18.1641 16.8828 15.625 13.7578 15.625H10.2031C7.07812 15.625 4.53906 18.1641 4.5 21.25ZM3.25 21.3672C3.25 17.5 6.33594 14.375 10.2031 14.375H13.7578C17.625 14.375 20.75 17.5 20.75 21.3672C20.75 21.9922 20.2031 22.5 19.5781 22.5H4.38281C3.75781 22.5 3.25 21.9922 3.25 21.3672Z"
                          fill="#43382F"
                        />
                      </svg>
                    </div>
                  )}
                </button>
              ) : (
                <button
                  className={`transition-color w-[50px] aspect-square rounded-full flex items-center justify-center border-[1px] duration-300 ease-in-out  font-calibre-semibold !text-[20px] ${isSticky ? 'bg-transparent text-primaryBrown border-primaryBrown' : 'bg-transparent text-primaryText border-primaryText'}`}
                  onClick={() => {
                    router.push('/login')
                  }}
                >
                  <svg
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      d="M15.75 7.5C15.75 6.17188 15.0078 4.96094 13.875 4.25781C12.7031 3.59375 11.2578 3.59375 10.125 4.25781C8.95312 4.96094 8.25 6.17188 8.25 7.5C8.25 8.86719 8.95312 10.0781 10.125 10.7812C11.2578 11.4453 12.7031 11.4453 13.875 10.7812C15.0078 10.0781 15.75 8.86719 15.75 7.5ZM7 7.5C7 5.74219 7.9375 4.10156 9.5 3.20312C11.0234 2.30469 12.9375 2.30469 14.5 3.20312C16.0234 4.10156 17 5.74219 17 7.5C17 9.29688 16.0234 10.9375 14.5 11.8359C12.9375 12.7344 11.0234 12.7344 9.5 11.8359C7.9375 10.9375 7 9.29688 7 7.5ZM4.5 21.25H19.5C19.4219 18.1641 16.8828 15.625 13.7578 15.625H10.2031C7.07812 15.625 4.53906 18.1641 4.5 21.25ZM3.25 21.3672C3.25 17.5 6.33594 14.375 10.2031 14.375H13.7578C17.625 14.375 20.75 17.5 20.75 21.3672C20.75 21.9922 20.2031 22.5 19.5781 22.5H4.38281C3.75781 22.5 3.25 21.9922 3.25 21.3672Z"
                      fill="#43382F"
                    />
                  </svg>
                </button>
              )}

              <HamburgerButton isSticky={isSearchResultsPage ? true : isSticky} />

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
            </div>
          </div>
        ) : (
          <div
            className={`py-5 flex justify-between content_wrapper items-center
              ${isBookingBarActive ? 'opacity-0' : 'opacity-100'} transition-opacity duration-300 ease-in-out`}
          >
            <Link href="/">
              {isPropertyPage ? (
                <LogoBlack />
              ) : (
                <Logo loading="eager" priority="high" isSticky={isSticky} />
              )}
            </Link>

            <div className="flex items-center gap-3">
              <HeaderNav data={data} isSticky={isPropertyPage ? true : isSticky} />
              <HamburgerButton isSticky={isPropertyPage ? true : isSticky} />
            </div>
          </div>
        )}
      </header>

      {!isSearchResultsPage && !isPropertyPage && (
        <div
          className={`fixed md:hidden z-[50] bottom-0 left-0 right-0 bg-primaryYellow ${isSticky ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'}
        transition-opacity duration-500 ease-in-out
        `}
        >
          <button
            className={`w-full ${buttonVariants({ variant: 'link', size: 'default' })}`}
            onClick={() => {
              dispatch(setOpenDropdown('location'))
              dispatch(setHeaderBookingBarActive(true))
            }}
          >
            CHECK AVAILABILITY
          </button>
        </div>
      )}

      {!!isSearchResultsPage && (
        <div
          className={`md:hidden fixed top-[90px] left-0 right-0 z-[3] transition-transform duration-300 ease-in-out ${
            isSticky && 'translate-y-[calc(-100%-24px)]'
          }`}
        >
          <MobileMiniBar />
        </div>
      )}
    </>
  )
}
