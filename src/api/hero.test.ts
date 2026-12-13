import { afterEach, describe, expect, it, vi } from 'vitest'
import type { Hero } from '../models/Hero'
import { getHeroDetail, getHeroes, getMaxBaseStats } from './hero'

describe('getHeroes', () => {
  const mockedHeroes: Hero[] = [
    {
      created_at:'2026-10-12T16:48:18.054771+07:00',
      updated_at:'2026-10-12T16:48:18.054771+07:00',
      id:'lisette',
      name:'Lisette',
      base_stat_id:118,
      zodiac:'libra',
      base_grade:5,
      role:'soul weaver',
      element:'light',
      gender:'female',
      imprint_release:'Attack',
      release_value:['5%','8%','11%','13%','15%'],
      area_of_imprint:[
        true,
        true,
        false,
        false
      ],
      'imprint_concentration':'Health',
      'concentration_value':['7%','11%','15%','18%','21%']
    }
  ]

  afterEach(() => vi.unstubAllGlobals())

  it('returns fetched heroes', async () => {
    const mockGetHeroes = vi.fn().mockResolvedValueOnce({
      ok: true,
      json: async () => mockedHeroes,
    })

    vi.stubGlobal('fetch', mockGetHeroes)
    const result = await getHeroes('?zodiac=libra&role=soul weaver&base_grade=5')

    expect(result).toEqual(mockedHeroes)
    expect(mockGetHeroes).toHaveBeenCalledOnce()
  })
})

describe('getHeroDetail', () => {
  const mockedHero = {
    'base_stat': {
        'created_at': '2026-10-12T16:48:18.054771+07:00',
        'updated_at': '2026-10-12T16:48:18.054771+07:00',
        'id': 38,
        'attack': 821,
        'health': 6751,
        'defense': 648,
        'speed': 110,
        'critical_chance': 15,
        'critical_damage': 150,
        'effectiveness': 18,
        'effect_resistance': 0,
        'dual_attack': 3
    },
    'hero': {
        'created_at': '2026-10-12T16:48:18.054771+07:00',
        'updated_at': '2026-10-12T16:48:18.054771+07:00',
        'id': 'brieg',
        'name': 'Brieg',
        'base_stat_id': 38,
        'zodiac': 'aries',
        'base_grade': 5,
        'role': 'knight',
        'element': 'ice',
        'gender': 'male',
        'imprint_release': 'Health',
        'release_value': [
            '4%',
            '6%',
            '8%',
            '10%',
            '12%'
        ],
        'area_of_imprint': [
            true,
            true,
            true,
            true
        ],
        'imprint_concentration': 'Health',
        'concentration_value': [
            '7%',
            '11%',
            '15%',
            '18%',
            '21%'
        ]
    },
    'skills': [
        {
            'id': 199,
            'name': 'Shadow Swordsmanship',
            'created_at': '2026-10-12T16:48:18.054771+07:00',
            'updated_at': '2026-10-12T16:48:18.054771+07:00',
            'hero_id': 'brieg',
            'multiplier': 'Skill1\\natt_rate: 0.7\\n!pow: 1\\nMax Health scaling 12% (0.12 * self Max Health)\\n',
            'increasing_stat': [
                'damage dealt',
                'Combat Readiness',
                'damage dealt',
                'Combat Readiness',
                'damage dealt'
            ],
            'increasing_value': [
                0.05,
                0.02,
                0.1,
                0.03,
                0.15
            ],
            'cooldown': 0,
            'is_active': false,
            'soul_gain': 1,
            'description': "Attacks the enemy, and **increases Combat Readiness** of the caster by 15%. Damage dealt increases proportional to the **caster's max Health**. After attacking, when **Fighting Spirit** is full, consumes all **Fighting Spirit** to **dispel all debuffs** from the caster, and **activates Limitless Sword Arts** against the enemy with the highest Attack.",
            'can_soulburn': false,
            'soul_description': '',
            'soul_cost': 0
        },
        {
            'id': 200,
            'name': "Spirit Lord's Protection",
            'created_at': '2026-10-12T16:48:18.054771+07:00',
            'updated_at': '2026-10-12T16:48:18.054771+07:00',
            'hero_id': 'brieg',
            'multiplier': 'Skill2\\nBarrier Strength: 18.5% of self max Health (0.185 * self Max Health) (24% with Soulburn)\\n',
            'increasing_stat': [
                'barrier strength',
                'barrier strength',
                'barrier strength',
                'barrier strength',
                'barrier strength'
            ],
            'increasing_value': [
                0.05,
                0.05,
                0.05,
                0.1,
                0.1
            ],
            'cooldown': 4,
            'is_active': false,
            'soul_gain': 2,
            'description': "Grants a ++barrier++ to all allies for 3 turns, and ++perception++ to the caster for 3 turns. Barrier strength increases proportional to the **caster's max Health**.",
            'can_soulburn': true,
            'soul_description': 'Increases barrier strength.',
            'soul_cost': 10
        },
        {
            'id': 201,
            'name': 'Limitless Sword Arts',
            'created_at': '2026-10-12T16:48:18.054771+07:00',
            'updated_at': '2026-10-12T16:48:18.054771+07:00',
            'hero_id': 'brieg',
            'multiplier': 'Skill3\\natt_rate: 1\\n!pow: 1\\nMax Health scaling 22% (0.22 * self Max Health)\\n',
            'increasing_stat': [
                'damage dealt',
                'damage dealt',
                'turn cooldown',
                'damage dealt',
                'damage dealt'
            ],
            'increasing_value': [
                0.05,
                0.05,
                -1,
                0.1,
                0.1
            ],
            'cooldown': 6,
            'is_active': false,
            'soul_gain': 2,
            'description': "Attacks the enemy with a sword, **dispelling all buffs** before --decreasing Defense-- and --Speed-- for 2 turns. **Increases Effectiveness** of this attack by 50% and damage dealt increases proportional to the **caster's max Health**.",
            'can_soulburn': false,
            'soul_description': '',
            'soul_cost': 0
        }
      ]
    }

  afterEach(() => vi.unstubAllGlobals())

  it('return fetched hero detail', async () => {
    const mockedGetHeroDetails = vi.fn().mockReturnValueOnce({
      ok: true,
      json: async () => mockedHero
    })

    vi.stubGlobal('fetch', mockedGetHeroDetails)

    const result = await getHeroDetail('brieg')

    expect(result).toBe(mockedHero)
    expect(mockedGetHeroDetails).toHaveBeenCalledOnce()
  })
})

describe('getMaxBaseStats', () => {
  const mockedMaxBaseStats = {
    'created_at': '0001-01-01T00:00:00Z',
    'updated_at': '0001-01-01T00:00:00Z',
    'id': 0,
    'attack': 1412,
    'health': 7332,
    'defense': 822,
    'speed': 132,
    'critical_chance': 35,
    'critical_damage': 165,
    'effectiveness': 30,
    'effect_resistance': 30,
    'dual_attack': 3
  }

  afterEach(() => vi.unstubAllGlobals())

  it('returns fetch maximum base stats', async () => {
    const mockedGetMaxBaseStats = vi.fn().mockReturnValueOnce({
      ok: true,
      json: async () => mockedMaxBaseStats
    })

    vi.stubGlobal('fetch', mockedGetMaxBaseStats)

    const result = await getMaxBaseStats()

    expect(result).toBe(mockedMaxBaseStats)
    expect(mockedGetMaxBaseStats).toHaveBeenCalledOnce()
  })
})
