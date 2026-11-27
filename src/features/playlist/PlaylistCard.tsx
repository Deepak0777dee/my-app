import { ListMusic } from 'lucide-react'
import { Button } from '../../components/ui/Button/Button'
import type { Playlist } from '../../types/api.types'

export function PlaylistCard({ playlist, selected, onSelect, index }: { playlist: Playlist; selected: boolean; onSelect: () => void; index: number }) {
  const colors = ['#392b57', '#193f3e', '#4c2d3c', '#2d3a4c', '#3a2d4c']
  return <Button className={`playlist-card-item ${selected ? 'playlist-active' : ''}`} onClick={onSelect} aria-current={selected ? 'page' : undefined}>
    <span className="playlist-art" style={{ background: colors[index % colors.length] }}>
      <ListMusic size={16} />
    </span>
    <span className="playlist-info">
      <strong>{playlist.name}</strong>
      <small>🎵 Playlist · {playlist.songIds.length} {playlist.songIds.length === 1 ? 'song' : 'songs'}</small>
    </span>
  </Button>
}
