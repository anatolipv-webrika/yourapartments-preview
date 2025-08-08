import { Amenity, Media } from '@/payload-types'
import { createSlice, PayloadAction } from '@reduxjs/toolkit'


export interface Apartment {
  title: string;
  apiId?: string | null;
  guests: number;
  price: number;
  taxIncluded?: ('true' | 'false') | null;
  typeOfPlace?: ('room' | 'entireApartment') | null;
  bedrooms?: number | null;
  bathrooms?: number | null;
  kitchens?: number | null;
  beds?: {
    kingBeds?: number | null;
    doubleBeds?: number | null;
    doubleSofaBeds?: number | null;
  };
  amenities?: (number | Amenity)[] | null;
  mediaArray?:
  | {
    file: number | Media;
    id?: string | null;
  }[]
  | null;
  id?: string | null;
}
type PropertyPageProps = {
  activeDropdown: 'apartments' | 'dates' | 'guests' | null
  apartments: Apartment[]
  availableApartments: Apartment[]
  selectedApartment?: Apartment | null
  oldQueryData: {
    checkIn: string | null;
    checkOut: string | null
    adults: number | null
    children: number | null
  }
  showReserveModal: boolean

}

const PropertyPageStateInitialState: PropertyPageProps = {
  activeDropdown: null,
  apartments: [],
  availableApartments: [],
  selectedApartment: null,
  oldQueryData: {
    checkIn: null,
    checkOut: null,
    adults: null,
    children: null,
  },
  showReserveModal: false
}

export const PropertyPageSlice = createSlice({
  name: 'PropertyPage',
  initialState: PropertyPageStateInitialState,
  reducers: {
    setActiveDropdown: (state, action: PayloadAction<PropertyPageProps['activeDropdown']>) => {
      state.activeDropdown = action.payload
    },
    setApartments: (state, action: PayloadAction<Apartment[]>) => {
      state.apartments = action.payload
    },
    setAvailableApartments: (state, action: PayloadAction<Apartment[]>) => {
      state.availableApartments = action.payload
    },
    // setNewParams: (state, action: PayloadAction<boolean>) => {
    //   state.newParams = action.payload
    // },
    setOldQueryData: (state, action: PayloadAction<PropertyPageProps['oldQueryData']>) => {
      state.oldQueryData = action.payload
    },
    setSelectedApartment: (state, action: PayloadAction<PropertyPageProps['selectedApartment']>) => {
      state.selectedApartment = action.payload
    },
    setShowReserveModal: (state, action: PayloadAction<PropertyPageProps['showReserveModal']>) => {
      state.showReserveModal = action.payload
    },


  },
})

export const {
  setActiveDropdown,
  setApartments,
  setSelectedApartment,
  setAvailableApartments,
  setOldQueryData,
  setShowReserveModal
} = PropertyPageSlice.actions

export default PropertyPageSlice.reducer
