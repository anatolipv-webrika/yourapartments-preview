import { ChevronProps, DayPicker } from 'react-day-picker'
import 'react-day-picker/dist/style.css'
import { DatePickerProps } from './types'
import dayjs from 'dayjs'
import { useEffect, useState } from 'react'
import { useAppDispatch, useAppSelector } from '@/hooks/redux-hooks'
import { setCalendar } from '@/store/features/bookingBar'

export const NextArrow = () => (
  <div className="p-2 mr-10">
    <svg width="32" height="32" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path
        d="M11.0928 2.53223C13.8028 -0.177785 18.1972 -0.177786 20.9072 2.53223L29.4678 11.0928C32.1778 13.8028 32.1778 18.1972 29.4678 20.9072L20.9072 29.4678C18.1972 32.1778 13.8028 32.1778 11.0928 29.4678L2.53223 20.9072C-0.177786 18.1972 -0.177785 13.8028 2.53223 11.0928L11.0928 2.53223Z"
        stroke="#43382F"
      />
      <g clipPath="url(#clip0_16110_3877)">
        <path
          d="M9.61269 15.4419H20.0434L17.5547 12.9526C17.5029 12.9007 17.4617 12.8392 17.4337 12.7715C17.4056 12.7038 17.3912 12.6312 17.3912 12.5579C17.3912 12.4846 17.4056 12.412 17.4337 12.3443C17.4617 12.2766 17.5029 12.2151 17.5547 12.1632C17.6065 12.1114 17.668 12.0703 17.7358 12.0422C17.8035 12.0142 17.8761 11.9998 17.9494 11.9998C18.0226 11.9998 18.0952 12.0142 18.1629 12.0422C18.2307 12.0703 18.2922 12.1114 18.344 12.1632L21.788 15.6052C21.8399 15.657 21.881 15.7186 21.9091 15.7863C21.9371 15.854 21.9516 15.9266 21.9516 15.9999C21.9516 16.0732 21.9371 16.1458 21.9091 16.2135C21.881 16.2812 21.8399 16.3427 21.788 16.3946L18.346 19.8366C18.2942 19.8884 18.2327 19.9295 18.1649 19.9576C18.0972 19.9856 18.0246 20 17.9514 20C17.8781 20 17.8055 19.9856 17.7378 19.9576C17.67 19.9295 17.6085 19.8884 17.5567 19.8366C17.5049 19.7847 17.4637 19.7232 17.4357 19.6555C17.4076 19.5878 17.3932 19.5152 17.3932 19.4419C17.3932 19.3686 17.4076 19.296 17.4357 19.2283C17.4637 19.1606 17.5049 19.0991 17.5567 19.0472L20.0454 16.5579H9.61269C9.4647 16.5579 9.32277 16.4991 9.21812 16.3945C9.11348 16.2898 9.05469 16.1479 9.05469 15.9999C9.05469 15.8519 9.11348 15.71 9.21812 15.6053C9.32277 15.5007 9.4647 15.4419 9.61269 15.4419Z"
          fill="#43382F"
        />
      </g>
      <defs>
        <clipPath id="clip0_16110_3877">
          <rect width="12.894" height="8" fill="white" transform="translate(9.05469 12)" />
        </clipPath>
      </defs>
    </svg>
  </div>
)

