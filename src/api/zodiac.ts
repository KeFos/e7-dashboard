import { ZODIACS_URL } from '../constants/urls'
import type { Zodiac } from '../models/Hero'
import { HttpError } from '../models/HttpError'

export const getZodiacs = async (): Promise<Zodiac[]> => {
  const res = await fetch(ZODIACS_URL)
  if (!res.ok) throw new HttpError(res.status, res.statusText)
  return res.json()
}
