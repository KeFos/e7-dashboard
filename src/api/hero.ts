import { HEROES_URL, MAX_BASE_STATS_URL } from '../constants/urls'
import type { BaseStat, Hero, HeroDetailType } from '../models/Hero'

export const getHeroes = async (params: string = ''): Promise<Hero[]> => {
  const res = await fetch(`${HEROES_URL + params}`)
  if (!res.ok) throw new Error('Failed to fetch!')
  return res.json()
}

export const getHeroDetail = async (id?: string): Promise<HeroDetailType> => {
  const res = await fetch(`${HEROES_URL}/${id}`)
  if (!res.ok) throw new Error('Failed to fetch!')
  return res.json()
}


export const getMaxBaseStats = async (): Promise<BaseStat> => {
  const res = await fetch(`${MAX_BASE_STATS_URL}`)
  if (!res.ok) throw new Error('Failed to fetch!')
  return res.json()
}
