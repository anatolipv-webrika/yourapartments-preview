import { getCachedGlobal } from '@/utilities/getGlobals'
import React from 'react'

import type { Menu } from '@/payload-types'
import { MenuClient } from './Component.client'

export async function Menu() {
  const menuData: Menu = await getCachedGlobal('menu', 1)()

  return <MenuClient data={menuData} />
}
