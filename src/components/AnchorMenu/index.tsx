'use client'
import { ArrowUpIcon } from '@/icons/iconsGeneral'
import { setIsPropertyPage } from '@/store/features/root'
import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { useDispatch } from 'react-redux'

type SectionInfo = { key: string; label: string; el: HTMLElement }
const AnchorMenu = () => {
  const menuRef = useRef<HTMLDivElement>(null)
  const [isAtTop, setIsAtTop] = useState(false)
  const [sections, setSections] = useState<SectionInfo[]>([])
  const dispatch = useDispatch()

  const anchorLinks = sections.map(({ key, label, el }) => (
    <button
      className="font-canela-medium text-[18px] leading-[18px] h-full text-nowrap text-primaryText hover:underline"
      key={key}
      onClick={() => {
        el.classList.add('scroll-mt-[95px]')
        el.scrollIntoView({ behavior: 'smooth' })
        // console.log('click', el)
      }}
    >
      {label}
    </button>
  ))

  // ⬇️  Nothing in here changes on re‑render, so empty dep‑array is fine
  useEffect(() => {
    const menu = menuRef.current
    if (!menu) return

    // 1. Create a 0‑px “marker” right before the menu
    const sentinel = document.createElement('div')
    sentinel.style.height = '0px'
    menu.parentElement!.insertBefore(sentinel, menu)

    // 2. Observe when that marker leaves / re‑enters the viewport
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry) return
        // When the sentinel is OUT of view, the menu has reached top‑0
        setIsAtTop(!entry.isIntersecting)
      },
      { threshold: 0 }, // fire as soon as 1 px crosses
    )

    io.observe(sentinel)

    // 3. House‑keeping on unmount
    return () => {
      io.disconnect()
      sentinel.remove()
    }
  }, [])

  useLayoutEffect(() => {
    const sectionElements = Array.from(document.querySelectorAll<HTMLElement>('.anchor_section'))

    const data = sectionElements
      .map((sectionElement) => ({
        key: sectionElement.dataset.anchor ?? '',
        label: sectionElement.dataset.label ?? '',
        el: sectionElement,
      }))
      .filter((s) => s.key && s.label) // skip ones that forgot the attrs

    setSections(data)
  }, [])

  useEffect(() => {
    dispatch(setIsPropertyPage(true))

    return () => {
      dispatch(setIsPropertyPage(false))
    }
  }, [])

  return (
    <div>
      <div
        ref={menuRef}
        className={`${isAtTop ? 'fixed z-[110]' : 'relative'} top-0 left-0 right-0  flex items-center transition-all
        ${isAtTop ? 'border-t-0 ' : 'border-t-[2px]'}
        border-b-[2px] border-[#C1AE9D] h-[90px] bg-[#fdf8f5]`}
      >
        <div
          className={`content_wrapper h-full flex hide_scroll_bar overflow-x-scroll items-center justify-between ${isAtTop ? 'pr-[5px]' : ''}`}
        >
          <div
            className={`flex xl:flex-1 w-fit  xl:w-full h-full gap-[20px] ${isAtTop ? 'justify-start ' : 'justify-center'}`}
          >
            {anchorLinks}
          </div>
          {isAtTop && (
            <button
              className="hidden lg:flex size-[52px] aspect-square justify-center items-center z-[3] bg-primaryYellow rounded-[16px] rotate-[45deg]"
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            >
              <div className="rotate-[-45deg]">
                <ArrowUpIcon />
              </div>
            </button>
          )}
        </div>
      </div>
    </div>
  )
}

export default AnchorMenu
