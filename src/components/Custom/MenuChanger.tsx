'use client'

import { useAppDispatch } from '@/hooks/redux-hooks'
import { setCloseMenuManually, setOpenMenu } from '@/store/features/root'
import { usePathname } from 'next/navigation'
import React, { useEffect } from 'react'

const MenuChanger = () => {
  const dispatch = useAppDispatch()
  const pathname = usePathname()

  useEffect(() => {
    dispatch(setCloseMenuManually())
  }, [pathname])

  return <></>
}

export default MenuChanger
