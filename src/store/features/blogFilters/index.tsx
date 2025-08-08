import { BlogPreviewCard } from '@/payload-types'
import { createSlice } from '@reduxjs/toolkit'

export interface BlogFiltersInitialState {
  initialCards: BlogPreviewCard[]
  filteredCards: BlogPreviewCard[]
  chosesFilterIds: number
  isBlogContentLoading: boolean
  currentPage: number
  totalDocs: number
}

const blogFiltersInitialState: BlogFiltersInitialState = {
  initialCards: [],
  filteredCards: [],
  chosesFilterIds: -1,
  isBlogContentLoading: false,
  currentPage: 1,
  totalDocs: 10,
}

export const blogFiltersSlice = createSlice({
  name: 'blogFilters',
  initialState: blogFiltersInitialState,
  reducers: {
    setBlogCards: (state, action) => {
      state.initialCards = action.payload
      state.filteredCards = action.payload
    },
    setBlogFilteredCards: (state, action) => {
      state.filteredCards = action.payload
    },
    setBlogChosesFilterId: (state, action) => {
      state.chosesFilterIds = action.payload
    },
    setIsBlogContentLoading: (state, action) => {
      state.isBlogContentLoading = action.payload
    },
    setBlogCurrentPage: (state, action) => {
      state.currentPage = action.payload
    },
    setTotalDocs: (state, action) => {
      state.totalDocs = action.payload
    },
    resetBlogFiltersState: (state) => {
      state.initialCards = []
      state.filteredCards = []
      state.chosesFilterIds = -1
      state.isBlogContentLoading = false
      state.currentPage = 1
    },
  },
})

export const {
  setBlogCards,
  setBlogFilteredCards,
  setBlogChosesFilterId,
  resetBlogFiltersState,
  setIsBlogContentLoading,
  setBlogCurrentPage,
  setTotalDocs,
} = blogFiltersSlice.actions

export default blogFiltersSlice.reducer
