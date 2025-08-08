'use client'
import { useAppSelector } from '@/hooks/redux-hooks'
import { useRouter } from 'next/navigation'
import React, { useEffect } from 'react'

const AuthGuard = ({ children }: { children: React.ReactNode }) => {
  const user = useAppSelector((state) => state.root.user)
  const router = useRouter()

  useEffect(() => {
    if (user) {
      router.push('/')
    }
  }, [])

  return <>{children}</>
}

export default AuthGuard