export const PrevArrow = () => (
  <div className="p-2 ml-10 rotate-[180deg]">
    <svg width="32" height="32" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path
        d="M11.0928 2.53223C13.8028 -0.177785 18.1972 -0.177786 20.9072 2.53223L29.4678 11.0928C32.1778 13.8028 32.1778 18.1972 29.4678 20.9072L20.9072 29.4678C18.1972 32.1778 13.8028 32.1778 11.0928 29.4678L2.53223 20.9072C-0.177786 18.1972 -0.177785 13.8028 2.53223 11.0928L11.0928 2.53223Z"
        stroke="#43382F"
      />
      <g clipPath="url(#clip0_16110_3877)">
        <path
          d="M9.61269 15.4419H20.0434L17.5547 12.9526C17.5029 12.9007 17.4617 12.8392 17.4337 12.7715C17.4056 12.7038 17.3912 12.6312 17.3912 12.5579C17.3912 12.4846 17.4056 12.412 17.4337 12.3443C17.4617 12.2766 17.5029 12.2151 17.5547 12.1632C17.6065 12.1114 17.668 12.0703 17.7358 12.0422C17.8035 12.0142 17.8761 11.9998 17.9494 11.9998C18.0226 11.9998 18.0952 12.0142 18.1629 12.0422C18.2307 12.0703 18.2922 12.1114 18.344 12.1632L21.788 15.6052C21.8399 15.657 21.881 15.7186 21.9091 15.7863C21.9371 15.854 21.9516 15.9266 21.9516 15.9999C21.9516 16.0732 21.9371 16.1458 21.9091 16.2135C21.881 16.2812 21.8399 16.3427 21.788 16.3946L18.346 19.8366C18.2942 19.8884 18.2327 19.9295 18.1649 19.9576C18.0972 19.9856 18.0246 20 17.9514 20C17.8781 20 17.8055 19.9856 17.7378 19.9576C17.67 19.9295 17.6085 19.8884 17.5567 19.8366C17.5049 19.7847 17.4637 19.7232 17.4357 19.6555C17.4076 19.5878 17.3932 19.5152 17.3932 19.4419C17.3932 19.3686 17.4076 19.296 17.4357 19.2283C17.4637 19.1606 17.5049 19.0991 17.5567 19.0472L20.0454 16.5579H9.61269C9.4647 16.5579 9.32277 16.4991 9.21812 16.3945C9.11348 16.2898 9.05469 16.1479 9.05469 15.9999C9.05469 15.8519 9.11348 15.71 9.21812 15.6053C9.32277 15.5007 9.4647 15.4419 9.61269 15.4419Z"
          fill="#43382F"
        />
      </g>
      <defs>
        <clipPath id="clip0_16110_3877">
          <rect width="12.894" height="8" fill="white" transform="translate(9.05469 12)" />
        </clipPath>
      </defs>
    </svg>
  </div>
)
export function CustomChevron({ orientation, className, size, disabled }: ChevronProps) {
  // orientation === 'left' for “previous”, 'right' for “next”
  if (orientation === 'left') {
    return <PrevArrow />
  }
  return <NextArrow />
}

