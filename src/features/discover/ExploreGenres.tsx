import { Disc3 } from 'lucide-react'
import { Button } from '../../components/ui/Button/Button'

const genreColors = ['bg-[#643d35]', 'bg-[#344b57]', 'bg-[#593955]', 'bg-[#385448]']

export function ExploreGenres({ genres, selected, choose }: { genres: string[]; selected: string; choose: (genre: string) => void }) {
  return <div className="mt-4 grid grid-cols-[repeat(auto-fit,minmax(min(100%,135px),1fr))] gap-[9px]" role="group" aria-label="Browse by genre">
    {['', ...genres].map((genre, index) => <Button key={genre} className={`relative isolate min-h-[85px] justify-start! overflow-hidden rounded-lg! border border-white/20 p-3 text-left text-[#fff5f1] hover:brightness-[1.18] aria-pressed:border-[#ff9c75] aria-pressed:inset-ring-1 aria-pressed:inset-ring-[#ff9c75] ${genreColors[index % genreColors.length]}`} aria-pressed={genre === selected} onClick={() => choose(genre)}>
      <span className="z-1">{genre || 'All genres'}</span><Disc3 size={45} className="absolute -right-[5px] -bottom-[5px] -rotate-[17deg] opacity-45" aria-hidden="true" />
    </Button>)}
  </div>
}
