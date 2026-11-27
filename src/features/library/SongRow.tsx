import { ChevronDown, ChevronUp, Music2, Pause, Play, X } from 'lucide-react'
import { Button } from '../../components/ui/Button/Button'
import type { Song } from '../../types/api.types'
import { formatDuration } from '../../utils/formatDuration'

export function TrackArt({ song }: { song: Song }) {
  return <span className={`track-art art-${Number(song.id) % 6}`} aria-hidden="true"><Music2 size={15} /></span>
}

interface SongRowProps {
  song: Song
  index: number
  active: boolean
  playing: boolean
  play: () => void
  actions?: React.ReactNode
  reorder?: (offset: number) => void
  remove?: () => void
  last?: boolean
}

export function SongRow({ song, index, active, playing, play, actions, reorder, remove, last }: SongRowProps) {
  return <li className={`song-row ${active ? 'active-song' : ''}`}>
    <Button className="track-trigger" onClick={play} aria-label={`${playing ? 'Pause' : 'Play'} ${song.title}`}>
      <span className="track-index">{index + 1}</span>
      <span className="track-play">{playing ? <Pause size={15} /> : <Play size={15} />}</span>
    </Button>
    <div className="song-identity"><TrackArt song={song} /><div className="min-w-0"><strong>{song.title}</strong><span>{song.artist}</span></div></div>
    <span className="genre"><span>{song.genre}</span></span>
    <span className="duration">{formatDuration(song.duration)}</span>
    <div className="row-actions">
      {actions}
      {reorder && <>
        <Button className="icon-button" disabled={index === 0} onClick={() => reorder(-1)} aria-label={`Move ${song.title} up`}><ChevronUp size={17} /></Button>
        <Button className="icon-button" disabled={last} onClick={() => reorder(1)} aria-label={`Move ${song.title} down`}><ChevronDown size={17} /></Button>
      </>}
      {remove && <Button className="icon-button remove-button" onClick={remove} aria-label={`Remove ${song.title}`}><X size={17} /></Button>}
    </div>
  </li>
}
