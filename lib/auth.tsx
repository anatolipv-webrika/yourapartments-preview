import React from 'react'

import { betterAuth } from 'better-auth'
import { nextCookies } from 'better-auth/next-js'
import { Pool } from 'pg'
import { sendEmail } from './email'
import { render } from '@react-email/render'
import EmailVerifyTemplate from './Emails/EmailVerification'
import ForgotPasswordEmail from './Emails/ResetPassword'

export const auth = betterAuth({
  database: new Pool({
    connectionString: process.env.DATABASE_URI,
  }),
  emailVerification: {
    sendVerificationEmail: async ({ user, url }) => {
      const verificationElement = (
        <EmailVerifyTemplate name={user.name} verificationUrl={url} projectName="Your Apartments" />
      )
      const html = await render(verificationElement)
      const text = await render(verificationElement, { plainText: true })
      await sendEmail({
        to: user.email,
        subject: '✅ Please verify your email',
        html: html,
        text: text,
      })
    },
    sendOnSignUp: true,
    autoSignInAfterVerification: true,
  },
  emailAndPassword: {
    enabled: true,
    requireEmailVerification: true,
    sendResetPassword: async ({ user, url }) => {
      const resetElement = (
        <ForgotPasswordEmail userEmail={user.email} resetLink={url} companyName="Your Apartments" />
      )
      const html = await render(resetElement)
      const text = await render(resetElement, { plainText: true })
      await sendEmail({
        to: user.email,
        subject: '🔑 Reset your password',
        html: html,
        text: text,
      })
    },
  },
  socialProviders: {
    google: {
      clientId: process.env.GOOGLE_CLIENT_ID || '',
      clientSecret: process.env.GOOGLE_CLIENT_SECRET || '',
    },
  },
  plugins: [nextCookies()],
})
