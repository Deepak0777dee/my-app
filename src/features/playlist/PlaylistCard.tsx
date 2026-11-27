import { ListMusic } from 'lucide-react'
import { Button } from '../../components/ui/Button/Button'
import type { Playlist } from '../../types/api.types'

const coverColors = ['bg-[#392b57]', 'bg-[#193f3e]', 'bg-[#4c2d3c]', 'bg-[#2d3a4c]', 'bg-[#3a2d4c]']

export const playlistButton = 'w-full min-w-0 justify-start! gap-[10px]! rounded-lg! px-2.5 py-2 text-left hover:bg-white/5 aria-[current=page]:bg-white/[0.08] max-[601px]:w-auto max-[601px]:max-w-full max-[601px]:px-1.5 max-[601px]:py-1'
export const playlistArtwork = 'grid size-[42px] shrink-0 place-items-center rounded-lg text-white/80 max-[601px]:size-[25px]'
export const playlistText = 'flex min-w-0 flex-col [&>strong]:truncate [&>strong]:text-[.88rem] [&>small]:truncate [&>small]:text-xs/[1.5] [&>small]:text-[#a79fa1] max-[601px]:[&>small]:hidden'

export function PlaylistCard({ playlist, selected, onSelect, index }: { playlist: Playlist; selected: boolean; onSelect: () => void; index: number }) {
  return <Button className={playlistButton} onClick={onSelect} aria-current={selected ? 'page' : undefined}>
    <span className={`${playlistArtwork} ${coverColors[index % coverColors.length]}`}><ListMusic size={16} /></span>
    <span className={playlistText}>
      <strong>{playlist.name}</strong>
      <small>🎵 Playlist · {playlist.songIds.length} {playlist.songIds.length === 1 ? 'song' : 'songs'}</small>
    </span>
  </Button>
}
