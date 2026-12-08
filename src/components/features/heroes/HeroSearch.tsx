import type React from 'react'
import type { HeroSearchQueryType } from '../../../models/Hero'

type HeroSearchProps = {
  value: HeroSearchQueryType
  setValue: React.Dispatch<React.SetStateAction<HeroSearchQueryType>>
}

const HeroSearch: React.FC<HeroSearchProps> = ({ value, setValue }) => (
  <div className="relative w-full md:max-w-lg min-w-50">
    <label htmlFor="hero-search" className="sr-only">
      Search heroes by name
    </label>
    <svg
      aria-hidden="true"
      viewBox="0 0 20 20"
      fill="none"
      className="pointer-events-none absolute left-3 top-1/2 size-5 -translate-y-1/2 text-gray-400"
    >
      <circle cx="8.5" cy="8.5" r="5.5" stroke="currentColor" strokeWidth="1.6" />
      <path d="m13 13 4 4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
    </svg>
    <input
      id="hero-search"
      type="search"
      className="w-full rounded-md border border-white/10 bg-gray-900 py-3 px-10 text-sm text-gray-100 placeholder:text-gray-500 focus:border-amber-300/60 focus:outline-none focus:ring-2 focus:ring-amber-300/20"
      placeholder="Search heroes by name..."
      value={value.name}
      onChange={e => setValue(prev => ({ ...prev, name: e.target.value }))}
    />
  </div>
)

export default HeroSearch
