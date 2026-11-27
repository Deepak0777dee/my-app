import { Heart, History, Pause, Play } from 'lucide-react'
import { Button } from '../../components/ui/Button/Button'
import type { Song } from '../../types/api.types'
import { TrackArt } from '../library/SongRow'
import type { usePlayer } from '../player/usePlayer'

export function RightSidebar({ player, songs, openLiked }: { player: ReturnType<typeof usePlayer>; songs: Song[]; openLiked: () => void }) {
  const { song, playing, recentPlayed } = player
  return <div className="flex flex-col gap-4">
    <section className="grid gap-[9px] [&>p]:py-[5px] [&>p]:text-[.84rem] [&>p]:text-[#c0b9bb]" aria-labelledby="side-now-heading">
      <h2 id="side-now-heading" className="flex items-center gap-[7px] text-[.92rem] font-[680]">Now playing</h2>
      {song ? <>
        <div className="relative block aspect-square overflow-hidden rounded-[9px]"><TrackArt song={song} className="size-full" /></div>
        <div className="flex items-center justify-between gap-1.5"><div className="flex min-w-0 flex-1 flex-col [&>strong]:truncate [&>strong]:text-[.85rem] [&>strong]:font-semibold [&>small]:truncate [&>small]:text-xs/[1.5] [&>small]:text-[#a79fa1]"><strong>{song.title}</strong><small>{song.artist}</small></div>
          <Button variant="icon" aria-label={playing ? 'Pause current track' : 'Resume current track'} onClick={player.toggle}>{playing ? <Pause size={18} /> : <Play size={18} />}</Button>
        </div>
      </> : <p>Select a track to start simulated playback.</p>}
    </section>
    <section aria-labelledby="recent-heading">
      <div className="flex items-center justify-between"><h2 id="recent-heading" className="flex items-center gap-[7px] text-[.92rem] font-[680]"><History size={16} /> Recently played</h2></div>
      {recentPlayed.length ? <ul className="flex flex-col gap-1">
        {recentPlayed.map(track => <li key={track.id}><Button className="w-full justify-between! gap-1.5! rounded-lg! p-2 text-left hover:bg-white/[0.04] [&>svg]:shrink-0" onClick={() => song?.id === track.id ? player.toggle() : player.play(songs, track.id)} aria-label={`${song?.id === track.id && playing ? 'Pause' : 'Play'} ${track.title} from history`}>
          <TrackArt song={track} className="size-9" />
          <span className="flex min-w-0 flex-1 flex-col [&>strong]:truncate [&>strong]:text-[.85rem] [&>strong]:font-semibold [&>small]:truncate [&>small]:text-xs/[1.5] [&>small]:text-[#a79fa1]"><strong>{track.title}</strong><small>{track.artist}</small></span>
          {song?.id === track.id && playing ? <Pause size={14} /> : <Play size={14} />}
        </Button></li>)}
      </ul> : <p className="py-[5px] text-[.84rem] text-[#c0b9bb]">Tracks you play will appear here.</p>}
    </section>
    <Button variant="secondary" className="w-full" onClick={openLiked}><Heart size={15} /> Liked songs</Button>
  </div>
}
