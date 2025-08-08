import { cn } from '@/utilities/ui'
import { Slot } from '@radix-ui/react-slot'
import { type VariantProps, cva } from 'class-variance-authority'
import * as React from 'react'

const buttonVariants = cva(
  'uppercase inline-flex items-center justify-center whitespace-nowrap rounded ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none',
  {
    defaultVariants: {
      size: 'default',
      variant: 'default',
    },
    variants: {
      size: {
        clear: '',
        default: 'h-[50px]',
        icon: 'h-10 w-10',
        lg: 'h-11 rounded px-8',
        sm: 'h-[32px]',
      },
      variant: {
        default: `bg-primaryYellow text-black rounded-[100px] px-10 border-[1px] border-primaryYellow hover:bg-[#e7ab01] tracking-[0.1em] h-[50px] font-calibre-semibold 
        text-[20px] `,
        destructive:
          'bg-primaryYellow text-black rounded-[100px] px-10 py-3 border-[1px] border-primaryYellow hover:bg-transparent tracking-[0.1em]',
        ghost:
          'bg-primaryYellow text-black rounded-[100px] px-[44px] py-[10px] border-[1px] border-primaryYellow hover:bg-transparent tracking-[0.1em] transition-color duration-300 ease-in-out',
        link: 'bg-primaryYellow text-black rounded-[100px] px-[44px] h-[50px] border-[1px] border-primaryYellow hover:bg-[#e7ab01] tracking-[0.1em] transition-color duration-300 ease-in-out font-calibre-semibold text-[20px]',
        paginationButton:
          'bg-primaryYellow text-black rounded-[100px] px-2 md:px-[44px] h-[50px] border-[1px] border-primaryYellow hover:bg-transparent tracking-[0.1em] transition-color duration-300 ease-in-out font-calibre-semibold !text-[20px] ',
        outline:
          'bg-primaryYellow text-black rounded-[100px] px-10 py-3 border-[1px] border-primaryYellow hover:bg-transparent tracking-[0.1em]',
        secondary:
          'bg-primaryYellow text-black rounded-[100px] px-10 py-3 border-[1px] border-primaryYellow hover:bg-transparent tracking-[0.1em]',
        headerLinkMenu: `bg-white text-black rounded-[100px] px-[44px] h-[50px] font-calibre-semibold !text-[20px] 
        border-[1px] border-primaryYellow hover:bg-primaryGreen tracking-[0.1em] transition-color duration-300 ease-in-out`,
        linkWhite:
          'bg-primaryYellow text-white rounded-[100px] px-[44px] h-[50px] border-[1px] border-primaryYellow hover:bg-transparent tracking-[0.1em] transition-color duration-300 ease-in-out  font-calibre-semibold !text-[20px] hover:!text-black',
        outLine:
          'bg-transparent text-white rounded-[100px] px-[44px] h-[50px] border-[1px] border-white hover:bg-white/30 tracking-[0.1em] transition-color duration-300 ease-in-out  font-calibre-semibold text-[20px]',
        outLineWhiteBg:
          'bg-transparent text-primaryBrown rounded-[100px] px-[44px] h-[50px] border-[1px] border-primaryBrown hover:bg-primaryBrown/10 tracking-[0.1em] transition-color duration-300 ease-in-out  font-calibre-semibold !text-[20px]',
        linkOrange: `bg-primaryOrange text-primaryText rounded-[100px] px-[44px] h-[50px] border-[1px] border-primaryOrange hover:bg-[#f08b67] tracking-[0.1em] transition-color duration-300 ease-in-out  font-calibre-semibold !text-[20px] hover:!text-black`,
        outLineWhiteBgSmall:
          'bg-transparent text-primaryBrown rounded-[100px] px-[20px] h-[32px] border-[1px] border-primaryBrown hover:bg-primaryBrown/10 tracking-[0.1em] transition-color duration-300 ease-in-out  font-calibre-semibold !text-[15px]',
      },
    },
  },
)

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean
  ref?: React.Ref<HTMLButtonElement>
}

const Button: React.FC<ButtonProps> = ({
  asChild = false,
  className,
  size,
  variant,
  ref,
  ...props
}) => {
  const Comp = asChild ? Slot : 'button'

  return <Comp className={cn(buttonVariants({ className, size, variant }))} ref={ref} {...props} />
}

export { Button, buttonVariants }
