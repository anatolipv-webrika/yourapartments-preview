import { createAuthClient } from 'better-auth/react'
export const authClient = createAuthClient({
  /** The base URL of the server (optional if you're using the same domain) */
  //TODO CHANGE BASE URL WITH PRODUCTION WHEN IT'S READY
  baseURL: 'http://localhost:3000',
})
