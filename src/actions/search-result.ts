'use server'

type PropertyInput = {
  id: string
  apartments: string[]
}

type AvailabilityResult = {
  propertyId: string
  success: boolean
  data?: any // successful response
  errorMessage?: string // on failure
}

type PropertyAvailabilityResult = {
  success: boolean
  data?: any // successful response
  errorMessage?: string // on failure
}

export async function getSearchResultsByQuery(
  parentApiId: string,
  properties: PropertyInput[],
  startDate: string,
  endDate: string,
  adults: number,
  children: number,
  voucherCode: string = '',
  currencyCode: string = 'GBP',
): Promise<{ results: AvailabilityResult[] }> {
  const clientName = process.env.MEWS_CLIENT_NAME || 'YourApartment'
  const endpoint = 'https://api.mews.com/api/distributor/v1/hotels/getAvailability'

  const promises = properties
    .filter((property) => property.apartments.every((apartment) => !!apartment))
    .map(async (property): Promise<AvailabilityResult> => {
      const { id: hotelId, apartments: categoryIds } = property

      const payload = {
        Client: clientName,
        ConfigurationId: parentApiId,
        HotelId: hotelId,
        StartUtc: startDate,
        EndUtc: endDate,
        AdultCount: adults,
        ChildCount: children,
        VoucherCode: voucherCode,
        CurrencyCode: currencyCode,
        CategoryIds: categoryIds,
      }

      try {
        const res = await fetch(endpoint, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify(payload),
        })

        if (!res.ok) {
          const text = await res.text().catch(() => '')
          return {
            propertyId: hotelId,
            success: false,
            errorMessage: `Mews API error ${res.status}: ${text}`,
          }
        }

        const data = await res.json()

        return {
          propertyId: hotelId,
          success: true,
          data,
        }
      } catch (err: unknown) {
        const error = err as Error
        return {
          propertyId: hotelId,
          success: false,
          errorMessage: error.message || 'Unknown fetch error',
        }
      }
    })

  const settled = await Promise.allSettled(promises)

  const results: AvailabilityResult[] = settled.map((s) => {
    if (s.status === 'fulfilled') {
      return s.value
    } else {
      return {
        propertyId: 'unknown',
        success: false,
        errorMessage: s.reason?.message ? String(s.reason.message) : String(s.reason),
      }
    }
  })

  return { results }
}

export async function getPropertiesResults(
  parentApiId: string,
  hotelId: string,
  startDate: string,
  endDate: string,
  adults: number,
  children: number,
  voucherCode: string = '',
  currencyCode: string = 'GBP',
): Promise<PropertyAvailabilityResult> {
  const clientName = process.env.MEWS_CLIENT_NAME || 'YourApartment'
  const endpoint = 'https://api.mews.com/api/distributor/v1/hotels/getAvailability'

  const payload = {
    Client: clientName,
    ConfigurationId: parentApiId,
    HotelId: hotelId,
    StartUtc: startDate,
    EndUtc: endDate,
    AdultCount: adults,
    ChildCount: children,
    VoucherCode: voucherCode,
    CurrencyCode: currencyCode,
  }

  try {
    const res = await fetch(endpoint, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(payload),
    })

    if (!res.ok) {
      const text = await res.text().catch(() => '')
      return {
        success: false,
        data: null,
        errorMessage: `Mews API error ${res.status}: ${text}`,
      }
    }

    const data = await res.json()

    return {
      success: true,
      data,
    }
  } catch (err: unknown) {
    const error = err as Error
    return {
      success: false,
      errorMessage: error.message || 'Unknown fetch error',
    }
  }
}
