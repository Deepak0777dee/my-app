import { AudioLines, Pause, Play, SkipBack, SkipForward } from 'lucide-react'
import { Button } from '../../components/ui/Button/Button'
import { formatDuration } from '../../utils/formatDuration'
import { TrackArt } from '../library/SongRow'
import type { usePlayer } from './usePlayer'

export function PlayerBar({ player }: { player: ReturnType<typeof usePlayer> }) {
  const { song, playing, toggle, skip, elapsed, duration, seek } = player
  return <footer className="player-bar">
    <div className="player-left">
      {song ? <TrackArt song={song} size={48} /> : <span className="track-art player-placeholder"><AudioLines size={19} /></span>}
      <div className="player-song-info">
        <strong>{song?.title ?? 'Nothing playing'}</strong>
        <span>{song?.artist ?? 'Select a track'}</span>
      </div>
    </div>
    <div className="player-center">
      <div className="player-controls">
        <Button className="icon-button player-ctrl-btn" aria-label="Previous track" disabled={!song} onClick={() => skip(-1)}><SkipBack size={19} fill="currentColor" /></Button>
        <Button className="play-main" aria-label={playing ? 'Pause' : 'Play'} disabled={!song} onClick={toggle}>{playing ? <Pause size={22} fill="currentColor" /> : <Play size={22} fill="currentColor" />}</Button>
        <Button className="icon-button player-ctrl-btn" aria-label="Next track" disabled={!song} onClick={() => skip(1)}><SkipForward size={19} fill="currentColor" /></Button>
      </div>
      <div className="player-progress">
        <span className="progress-time">{formatDuration(Math.floor(elapsed))}</span>
        <input type="range" min={0} max={duration || 1} value={Math.floor(elapsed)} disabled={!song} className="progress-slider" onChange={event => seek(Number(event.target.value))} aria-label="Seek through simulated playback" />
        <span className="progress-time">{formatDuration(duration)}</span>
      </div>
    </div>
    <div className="player-right"><AudioLines size={17} /><span>Simulated playback</span></div>
  </footer>
}
