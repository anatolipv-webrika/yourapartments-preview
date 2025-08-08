import { configureStore } from '@reduxjs/toolkit'

import rootReducer from './features/root/index'
import filtersReducer from './features/filters/index'
import blogFiltersReducer from './features/blogFilters/index'
import bookingBarReducer from './features/bookingBar/index'
import searchResultsReducer from './features/searchResults/index'
import propertyPageReducer from './features/propertyPage/index'
export type RootState = ReturnType<typeof store.getState>

export type AppDispatch = typeof store.dispatch

export const store = configureStore({
  reducer: {
    root: rootReducer,
    filters: filtersReducer,
    blogFilters: blogFiltersReducer,
    bookingBar: bookingBarReducer,
    searchResult: searchResultsReducer,
    propertyPage: propertyPageReducer
  },
})
