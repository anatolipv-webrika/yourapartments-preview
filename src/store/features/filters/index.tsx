import { createSlice } from '@reduxjs/toolkit'

export interface FiltersInitialState {
  initialCardsIds: string[]
  filteredCardsIds: string[]
  chosesFilterIds: string
}

const filtersInitialState: FiltersInitialState = {
  initialCardsIds: [],
  filteredCardsIds: [],
  chosesFilterIds: '',
}

export const filtersSlice = createSlice({
  name: 'filters',
  initialState: filtersInitialState,
  reducers: {
    setCardsIds: (state, action) => {
      state.initialCardsIds = action.payload
      state.filteredCardsIds = action.payload
    },
    setFilteredCardsIds: (state, action) => {
      state.filteredCardsIds = action.payload
    },
    setChosesFilterId: (state, action) => {
      state.chosesFilterIds = action.payload
    },
  },
})

export const { setCardsIds, setFilteredCardsIds, setChosesFilterId } = filtersSlice.actions

export default filtersSlice.reducer
