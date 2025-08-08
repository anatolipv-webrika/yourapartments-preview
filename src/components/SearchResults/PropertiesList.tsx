'use client'

import { Property } from '@/payload-types'
import React, { Suspense } from 'react'
import PropertyCard from './PropertyCard'

const PropertiesList = ({ properties }: { properties: Property[] }) => {
  const propertiesContent = properties.map((property) => {
    return (
      <React.Fragment key={property.id}>
        <Suspense>
          <PropertyCard property={property} />
        </Suspense>
      </React.Fragment>
    )
  })

  return <div className="w-full flex flex-col gap-10">{propertiesContent}</div>
}

export default PropertiesList
