import { ListMusic } from 'lucide-react'
import { Button } from '../../components/ui/Button/Button'
import type { Playlist } from '../../types/api.types'

export function PlaylistCard({ playlist, selected, onSelect, index }: { playlist: Playlist; selected: boolean; onSelect: () => void; index: number }) {
  return <Button className={`playlist-card ${selected ? 'selected-card' : ''}`} onClick={onSelect} aria-current={selected ? 'page' : undefined}>
    <span className={`playlist-art playlist-art-${index % 3}`}><ListMusic size={17} /></span>
    <span className="min-w-0"><strong>{playlist.name}</strong><small>{playlist.songIds.length} {playlist.songIds.length === 1 ? 'track' : 'tracks'}</small></span>
  </Button>
}
