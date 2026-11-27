import { ChevronDown, ChevronUp, Heart, Pause, Play, X } from 'lucide-react'
import { Button } from '../../components/ui/Button/Button'
import type { Song } from '../../types/api.types'
import { formatDuration } from '../../utils/formatDuration'

const coverPositions = ['bg-position-[0_0]', 'bg-position-[50%_0]', 'bg-position-[100%_0]', 'bg-position-[0_100%]', 'bg-position-[50%_100%]', 'bg-position-[100%_100%]']

export function TrackArt({ song, className = 'size-10' }: { song: Song; className?: string }) {
  const cover = coverPositions[(Number(song.id) - 1) % coverPositions.length] ?? coverPositions[0]

  return <span className={`block shrink-0 overflow-hidden rounded-lg border border-white/[0.06] bg-[url('../assets/images/artist-covers.jpg')] bg-size-[300%_200%] bg-no-repeat ${cover} ${className}`} aria-hidden="true">
    {song.cover && <img src={song.cover} alt="" className="size-full rounded-[inherit] object-cover" />}
  </span>
}

interface SongRowProps {
  song: Song
  index: number
  active: boolean
  playing: boolean
  play: () => void
  liked?: boolean
  onToggleLike?: () => void
  actions?: React.ReactNode
  reorder?: (offset: number) => void
  remove?: () => void
  last?: boolean
}

export function SongRow({ song, index, active, playing, play, liked, onToggleLike, actions, reorder, remove, last }: SongRowProps) {
  return <li className={`group grid min-h-15 items-center gap-3 rounded-lg border-b border-white/[0.045] px-3 py-2 transition-colors last:border-b-0 max-[769px]:grid-cols-[minmax(0,1fr)_42px_auto]! max-[769px]:gap-2 max-[769px]:px-2 max-[769px]:py-1.5 max-[481px]:min-h-13 max-[481px]:gap-1.5 max-[481px]:px-1.5 ${active ? 'bg-[#ff9c7528]' : 'hover:bg-white/[0.03]'} ${reorder ? 'grid-cols-[minmax(0,1fr)_minmax(100px,.4fr)_60px_160px]' : 'grid-cols-[minmax(0,1fr)_minmax(100px,.4fr)_60px_90px]'}`}>
    <Button className="group/play min-h-[42px] min-w-0 justify-start! text-left text-[#f7f4f3]" onClick={play} aria-label={`${playing ? 'Pause' : 'Play'} ${song.title}`}>
      <span className={`grid size-7 shrink-0 place-items-center rounded-full border border-white/[0.08] group-hover/play:bg-[#ff9c7528] group-hover/play:text-[#ff9c75] group-focus-visible/play:text-[#ff9c75] ${active ? 'bg-[#ff9c7528] text-[#ff9c75]' : 'text-[#c0b9bb]'}`} aria-hidden="true">{playing ? <Pause size={14} fill="currentColor" /> : <Play size={14} fill="currentColor" />}</span>
      <span className="flex min-w-0 items-center gap-3">
        <TrackArt song={song} className="size-[42px] max-[481px]:hidden" />
        <span className="min-w-0">
          <strong className={`block truncate text-[.9rem] font-semibold ${active ? 'text-[#ff9c75]' : ''}`}>{song.title}</strong>
          <span className="block truncate text-[.78rem] text-[#a79fa1]">{song.artist}<span className="hidden max-[769px]:inline"> · {song.genre}</span></span>
        </span>
      </span>
    </Button>
    <span className="truncate text-[.85rem] text-[#c0b9bb] max-[769px]:hidden">{song.genre}</span>
    <span className="text-[.85rem] text-[#c0b9bb] tabular-nums">{formatDuration(song.duration)}</span>
    <div className="flex justify-end gap-0.5 max-[481px]:gap-0">
      <Button
        variant="icon" className={liked ? 'text-[#ff9c75]!' : 'text-[#a79fa1]!'}
        onClick={onToggleLike}
        aria-label={`${liked ? 'Unlike' : 'Like'} ${song.title}`} aria-pressed={liked}
      >
        <Heart size={16} fill={liked ? 'currentColor' : 'none'} />
      </Button>
      {actions}
      {reorder && <div className="inline-flex shrink-0 items-center rounded-lg border border-white/[0.14] bg-[#ff9c7528]" role="group" aria-label={`Reorder ${song.title}`}>
        <Button variant="icon" className="size-[34px]! text-[#ff9c75] enabled:hover:text-[#f7f4f3]!" disabled={index === 0} onClick={() => reorder(-1)} aria-label={`Move ${song.title} up`} title="Move up">
          <ChevronUp size={17} />
        </Button>
        <Button variant="icon" className="size-[34px]! text-[#ff9c75] enabled:hover:text-[#f7f4f3]!" disabled={last} onClick={() => reorder(1)} aria-label={`Move ${song.title} down`} title="Move down">
          <ChevronDown size={17} />
        </Button>
      </div>}
      {remove && <Button variant="icon" className="text-[#a79fa1]! enabled:hover:text-[#ff6b6b]!" onClick={remove} aria-label={`Remove ${song.title}`}>
        <X size={17} />
      </Button>}
    </div>
  </li>
}
