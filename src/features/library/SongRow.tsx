import { ChevronDown, ChevronUp, Heart, Pause, Play, X } from 'lucide-react'
import { Button } from '../../components/ui/Button/Button'
import type { Song } from '../../types/api.types'
import { formatDuration } from '../../utils/formatDuration'

export function TrackArt({ song, size = 40 }: { song: Song; size?: number }) {
  return (
    <span className={`track-art cover-art art-${(Number(song.id) - 1) % 6}`} style={{ width: size, height: size }} aria-hidden="true">
      {song.cover
        ? <img src={song.cover} alt="" style={{ width: '100%', height: '100%', objectFit: 'cover', borderRadius: 'inherit' }} />
        : null}
    </span>
  )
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
  return <li className={`song-row ${active ? 'active-song' : ''} ${reorder ? 'row-playlist' : ''}`}>
    <Button className="track-trigger" onClick={play} aria-label={`${playing ? 'Pause' : 'Play'} ${song.title}`}>
      <span className="track-index">{index + 1}</span>
      <span className="track-play">{playing ? <Pause size={14} fill="currentColor" /> : <Play size={14} fill="currentColor" />}</span>
    </Button>
    <div className="song-identity">
      <TrackArt song={song} size={42} />
      <div className="min-w-0">
        <strong>{song.title}</strong>
        <span>{song.artist}<span className="mobile-genre"> · {song.genre}</span></span>
      </div>
    </div>
    <span className="song-artist-col">{song.genre}</span>
    <span className="duration">{formatDuration(song.duration)}</span>
    <div className="row-actions">
      <Button
        className={`icon-button like-btn ${liked ? 'liked' : ''}`}
        onClick={onToggleLike}
        aria-label={`${liked ? 'Unlike' : 'Like'} ${song.title}`} aria-pressed={liked}
      >
        <Heart size={16} fill={liked ? 'currentColor' : 'none'} />
      </Button>
      {actions}
      {reorder && <>
        <Button className="icon-button reorder-btn" disabled={index === 0} onClick={() => reorder(-1)} aria-label={`Move ${song.title} up`}>
          <ChevronUp size={17} />
        </Button>
        <Button className="icon-button reorder-btn" disabled={last} onClick={() => reorder(1)} aria-label={`Move ${song.title} down`}>
          <ChevronDown size={17} />
        </Button>
      </>}
      {remove && <Button className="icon-button remove-button" onClick={remove} aria-label={`Remove ${song.title}`}>
        <X size={17} />
      </Button>}
    </div>
  </li>
}
