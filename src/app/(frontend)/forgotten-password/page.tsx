'use client'

import { AuthHeroForgottenPassword } from '@/heros/AuthForgottenPassword/intext'
import React, { Suspense } from 'react'

const ForgottenPassword = () => {
  return (
    <div className="w-full min-h-screen">
      <Suspense>
        <AuthHeroForgottenPassword />
      </Suspense>
    </div>
  )
}

export default ForgottenPassword
