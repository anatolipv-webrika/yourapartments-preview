import { Property } from '@/payload-types'
import { createSlice, PayloadAction } from '@reduxjs/toolkit'

type SearchResultsProps = {
  filtersOpened: boolean
  priceFilter: null | 'asc' | 'desc'
  properties: Property[]
  filteredProperties: Property[]
  filters: {
    typeOfPlace: string | undefined
    priceRange: string | undefined
    bedrooms: string | undefined
    beds: string | undefined
    bathrooms: string | undefined
    amenities: string | undefined
  }
  activeView: 'list' | 'map'
  mobileList: boolean
}

const SearchResultsInitialState: SearchResultsProps = {
  filtersOpened: false,
  priceFilter: null,
  properties: [],
  filteredProperties: [],
  filters: {
    typeOfPlace: undefined,
    priceRange: undefined,
    bedrooms: undefined,
    beds: undefined,
    bathrooms: undefined,
    amenities: undefined,
  },
  activeView: 'list',
  mobileList: false,
}

export const SearchResultsSlice = createSlice({
  name: 'SearchResults',
  initialState: SearchResultsInitialState,
  reducers: {
    setFiltersOpened: (state) => {
      state.filtersOpened = state.filtersOpened ? false : true
    },
    setPriceFilter: (state, action: PayloadAction<null | 'asc' | 'desc'>) => {
      state.priceFilter = action.payload

      if (action.payload === null) {
        state.filteredProperties = state.properties
      }

      if (action.payload === 'asc') {
        state.filteredProperties = state.properties.sort((a, b) => {
          if (!a.apartments?.apartments || !b.apartments?.apartments) return 0
          const pricesOfA = a.apartments.apartments.map((apartment) => apartment.price)
          const pricesOfB = b.apartments.apartments.map((apartment) => apartment.price)
          const minPriceA = Math.min(...pricesOfA)
          const minPriceB = Math.min(...pricesOfB)
          return minPriceA - minPriceB
        })
      }

      if (action.payload === 'desc') {
        state.filteredProperties = state.properties.sort((a, b) => {
          if (!a.apartments?.apartments || !b.apartments?.apartments) return 0
          const pricesOfA = a.apartments.apartments.map((apartment) => apartment.price)
          const pricesOfB = b.apartments.apartments.map((apartment) => apartment.price)
          const minPriceA = Math.min(...pricesOfA)
          const minPriceB = Math.min(...pricesOfB)

          return minPriceB - minPriceA
        })
      }
    },
    setProperties: (state, action: PayloadAction<Property[]>) => {
      state.properties = action.payload
      state.filteredProperties = action.payload
    },
    setFilteredProperties: (state, action: PayloadAction<Property[]>) => {
      state.filteredProperties = action.payload
    },
    setFilters: (state, action: PayloadAction<SearchResultsProps['filters']>) => {
      state.filters = {
        ...state.filters,
        ...action.payload,
      }

      //TYPE FILTER //!TODO upcoming
      if (!!action.payload.typeOfPlace && action.payload.typeOfPlace !== 'Any type') {
        const typeOfPlace = action.payload.typeOfPlace

        state.filteredProperties = state.properties.filter((property) => {
          if (!property.apartments?.apartments) return false
          const types = property.apartments.apartments
            .filter((apartment) => apartment.typeOfPlace)
            .map((apartment) =>
              !apartment.typeOfPlace ? 'Pass' : apartment.typeOfPlace.toLowerCase(),
            )

          if (types.includes('Pass')) return true

          return types
            .filter((type) => type !== 'Pass')
            .includes(typeOfPlace.toLowerCase() as 'Room' | 'Entire Apartment')
        })
      }
      //PRICE RANGE FILTER
      if (!!action.payload.priceRange) {
        const [min, max] = action.payload.priceRange?.split('-') as string[]
        state.filteredProperties = state.properties.filter((property) => {
          if (!property.apartments?.apartments) return false
          const prices = property.apartments.apartments.map((apartment) => apartment.price)
          const minPrice = Math.min(...prices)
          return minPrice >= Number(min) && minPrice <= Number(max)
        })
      }
      //BEDROOMS FILTER
      if (!!action.payload.bedrooms) {
        const bedrooms = Number(action.payload.bedrooms)
        state.filteredProperties = state.properties.filter((property) => {
          if (!property.apartments?.apartments) return false
          const rooms = property.apartments.apartments.map((apartment) => apartment.bedrooms)
          return rooms.includes(bedrooms)
        })
      }
      //BEDS FILTER
      if (!!action.payload.beds) {
        const beds = Number(action.payload.beds)
        state.filteredProperties = state.properties.filter((property) => {
          if (!property.apartments?.apartments) return false
          const rooms = property.apartments.apartments.map((apartment) => {
            const sourceBeds = apartment.beds
            let countOfBeds = 0
            if (sourceBeds?.doubleBeds) countOfBeds += sourceBeds.doubleBeds
            if (sourceBeds?.doubleSofaBeds) countOfBeds += sourceBeds.doubleSofaBeds
            if (sourceBeds?.kingBeds) countOfBeds += sourceBeds.kingBeds
            return countOfBeds
          })

          return rooms.includes(beds)
        })
      }

      //BATHROOMS FILTER
      if (!!action.payload.bathrooms) {
        const bathrooms = Number(action.payload.bathrooms)
        state.filteredProperties = state.properties.filter((property) => {
          if (!property.apartments?.apartments) return false
          const rooms = property.apartments.apartments.map((apartment) => apartment.bathrooms)
          return rooms.includes(bathrooms)
        })
      }
    },
    setActiveView: (state, action: PayloadAction<SearchResultsProps['activeView']>) => {
      state.activeView = action.payload
    },
    setMobileList: (state) => {
      state.mobileList = state.mobileList ? false : true
    },
  },
})

export const {
  setFiltersOpened,
  setPriceFilter,
  setProperties,
  setFilteredProperties,
  setFilters,
  setActiveView,
  setMobileList,
} = SearchResultsSlice.actions

export default SearchResultsSlice.reducer
