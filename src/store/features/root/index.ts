import { createSlice, PayloadAction } from '@reduxjs/toolkit'
import { Timestamp } from 'next/dist/server/lib/cache-handlers/types'

export interface IUser {
  id: string
  name: string
  email: string
  emailVerified: boolean
  image?: string | null | undefined
  createdAt?: Timestamp
  updatedAt?: Timestamp
}
export interface RootInitialState {
  animation: boolean
  openMenu: boolean
  isLoading: boolean
  heroAnimationDone: boolean
  heroAppearAnimationDone: boolean | 'pending'
  user: IUser | null
  rootSticky: boolean
  isPropertyPage: boolean
}

const rootInitialState: RootInitialState = {
  animation: false,
  openMenu: false,
  isLoading: false,
  heroAnimationDone: false,
  heroAppearAnimationDone: 'pending',
  user: null,
  rootSticky: false,
  isPropertyPage: false,
}

export const rootSlice = createSlice({
  name: 'root',
  initialState: rootInitialState,
  reducers: {
    setAnimation: (state, action: PayloadAction<boolean>) => {
      state.animation = action.payload
    },

    setOpenMenu: (state) => {
      state.openMenu = state.openMenu ? false : true
    },
    setCloseMenuManually: (state) => {
      state.openMenu = false
    },
    setIsLoading: (state, action: PayloadAction<boolean>) => {
      state.isLoading = action.payload
    },
    setHeroAnimationDone: (state) => {
      state.heroAnimationDone = true
    },
    setHeroAppearAnimationDone: (state, action: PayloadAction<boolean>) => {
      state.heroAppearAnimationDone = action.payload
    },
    setUser: (state, action: PayloadAction<IUser | null>) => {
      state.user = action.payload
    },
    setRootSticky: (state, action: PayloadAction<boolean>) => {
      state.rootSticky = action.payload
    },
    setIsPropertyPage: (state, action: PayloadAction<boolean>) => {
      state.isPropertyPage = action.payload
    },
  },
})

export const {
  setAnimation,
  setOpenMenu,
  setIsLoading,
  setCloseMenuManually,
  setHeroAnimationDone,
  setHeroAppearAnimationDone,
  setUser,
  setRootSticky,
  setIsPropertyPage,
} = rootSlice.actions

export default rootSlice.reducer
