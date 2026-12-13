import { useQuery } from '@tanstack/react-query'
import { useParams } from 'react-router'
import { getHeroDetail } from '../../../api/hero'
import HeroArtwork from './details/HeroArtwork'
import HeroSummary from './details/HeroSummary'
import SkillCard from './details/SkillCard'
import LoadingScreen from '../../ui/LoadingScreen'
import { HttpError, retryError } from '../../../models/HttpError'
import ErrorScreen from '../../ui/ErrorScreen'

const HeroProfile = () => {
  const { id } = useParams()

  const { data, isLoading, isError, error } = useQuery({
    queryKey: ['getHeroDetail', id],
    queryFn: () => getHeroDetail(id ?? ''),
    enabled: !!id,
    retry: retryError,
  })

  const { hero, skills, base_stat } = data || {}

  return isLoading ? <LoadingScreen /> : isError ? <ErrorScreen error={error as HttpError}/> : (
    <div className="p-8 grid grid-cols-1 gap-y-8">
      <div className="animate-slide-up grid sm:grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-4 items-stretch">
        <div className="md:col-span-2">
          <h2 className="px-4 text-3xl font-bold">Hero Profile</h2>
        </div>
        <HeroArtwork id={id ?? ''}/>
        <HeroSummary hero={hero} baseStats={base_stat}/>
      </div>
      <div className="grid grid-cols-1 gap-4">
        <h2 className="px-4 text-3xl font-bold">Skills</h2>
        <div className="grid sm:grid-cols-1 lg:grid-cols-3 gap-4">
          {
            (skills ?? []).map((skill) => <SkillCard key={skill?.name} {...skill}/>) 
          }
        </div>
      </div>
    </div>
  )
}

export default HeroProfile
