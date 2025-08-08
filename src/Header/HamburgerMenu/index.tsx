import { useAppDispatch, useAppSelector } from '@/hooks/redux-hooks'
import { setOpenMenu } from '@/store/features/root'

export default function HamburgerButton({ isSticky }: { isSticky: boolean }) {
  const dispatch = useAppDispatch()

  const isOpen = useAppSelector((state) => state.root.openMenu)

  return (
    <button
      className={`rounded-full hover:opacity-90 transition-color duration-300 ease-in-out p-[11px] border-[1px] 
        ${isOpen ? `${isSticky ? ' border-primaryText' : ' border-white'}` : `bg-transparent ${isSticky ? 'border-primaryText' : 'border-white'} `}
        `}
      onClick={() => dispatch(setOpenMenu())}
      aria-label="Toggle menu"
    >
      <div className="flex flex-col justify-center items-center w-6 h-6 space-y-[4px] focus:outline-none">
        {/* Top bar */}
        <span
          className={`
          block h-0.5 w-full ${!isSticky ? '!bg-white' : '!bg-black'}
          transition-transform duration-300 ease-in-out
          ${isOpen ? 'translate-y-1.5 rotate-45' : 'translate-y-0 rotate-0'}
        `}
        />
        {/* Middle bar */}
        <span
          className={`
          block h-0.5 w-full max-w-[20px] ${!isSticky ? '!bg-white' : '!bg-black'}
          transition-opacity duration-300 ease-in-out
          ${isOpen ? 'opacity-0' : 'opacity-100'}
        `}
        />
        {/* Bottom bar */}
        <span
          className={`
          block h-0.5 w-full ${!isSticky ? '!bg-white' : '!bg-black'}
          transition-transform duration-300 ease-in-out
          ${isOpen ? '-translate-y-1.5 -rotate-45' : 'translate-y-0 rotate-0'}
        `}
        />
      </div>
    </button>
  )
}
