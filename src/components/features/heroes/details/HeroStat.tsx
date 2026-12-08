import type React from 'react'
import { Bar, BarChart, ResponsiveContainer, XAxis, YAxis } from 'recharts'
import { capitalize } from '../../../../utils/string'

type HeroStatProps = {
  stat: string
  value: number
  maxValue: number
}

const PERCENT_STATS = new Set([
  'critical_chance',
  'critical_damage',
  'effectiveness',
  'effect_resistance',
  'dual_attack',
])

const HeroStat: React.FC<HeroStatProps> = ({ stat, value, maxValue }) => (
  <div className="relative h-12">
    <ResponsiveContainer width="100%" height="100%">
      <BarChart
        layout="vertical"
        data={[{ stat: capitalize(stat.replaceAll('_', ' ')), value, remainder: Math.max(0, maxValue - value) }]}
      >
        <YAxis type="category" dataKey="stat" width={130} axisLine={false} tickLine={false} tick={{ fill: '#ffffff', textAnchor: 'end' }} />
        <XAxis type="number" dataKey="value" domain={[0, maxValue]} hide />
        <Bar fill="#193cb8" stackId="stat" dataKey="value"/>
        <Bar fill="#e17100" stackId="stat" dataKey="remainder"/>
      </BarChart>
    </ResponsiveContainer>
    <span className="p-4 absolute inset-0 flex flex-row justify-end items-center font-semibold">
      {`${value}${PERCENT_STATS.has(stat) ? ' %' : ''} / ${maxValue}${PERCENT_STATS.has(stat) ? ' %' : ''}`}
    </span>
  </div>
)

export default HeroStat
