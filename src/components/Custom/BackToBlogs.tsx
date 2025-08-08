'use client'

import { ArrowUp } from 'lucide-react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import React from 'react'

const BackToBlogs = () => {
  const pathname = usePathname()

  const itIsShowed = pathname.includes('blog') && !pathname.includes('page') && pathname !== '/blog'

  return (
    <div
      className={`${itIsShowed ? 'block' : 'hidden'} absolute top-[-60px] left-[24px] z-[10] [&_svg]:hover:translate-y-[-35px] md:[&_svg]:hover:translate-y-[-45px] [&_svg]:opacity-0
    [&_svg]:hover:opacity-100 [&_svg]:transition-[opacity,transform] [&_svg]:duration-300`}
    >
      <Link href={'/blog/page/1'} className="relative">
        <button
          className="bg-transparent text-black rounded-[100px] px-[32px] md:px-[60px] border-[1px]
         border-black hover:bg-black/20 tracking-[0.1em] transition-color duration-300 ease-in-out 
          font-calibre-semibold text-[20px] !h-[50px]"
        >
          BACK TO BLOGS
        </button>

        <div className="absolute top-[50%] translate-y-[-50%] left-[70%]">
          <div className="rotate-[90deg]">
            <ArrowUp />
          </div>
        </div>
      </Link>
    </div>
  )
}

export default BackToBlogs
