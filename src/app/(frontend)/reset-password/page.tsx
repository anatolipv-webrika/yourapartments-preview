import { AuthHeroResetPassword } from '@/heros/AuthResetPassword'
import React, { Suspense } from 'react'

const ResetPassword = () => {
  return (
    <div className="w-full min-h-screen">
      <Suspense>
        <AuthHeroResetPassword />
      </Suspense>
    </div>
  )
}

export default ResetPassword