export function DatePicker(props: DatePickerProps) {
  const [itIsClient, setItIsClient] = useState(false)

  const itIsHeaderBookingActive = useAppSelector((state) => state.bookingBar.headerBookingBarActive)
  const dispatch = useAppDispatch()
  const calendar = useAppSelector((state) => state.bookingBar.calendar)
  const [range, setRange] = useState({
    from: calendar?.checkIn ? (dayjs(calendar.checkIn) as unknown as Date) : undefined,
    to: calendar?.checkOut ? (dayjs(calendar.checkOut) as unknown as Date) : undefined,
  } as {
    from: Date | undefined
    to?: Date | undefined
  })
  const [itIsHovered, setIsHovered] = useState(false)

  useEffect(() => {
    if (calendar) {
      setRange({
        from: calendar?.checkIn ? (dayjs(calendar.checkIn) as unknown as Date) : undefined,
        to: calendar?.checkOut ? (dayjs(calendar.checkOut) as unknown as Date) : undefined,
      })
    }
  }, [calendar])

  useEffect(() => {
    const isMobile = window.innerWidth < window.innerHeight
    if (!itIsHovered) {
      const modals = Array.from(document.querySelectorAll(`.REF_MODAL_ELEMENT`)) as HTMLDivElement[]
      if (modals.length > 0) {
        let currentModal = modals[0]
        if (!itIsHeaderBookingActive) currentModal = modals[1]
        if (isMobile) currentModal = modals[2]
        if (!currentModal) return
        currentModal.style.top = `0px`
        currentModal.style.left = `0px`
        currentModal.style.opacity = `0`
      }

      return
    }

    const targets = Array.from(document.querySelectorAll(`.REF_LAST_ELEMENT`)) as HTMLDivElement[]

    if (!!targets?.length) {
      let rect = targets[0]!.getBoundingClientRect()
      if (!itIsHeaderBookingActive) rect = targets[1]!.getBoundingClientRect()
      if (isMobile) rect = targets[2]!.getBoundingClientRect()
      const top = rect.top
      const left = rect.left

      const modals = Array.from(document.querySelectorAll(`.REF_MODAL_ELEMENT`)) as HTMLDivElement[]

      const containers = Array.from(
        document.querySelectorAll(`.REF_CONTAINER_ELEMENT`),
      ) as HTMLDivElement[]

      let containerRect = containers[0]!.getBoundingClientRect()
      if (!itIsHeaderBookingActive) containerRect = containers[1]!.getBoundingClientRect()
      if (isMobile) containerRect = containers[2]!.getBoundingClientRect()
      const containerTop = containerRect.top
      const containerLeft = containerRect.left

      if (modals.length > 0) {
        let currentModal = modals[0]
        if (!itIsHeaderBookingActive) currentModal = modals[1]
        if (isMobile) currentModal = modals[2]
        if (!currentModal) return
        currentModal.style.top = `${top - containerTop}px`
        currentModal.style.left = `${left - containerLeft}px`
        currentModal.style.opacity = `1`
      }
    }
  }, [itIsHovered])

  const containerAfter = `after:absolute after:content-[""] after:w-[42px] after:h-[42px] after:left-[21px] after:bg-primaryCream after:top-0 after:z-[-1]`
  const containerBefore = `before:absolute before:content-[""] before:w-[42px] before:h-[42px] before:left-[-21px] before:bg-primaryCream before:top-0 before:z-[-1]`

  const isRangesEqual =
    dayjs(range.from).format('YYYY-MM-DD') === dayjs(range.to).format('YYYY-MM-DD')

  const nightByRange = isRangesEqual ? 1 : dayjs(range.to).diff(dayjs(range.from), 'day')

  useEffect(() => {
    setItIsClient(true)
  }, [])

  if (!itIsClient) return <></>

  return (
    <div className="font-calibre-regular w-full h-full REF_CONTAINER_ELEMENT relative">
      <div
        className={`absolute bg-primaryBrown REF_MODAL_ELEMENT z-[500] translate-y-[calc(-100%-12px)] translate-x-[-25%] py-[10px] px-[12px] rounded-[4px]
      transition-opacity duration-500 delay-100 opacity-0 ${nightByRange === 1 ? 'hidden' : ''}
      `}
      >
        <div className="absolute bottom-0 left-[50%] translate-x-[-50%] bg-primaryBrown rotate-[45deg] w-[12px] h-[12px] z-[10] translate-y-[50%] rounded-[4px]"></div>
        <p className="text-white">{nightByRange} nights</p>
      </div>
      <DayPicker
        weekStartsOn={1}
        formatters={{
          formatWeekdayName: (date, options) => dayjs(date).format('ddd'),
        }}
        onDayMouseEnter={(props) => {
          if (props) {
            if (dayjs(range?.to).format('YYYY-MM-DD') === dayjs(props).format('YYYY-MM-DD')) {
              setIsHovered(true)
            }
          }
        }}
        onDayMouseLeave={(props) => {
          setIsHovered(false)
        }}
        mode={'range'}
        selected={{
          from: range.from,
          to: range.to,
        }}
        disabled={{ before: new Date() }}
        onSelect={(props) => {
          if (!props) {
            setRange({
              from: undefined,
              to: undefined,
            })
            dispatch(setCalendar({ checkIn: undefined, checkOut: undefined }))

            return
          }

          setRange({
            from: props.from,
            to: props.to,
          })

          dispatch(
            setCalendar({
              checkIn: dayjs(props?.from).format('YYYY-MM-DD'),
              checkOut: dayjs(props?.to).format('YYYY-MM-DD'),
            }),
          )

          if (dayjs(props?.to).format('YYYY-MM-DD') !== dayjs(props.from).format('YYYY-MM-DD')) {
            setIsHovered(true)
          }
        }}
        numberOfMonths={props.numberOfMonths}
        components={{
          Chevron: CustomChevron,
        }}
        classNames={{
          months: 'flex justify-between items-stretch',
          month: 'w-fit mx-auto overflow-hidden',
          month_caption: `text-primaryText text-center text-[18px] leading-[30px] font-canela-regular mb-8`,
          weekdays: `!text-primaryText text-[18px] !opacity-100 !translate-y-[-8px]`,
          weekday: `!text-primaryText text-[16px] font-calibre-regular leading-[100%]`,

          day: 'text-primaryText text-[16px] font-calibre-regular text-center relative hover:after:content-[""] hover:after:w-[42px] hover:after:h-[42px] hover:after:bg-transparent hover:after:inset-0 hover:after:z-[-1] hover:after:absolute hover:after:rounded-full hover:after:border-[1px] hover:after:border-primaryText',
          today: 'font-calibre-bold text-primaryText font-bold',
          outside: 'text-primaryText/50 text-[16px] font-calibre-regular',
          disabled: 'text-primaryText/20',
          hidden: 'invisible',
          nav: 'absolute top-0 left-0 right-0 flex justify-between items-center',
          //SELECTED
          selected: 'bg-primaryBrown text-white',
          range_start: `rounded-full bg-primaryBrown text-white relative ${!isRangesEqual && containerAfter}`,
          range_end: `REF_LAST_ELEMENT rounded-full bg-primaryBrown text-white relative ${!isRangesEqual && containerBefore}`,
          range_middle: `bg-primaryCream !text-primaryText relative`,
        }}
      />
    </div>
  )
}
