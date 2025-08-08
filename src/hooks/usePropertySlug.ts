import { useSearchParams } from 'next/navigation'

export const usePropertySlug = () => {
  const searchParams = useSearchParams()

  const locationId = searchParams.get('location')
  const configurationId = searchParams.get('configurationId')
  const checkIn = searchParams.get('checkIn')
  const checkOut = searchParams.get('checkOut')
  const adults = searchParams.get('adults')
  const children = searchParams.get('children')

  const extension = `location=${locationId}&configurationId=${configurationId}&checkIn=${checkIn}&checkOut=${checkOut}&adults=${adults}&children=${children}`

  return extension
}
