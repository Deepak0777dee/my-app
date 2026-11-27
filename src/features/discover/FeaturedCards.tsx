import { Heart, Pause, Play, Share2, Shuffle } from 'lucide-react'
import portrait from '../../assets/images/artist-hero.jpg'
import { Button } from '../../components/ui/Button/Button'
import type { Song } from '../../types/api.types'
import { TrackArt } from '../library/SongRow'

interface FeaturedCardsProps {
  songs: Song[]
  featured: Song
  activeId?: string
  playing: boolean
  play: (song: Song) => void
  shuffle: () => void
  isLiked: (id: string) => boolean
  toggleLike: (id: string) => void
  share: (song: Song) => void
  openProfile: () => void
}

export function FeaturedCards({ songs, featured, activeId, playing, play, shuffle, isLiked, toggleLike, share, openProfile }: FeaturedCardsProps) {
  const featuredPlaying = playing && activeId === featured.id
  const featuredLiked = isLiked(featured.id)
  return <>
    <section className="relative isolate flex min-h-[clamp(270px,33vw,430px)] items-end overflow-hidden rounded-[15px] border border-white/10 bg-[linear-gradient(115deg,#130f13,#2c222d)] max-[601px]:min-h-[235px]" aria-labelledby="feature-title">
      {featured.id === '6' ? <>
        <img src={portrait} alt="" className="absolute inset-0 -z-20 size-full object-cover object-[center_43%] max-[601px]:object-[59%_center]" />
        <div aria-hidden="true" className="absolute inset-0 -z-10 bg-[linear-gradient(90deg,#0c090bf0,#0c090b66_51%,#0c090b09),linear-gradient(0deg,#0c090be0,transparent_55%)]" />
      </> : <div className="absolute inset-y-0 right-0 -z-10 aspect-square max-w-[62%] after:absolute after:inset-0 after:bg-[linear-gradient(90deg,#151015,transparent_78%),linear-gradient(0deg,#15101591,transparent)]"><TrackArt song={featured} className="size-full rounded-none!" /></div>}
      <Button className="absolute top-3.5 right-3.5 z-10 grid! size-[41px] shrink-0 place-items-center border border-white/40 bg-[radial-gradient(circle_at_25%_20%,#ffe3b5,#e68b83_55%,#8d4d73)] font-[780]! text-[#2e1628] shadow-[0_4px_18px_#0009] hover:brightness-115 max-[601px]:top-2.5 max-[601px]:right-2.5" aria-label="Open listening profile" onClick={openProfile}><span aria-hidden="true">A</span></Button>
      <div className="p-[clamp(56px,6vw,64px)_clamp(19px,4vw,46px)_clamp(19px,4vw,46px)]">
        <span className="text-[.8rem] font-bold text-[#ffbb9f]">{featured.id === '6' ? 'Featured track' : 'Shared track'}</span>
        <h1 id="feature-title" className="my-1.5 text-[clamp(2.55rem,5.5vw,5.6rem)] leading-[.98] font-[780] tracking-[-.075em] text-[#fff7f2]">{featured.title}</h1>
        <p className="text-[#e1d4d0]">{featured.artist}</p>
        <div className="mt-[15px] flex flex-wrap gap-2">
          <Button className="min-h-10 bg-[#fff2e8] px-[15px] text-[#171112] hover:bg-[#ffd1ba]" onClick={() => play(featured)}>{featuredPlaying ? <Pause size={16} fill="currentColor" /> : <Play size={16} fill="currentColor" />}{featuredPlaying ? 'Pause' : 'Play'}</Button>
          <Button className="min-h-10 border border-white/20 bg-white/[0.13] px-[15px] text-[#fff7f3] hover:bg-white/20" onClick={shuffle}><Shuffle size={16} /> Shuffle</Button>
          <Button className="min-h-10 w-10 border border-white/20 bg-white/[0.13] text-[#fff7f3] hover:bg-white/20 aria-pressed:text-[#ffaea9] max-[601px]:w-[37px]" aria-label={`${featuredLiked ? 'Unlike' : 'Like'} ${featured.title}`} aria-pressed={featuredLiked} title="Favorite" onClick={() => toggleLike(featured.id)}><Heart size={17} fill={featuredLiked ? 'currentColor' : 'none'} /></Button>
          <Button className="min-h-10 w-10 border border-white/20 bg-white/[0.13] text-[#fff7f3] hover:bg-white/20 aria-pressed:text-[#ffaea9] max-[601px]:w-[37px]" aria-label={`Share ${featured.title}`} title="Share track" onClick={() => share(featured)}><Share2 size={17} /></Button>
        </div>
      </div>
    </section>
    <section className="mt-2 rounded-[14px] border border-white/[0.08] bg-[#131315] p-5 max-[601px]:p-[11px]" aria-labelledby="picks-heading">
      <h2 id="picks-heading" className="text-[1.18rem] font-[720] tracking-[-.02em]">Featured picks</h2>
      <div className="mt-3 grid grid-cols-4 gap-2.5 max-[601px]:grid-cols-2 max-[601px]:gap-[7px]">
        {songs.slice(0, 4).map(song => {
          const liked = isLiked(song.id)
          const active = playing && activeId === song.id
          return <article className="relative min-w-0" key={song.id}>
            <Button className="grid! w-full min-w-0 justify-stretch! gap-[3px]! p-1 text-left hover:bg-white/[0.07] [&>strong]:truncate [&>small]:truncate [&>small]:text-xs/[1.5] [&>small]:font-normal [&>small]:text-[#c0b9bb]" onClick={() => play(song)} aria-label={`${active ? 'Pause' : 'Play'} ${song.title}`}>
              <span className="relative block aspect-square overflow-hidden rounded-[9px]"><TrackArt song={song} className="size-full" /><span className="absolute right-1.5 bottom-1.5 grid size-[33px] place-items-center rounded-full bg-[#0b090bbd] text-white">{active ? <Pause size={17} fill="currentColor" /> : <Play size={17} fill="currentColor" />}</span></span>
              <strong>{song.title}</strong><small>{song.artist}</small>
            </Button>
            <div className="absolute top-[9px] right-[9px] flex gap-1">
              <Button className="size-8 border border-white/20 bg-[#171118dd] text-[#fff7f4] hover:bg-[#442c3d] aria-pressed:text-[#ffaea9]" aria-label={`${liked ? 'Unlike' : 'Like'} ${song.title}`} aria-pressed={liked} title="Favorite" onClick={() => toggleLike(song.id)}><Heart size={14} fill={liked ? 'currentColor' : 'none'} /></Button>
              <Button className="size-8 border border-white/20 bg-[#171118dd] text-[#fff7f4] hover:bg-[#442c3d] aria-pressed:text-[#ffaea9]" aria-label={`Share ${song.title}`} title="Share track" onClick={() => share(song)}><Share2 size={14} /></Button>
            </div>
          </article>
        })}
      </div>
    </section>
  </>
}
