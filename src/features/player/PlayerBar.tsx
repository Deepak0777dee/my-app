import { AudioLines, Pause, Play, SkipBack, SkipForward } from 'lucide-react'
import { Button } from '../../components/ui/Button/Button'
import { formatDuration } from '../../utils/formatDuration'
import { TrackArt } from '../library/SongRow'
import type { usePlayer } from './usePlayer'

const timeClass = 'min-w-9 text-[.72rem] text-[#a79fa1] tabular-nums'
const thumbClass = '[&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:size-3 [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-white [&::-webkit-slider-thumb]:shadow-sm [&::-moz-range-thumb]:size-3 [&::-moz-range-thumb]:rounded-full [&::-moz-range-thumb]:border-0 [&::-moz-range-thumb]:bg-white'

export function PlayerBar({ player }: { player: ReturnType<typeof usePlayer> }) {
  const { song, playing, toggle, skip, elapsed, duration, seek } = player
  return <footer className="fixed inset-x-0 bottom-0 z-10 grid min-h-[90px] grid-cols-[minmax(0,1fr)_minmax(190px,1.3fr)_minmax(0,1fr)] items-center gap-4 border-t border-white/[0.08] bg-[#101012f5] px-6 py-3 shadow-[0_-8px_32px_#0005] backdrop-blur-[30px] max-[769px]:min-h-20 max-[769px]:px-4 max-[769px]:py-2.5 max-[601px]:min-h-[75px] max-[601px]:grid-cols-[minmax(0,1fr)_auto] max-[601px]:gap-2 max-[601px]:px-[9px] max-[601px]:py-[7px]">
    <div className="flex min-w-0 items-center gap-3">
      {song ? <TrackArt song={song} className="size-12 max-[481px]:size-10" /> : <span className="grid size-12 shrink-0 place-items-center rounded-lg border border-white/[0.06] bg-[#18181b] text-[#a79fa1] max-[481px]:size-10"><AudioLines size={19} /></span>}
      <div className="flex min-w-0 flex-col">
        <strong className="truncate text-[.9rem] font-semibold">{song?.title ?? 'Nothing playing'}</strong>
        <span className="truncate text-[.78rem] text-[#a79fa1]">{song?.artist ?? 'Select a track'}</span>
        {song && <span className="text-[.78rem] text-[#ff9c75]" role="status">{playing ? 'Playing' : elapsed >= duration ? 'Finished' : 'Paused'}</span>}
      </div>
    </div>
    <div className="flex flex-col items-center gap-1.5 max-[601px]:contents">
      <div className="flex items-center gap-4 max-[601px]:gap-[5px]">
        <Button variant="icon" aria-label="Previous track" disabled={!song} onClick={() => skip(-1)}><SkipBack size={19} fill="currentColor" /></Button>
        <Button className="grid! size-11 place-items-center bg-white text-[#111] enabled:hover:scale-105 enabled:hover:shadow-[0_4px_16px_#ffffff26] max-[481px]:size-[38px]" aria-label={playing ? 'Pause' : 'Play'} disabled={!song} onClick={toggle}>{playing ? <Pause size={22} fill="currentColor" /> : <Play size={22} fill="currentColor" />}</Button>
        <Button variant="icon" aria-label="Next track" disabled={!song} onClick={() => skip(1)}><SkipForward size={19} fill="currentColor" /></Button>
      </div>
      <div className="flex w-full max-w-125 items-center gap-2.5 max-[601px]:col-span-2 max-[601px]:max-w-none">
        <span className={timeClass}>{formatDuration(Math.floor(elapsed))}</span>
        <span className="relative flex h-3 min-w-0 flex-1 items-center">
          <progress aria-hidden="true" max={duration || 1} value={elapsed} className="pointer-events-none absolute h-1 w-full appearance-none overflow-hidden rounded-sm bg-white/[0.12] [&::-webkit-progress-bar]:bg-transparent [&::-webkit-progress-value]:bg-[#ff9c75] [&::-moz-progress-bar]:bg-[#ff9c75]" />
          <input type="range" min={0} max={duration || 1} value={Math.floor(elapsed)} disabled={!song} className={`relative h-full w-full cursor-pointer appearance-none bg-transparent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#ff9c75] ${thumbClass}`} onChange={event => seek(Number(event.target.value))} aria-label="Seek through simulated playback" />
        </span>
        <span className={timeClass}>{formatDuration(duration)}</span>
      </div>
    </div>
    <div className="flex items-center justify-end gap-[7px] text-[.78rem] text-[#c0b9bb] max-[601px]:hidden"><AudioLines className="text-[#ff9c75]" size={17} /><span>Simulated playback</span></div>
  </footer>
}
