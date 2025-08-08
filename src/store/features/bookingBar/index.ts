import { Media } from '@/payload-types'
import { createSlice } from '@reduxjs/toolkit'
export interface BookingBarProps {
  locations:
    | {
        id: number
        title: string
        BookingMedia?: number | Media | null | undefined
        apiId?: string | null | undefined
        propertiesLength: number
      }[]
    | null
  location: null
  calendar: {
    checkIn: string
    checkOut: string
  }
  guests: {
    adults: number
    children: number
  }
  headerBookingBarActive: boolean
  openDropdown: null | 'location' | 'guests' | 'calendar'
  configurationId: string
}

const bookingBarInitialState: BookingBarProps = {
  locations: [],
  location: null,
  calendar: {
    checkIn: '',
    checkOut: '',
  },
  guests: {
    adults: 0,
    children: 0,
  },
  headerBookingBarActive: false,
  openDropdown: null,
  configurationId: '',
}

export const bookingBarSlice = createSlice({
  name: 'bookingBar',
  initialState: bookingBarInitialState,
  reducers: {
    setLocations: (state, action) => {
      state.locations = action.payload
    },
    setLocation: (state, action) => {
      state.location = action.payload
    },
    setCalendar: (state, action) => {
      state.calendar = {
        ...state.calendar,
        ...action.payload,
      }
    },
    setGuests: (state, action) => {
      state.guests = {
        ...state.guests,
        ...action.payload,
      }
    },
    setHeaderBookingBarActive: (state, action) => {
      state.headerBookingBarActive = action.payload
    },
    setOpenDropdown: (state, action) => {
      state.openDropdown = action.payload
    },
    setConfigurationId: (state, action) => {
      state.configurationId = action.payload
    },
  },
})

export const {
  setLocation,
  setCalendar,
  setGuests,
  setLocations,
  setHeaderBookingBarActive,
  setOpenDropdown,
  setConfigurationId,
} = bookingBarSlice.actions

export default bookingBarSlice.reducer
