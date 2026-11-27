import { Disc3 } from 'lucide-react'
import { Button } from '../../components/ui/Button/Button'

export function ExploreGenres({ genres, selected, choose }: { genres: string[]; selected: string; choose: (genre: string) => void }) {
  return <div className="explore-grid" role="group" aria-label="Browse by genre">
    {['', ...genres].map((genre, index) => <Button key={genre} className={`genre-card genre-color-${index % 4}`} aria-pressed={genre === selected} onClick={() => choose(genre)}>
      <span>{genre || 'All genres'}</span><Disc3 size={45} aria-hidden="true" />
    </Button>)}
  </div>
}
