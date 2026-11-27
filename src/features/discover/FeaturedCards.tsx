import { Heart, Pause, Play, Share2, Shuffle } from 'lucide-react'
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
    <section className={`feature-hero ${featured.id === '6' ? '' : 'feature-shared'}`} aria-labelledby="feature-title">
      {featured.id !== '6' && <div className="feature-shared-cover"><TrackArt song={featured} /></div>}
      <Button className="feature-avatar" aria-label="Open listening profile" onClick={openProfile}><span aria-hidden="true">A</span></Button>
      <div className="feature-copy">
        <span className="feature-kicker">{featured.id === '6' ? 'Featured track' : 'Shared track'}</span>
        <h1 id="feature-title">{featured.title}</h1>
        <p>{featured.artist}</p>
        <div className="feature-buttons">
          <Button className="feature-primary" onClick={() => play(featured)}>{featuredPlaying ? <Pause size={16} fill="currentColor" /> : <Play size={16} fill="currentColor" />}{featuredPlaying ? 'Pause' : 'Play'}</Button>
          <Button className="feature-secondary" onClick={shuffle}><Shuffle size={16} /> Shuffle</Button>
          <Button className="feature-secondary feature-icon" aria-label={`${featuredLiked ? 'Unlike' : 'Like'} ${featured.title}`} aria-pressed={featuredLiked} title="Favorite" onClick={() => toggleLike(featured.id)}><Heart size={17} fill={featuredLiked ? 'currentColor' : 'none'} /></Button>
          <Button className="feature-secondary feature-icon" aria-label={`Share ${featured.title}`} title="Share track" onClick={() => share(featured)}><Share2 size={17} /></Button>
        </div>
      </div>
    </section>
    <section className="featured-picks" aria-labelledby="picks-heading">
      <h2 id="picks-heading">Featured picks</h2>
      <div className="pick-grid">
        {songs.slice(0, 4).map(song => {
          const liked = isLiked(song.id)
          const active = playing && activeId === song.id
          return <article className="pick-wrap" key={song.id}>
            <Button className="pick-card" onClick={() => play(song)} aria-label={`${active ? 'Pause' : 'Play'} ${song.title}`}>
              <span className="pick-art"><TrackArt song={song} /><span className="pick-play">{active ? <Pause size={17} fill="currentColor" /> : <Play size={17} fill="currentColor" />}</span></span>
              <strong>{song.title}</strong><small>{song.artist}</small>
            </Button>
            <div className="pick-actions">
              <Button className="pick-action" aria-label={`${liked ? 'Unlike' : 'Like'} ${song.title}`} aria-pressed={liked} title="Favorite" onClick={() => toggleLike(song.id)}><Heart size={14} fill={liked ? 'currentColor' : 'none'} /></Button>
              <Button className="pick-action" aria-label={`Share ${song.title}`} title="Share track" onClick={() => share(song)}><Share2 size={14} /></Button>
            </div>
          </article>
        })}
      </div>
    </section>
  </>
}
