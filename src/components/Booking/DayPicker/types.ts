import { DayPickerProps } from 'react-day-picker'

export type SingleMode = {
  mode: 'single'
  selected?: Date
  onSelect: (date: Date | undefined) => void
}

export type RangeMode = {
  mode: 'range'
  selected?: { from: Date; to?: Date }
  onSelect: (range: { from: Date; to?: Date } | undefined) => void
}

export type DatePickerProps = Omit<DayPickerProps, 'mode' | 'selected' | 'onSelect'> &
  (SingleMode | RangeMode)
