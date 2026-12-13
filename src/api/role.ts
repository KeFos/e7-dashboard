import { ROLES_URL } from '../constants/urls'
import type { HeroClass } from '../models/Hero'
import { HttpError } from '../models/HttpError'

export const getRoles = async (): Promise<HeroClass[]> => {
  const res = await fetch(ROLES_URL)
  if (!res.ok) throw new HttpError(res.status, res.statusText)
  return res.json()
}
