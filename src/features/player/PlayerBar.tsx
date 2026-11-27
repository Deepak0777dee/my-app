import { AudioLines, Music2, Pause, Play, SkipBack, SkipForward } from 'lucide-react'
import { Button } from '../../components/ui/Button/Button'
import { TrackArt } from '../library/SongRow'
import type { usePlayer } from './usePlayer'

export function PlayerBar({ player }: { player: ReturnType<typeof usePlayer> }) {
  const { song, playing, toggle, skip } = player
  return <footer className="player-bar">
    <div className="player-song">
      {song ? <TrackArt song={song} /> : <span className="track-art player-placeholder"><Music2 size={18} /></span>}
      <div className="min-w-0"><strong>{song?.title ?? 'Nothing playing'}</strong><span>{song?.artist ?? 'Select a track to play'}</span></div>
    </div>
    <div className="player-controls" aria-label="Playback controls">
      <Button className="icon-button" aria-label="Previous track" disabled={!song} onClick={() => skip(-1)}><SkipBack size={19} fill="currentColor" /></Button>
      <Button className="play-main" aria-label={playing ? 'Pause' : 'Play'} disabled={!song} onClick={toggle}>{playing ? <Pause size={20} fill="currentColor" /> : <Play size={20} fill="currentColor" />}</Button>
      <Button className="icon-button" aria-label="Next track" disabled={!song} onClick={() => skip(1)}><SkipForward size={19} fill="currentColor" /></Button>
    </div>
    <div className="player-status"><AudioLines size={17} /><span aria-live="polite">{playing ? 'Playing' : song ? 'Paused' : 'Ready to play'}</span></div>
  </footer>
}
