import { Heart, History, Pause, Play } from 'lucide-react'
import { Button } from '../../components/ui/Button/Button'
import type { Song } from '../../types/api.types'
import { TrackArt } from '../library/SongRow'
import type { usePlayer } from '../player/usePlayer'

export function RightSidebar({ player, songs, openLiked }: { player: ReturnType<typeof usePlayer>; songs: Song[]; openLiked: () => void }) {
  const { song, playing, recentPlayed } = player
  return <div className="right-sidebar-content">
    <section className="side-now" aria-labelledby="side-now-heading">
      <h2 id="side-now-heading">Now playing</h2>
      {song ? <>
        <div className="side-cover"><TrackArt song={song} /></div>
        <div className="side-track"><div className="recent-info"><strong>{song.title}</strong><small>{song.artist}</small></div>
          <Button className="icon-button" aria-label={playing ? 'Pause current track' : 'Resume current track'} onClick={player.toggle}>{playing ? <Pause size={18} /> : <Play size={18} />}</Button>
        </div>
      </> : <p>Select a track to start simulated playback.</p>}
    </section>
    <section aria-labelledby="recent-heading">
      <div className="recent-header"><h2 id="recent-heading"><History size={16} /> Recently played</h2></div>
      {recentPlayed.length ? <ul className="recent-list">
        {recentPlayed.map(track => <li key={track.id}><Button className="recent-item" onClick={() => song?.id === track.id ? player.toggle() : player.play(songs, track.id)} aria-label={`${song?.id === track.id && playing ? 'Pause' : 'Play'} ${track.title} from history`}>
          <TrackArt song={track} size={36} />
          <span className="recent-info"><strong>{track.title}</strong><small>{track.artist}</small></span>
          {song?.id === track.id && playing ? <Pause size={14} /> : <Play size={14} />}
        </Button></li>)}
      </ul> : <p className="side-empty">Tracks you play will appear here.</p>}
    </section>
    <Button className="secondary-button side-liked" onClick={openLiked}><Heart size={15} /> Liked songs</Button>
  </div>
}
