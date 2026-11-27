import { useState } from 'react'
import { Check, ChevronDown, ListMusic, Pencil, Play, Plus, Search, Trash2 } from 'lucide-react'
import { Button } from '../components/ui/Button/Button'
import { Input } from '../components/ui/Input/Input'
import { Modal } from '../components/ui/Modal/Modal'
import { Skeleton } from '../components/ui/Skeleton/Skeleton'
import { EmptyState } from '../components/common/EmptyState'
import { SongRow } from '../features/library/SongRow'
import { useLibrary } from '../features/library/useLibrary'
import { PlayerBar } from '../features/player/PlayerBar'
import { usePlayer } from '../features/player/usePlayer'
import { usePlaylists } from '../features/playlist/usePlaylists'
import { FeaturedCards } from '../features/discover/FeaturedCards'
import { ShareTrack } from '../features/discover/ShareTrack'
import { ExploreGenres } from '../features/discover/ExploreGenres'
import { RightSidebar } from '../features/sidebar/RightSidebar'
import { MainLayout } from '../layouts/MainLayout'
import type { WorkspaceView } from '../types/navigation'
import type { Playlist, Song } from '../types/api.types'
import { formatDuration } from '../utils/formatDuration'

type Dialog = { kind: 'name'; playlist?: Playlist; song?: Song } | { kind: 'delete'; playlist: Playlist } | { kind: 'add'; song: Song } | { kind: 'share'; song: Song } | { kind: 'profile' }

export function HomePage() {
  const { songs, status, retry } = useLibrary()
  const collection = usePlaylists()
  const player = usePlayer()
  const [selected, setSelected] = useState<string>()
  const [query, setQuery] = useState('')
  const [genre, setGenre] = useState('')
  const [view, setView] = useState<WorkspaceView>('home')
  const [dialog, setDialog] = useState<Dialog>()
  const [name, setName] = useState('')
  const [error, setError] = useState('')
  const [notice, setNotice] = useState('')

  const playlist = collection.playlists.find(item => item.id === selected)
  const genres = [...new Set(songs.map(song => song.genre))].sort()
  const search = view === 'search' ? query.trim().toLowerCase() : ''
  const likedSongs = songs.filter(song => player.isLiked(song.id))
  const sharedTrackId = new URLSearchParams(window.location.search).get('track')
  const featured = songs.find(song => song.id === sharedTrackId) ?? songs.find(song => song.id === '6') ?? songs[0]
  const showingGenres = view === 'search' || view === 'explore'

  function navigate(nextView: WorkspaceView) {
    setSelected(undefined)
    setView(nextView)
    setGenre('')
    if (nextView !== 'search') setQuery('')
    window.scrollTo(0, 0)
  }
  const songMap = new Map(songs.map(song => [song.id, song]))
  const visibleSongs = playlist
    ? playlist.songIds.flatMap(id => songMap.get(id) ?? [])
    : view === 'liked' ? likedSongs : songs.filter(song =>
      (!showingGenres || !genre || song.genre === genre) &&
      `${song.title} ${song.artist}`.toLowerCase().includes(search)
    )
  const totalDuration = visibleSongs.reduce((sum, song) => sum + song.duration, 0)
  const totalMinutes = Math.round(totalDuration / 60)

  function openName(item?: Playlist, song?: Song) {
    setName(item?.name ?? '')
    setError('')
    setDialog({ kind: 'name', playlist: item, song })
  }

  return <MainLayout playlists={collection.playlists} selected={playlist?.id} select={id => { setSelected(id); window.scrollTo(0, 0) }}
    view={view} navigate={navigate} likedCount={likedSongs.length} create={() => openName()} player={<PlayerBar player={player} />}
    rightSidebar={<RightSidebar player={player} songs={songs} openLiked={() => navigate('liked')} />}>
    {!playlist && view === 'search' && <section className="view-intro">
      <h1>Search</h1>
      <div className="search-filter-row">
        <label className="search-bar"><Search size={18} /><Input autoFocus type="search" value={query} onChange={event => setQuery(event.target.value)} placeholder="Search tracks or artists" aria-label="Search tracks or artists" /></label>
        <label className="genre-filter">
          <select aria-label="Filter by genre" value={genre} onChange={event => setGenre(event.target.value)}>
            <option value="">All genres</option>{genres.map(item => <option key={item}>{item}</option>)}
          </select><ChevronDown size={16} />
        </label>
      </div>
    </section>}
    {!playlist && view === 'explore' && <section className="view-intro"><h1>Explore</h1><ExploreGenres genres={genres} selected={genre} choose={setGenre} /></section>}
    {!playlist && view === 'liked' && <section className="view-intro"><h1>Liked songs</h1></section>}
    {!playlist && view === 'home' && featured && <FeaturedCards
      songs={songs} featured={featured} activeId={player.song?.id} playing={player.playing}
      isLiked={player.isLiked} toggleLike={player.toggleLike} share={song => setDialog({ kind: 'share', song })} openProfile={() => setDialog({ kind: 'profile' })}
      play={track => player.song?.id === track.id ? player.toggle() : player.play(songs, track.id)}
      shuffle={() => {
        const queue = [...songs]
        for (let index = queue.length - 1; index > 0; index -= 1) {
          const swap = Math.floor(Math.random() * (index + 1))
          const track = queue[index]
          queue[index] = queue[swap]
          queue[swap] = track
        }
        player.play(queue, queue[0].id)
      }} />}

    {/* Playlist hero when viewing a playlist */}
    {playlist && <section className="playlist-hero">
      <div className="playlist-hero-content">
        <h1>{playlist.name}</h1>
        <p>{visibleSongs.length} {visibleSongs.length === 1 ? 'song' : 'songs'} · {totalMinutes} min</p>
        <div className="playlist-hero-actions">
          <Button className="primary-button" disabled={!visibleSongs.length} onClick={() => player.play(visibleSongs, visibleSongs[0].id)}>
            <Play size={16} /> Play All
          </Button>
          <Button className="secondary-button" onClick={() => openName(playlist)}><Pencil size={15} /> Rename</Button>
          <Button className="secondary-button" onClick={() => setDialog({ kind: 'delete', playlist })}><Trash2 size={15} /> Delete</Button>
          <Button className="secondary-button" onClick={() => navigate('home')}><Plus size={15} /> Browse tracks</Button>
        </div>
      </div>
    </section>}

    <h2 id="tracks-heading" className="tracks-heading">{playlist ? 'Playlist tracks' : view === 'search' ? 'Search results' : view === 'explore' && genre ? genre + ' tracks' : 'All tracks'}</h2>
    {/* Track count summary */}
    {status === 'ready' && visibleSongs.length > 0 && (
      <p className="track-summary">
        {visibleSongs.length} {visibleSongs.length === 1 ? 'track' : 'tracks'}
        {playlist ? ' in this playlist' : ' available'}
        {' · '}{formatDuration(totalDuration)} total
      </p>
    )}

    {/* Song list */}
    <section className="track-section" aria-labelledby="tracks-heading">
      {collection.storageError && <p className="form-error" role="alert">Playlist changes could not be saved.</p>}
      <div className="sr-only" role="status">{notice}</div>

      {status === 'loading' ? <Skeleton /> :
        status === 'error' ? <EmptyState title="Could not load tracks" description="Try loading the song library again." action={<Button className="secondary-button" onClick={retry}>Retry</Button>} /> :
        visibleSongs.length === 0 ? <EmptyState title={playlist ? 'This playlist is empty' : view === 'liked' ? 'No liked songs yet' : 'No tracks found'} description={playlist ? 'Add a track from the song library to get started.' : view === 'liked' ? 'Use the heart beside a track to save it here.' : 'Try another search or clear the genre filter.'} action={playlist || view === 'liked' ? <Button className="secondary-button" onClick={() => navigate('home')}>Go to library</Button> : <Button className="secondary-button" onClick={() => { setQuery(''); setGenre('') }}>Clear filters</Button>} /> :
        <div className="track-list">
          <ol aria-label={playlist ? 'Playlist tracks' : 'Library tracks'}>
            {visibleSongs.map((song, index) => (
              <SongRow
                key={song.id}
                song={song}
                index={index}
                active={player.song?.id === song.id}
                playing={player.song?.id === song.id && player.playing}
                play={() => player.song?.id === song.id ? player.toggle() : player.play(visibleSongs, song.id)}
                liked={player.isLiked(song.id)}
                onToggleLike={() => player.toggleLike(song.id)}
                actions={!playlist && <Button className="icon-button add-button" aria-label={`Add ${song.title} to playlist`} onClick={() => setDialog({ kind: 'add', song })}><Plus size={17} /></Button>}
                reorder={playlist ? (offset => collection.move(playlist.id, song.id, offset)) : undefined}
                remove={playlist ? (() => collection.removeSong(playlist.id, song.id)) : undefined}
                last={index === visibleSongs.length - 1}
              />
            ))}
          </ol>
        </div>
      }
    </section>

    {dialog?.kind === 'share' && <ShareTrack song={dialog.song} close={() => setDialog(undefined)} />}
    {dialog?.kind === 'profile' && <Modal title="Listening profile" close={() => setDialog(undefined)}>
      <div className="profile-summary">
        <span className="profile-avatar" aria-hidden="true">A</span>
        <div><strong>Afterhours listener</strong><p>{collection.playlists.length} {collection.playlists.length === 1 ? 'playlist' : 'playlists'} · {likedSongs.length} {likedSongs.length === 1 ? 'favorite' : 'favorites'}</p></div>
      </div>
      <div className="modal-actions">
        <Button className="secondary-button" onClick={() => { setDialog(undefined); navigate('explore') }}>Explore genres</Button>
        <Button className="primary-button" onClick={() => { setDialog(undefined); navigate('liked') }}>Open favorites</Button>
      </div>
    </Modal>}
    {dialog?.kind === 'name' && <Modal title={dialog.playlist ? 'Rename playlist' : 'Create playlist'} close={() => setDialog(undefined)}>
      <form onSubmit={event => {
        event.preventDefault()
        const result = collection.save(name, dialog.playlist?.id)
        if (result.error) { setError(result.error); return }
        if (dialog.song && result.id) collection.addSong(result.id, dialog.song.id)
        setSelected(result.id)
        setDialog(undefined)
      }}>
        <label className="form-label" htmlFor="playlist-name">Playlist name</label>
        <Input id="playlist-name" value={name} onChange={event => { setName(event.target.value); setError('') }} autoFocus required maxLength={64} placeholder="e.g. Sunday listening" aria-invalid={!!error} aria-describedby={error ? 'name-error' : undefined} />
        {error && <p className="form-error" id="name-error" role="alert">{error}</p>}
        <div className="modal-actions"><Button className="secondary-button" onClick={() => setDialog(undefined)}>Cancel</Button><Button className="primary-button" type="submit">{dialog.playlist ? 'Save changes' : 'Create playlist'}</Button></div>
      </form>
    </Modal>}

    {dialog?.kind === 'delete' && <Modal title="Delete playlist?" close={() => setDialog(undefined)}>
      <p className="modal-description">Delete <strong>{dialog.playlist.name}</strong> and its track order? The songs will still be available in your library.</p>
      <div className="modal-actions"><Button className="secondary-button" autoFocus onClick={() => setDialog(undefined)}>Cancel</Button><Button className="danger-button" onClick={() => {
        collection.deletePlaylist(dialog.playlist.id)
        navigate('home')
        setDialog(undefined)
      }}>Delete playlist</Button></div>
    </Modal>}

    {dialog?.kind === 'add' && <Modal title="Add to playlist" close={() => setDialog(undefined)}>
      <p className="modal-description">{dialog.song.title} · {dialog.song.artist}</p>
      <div className="add-destinations">{collection.playlists.map(item => {
        const added = item.songIds.includes(dialog.song.id)
        return <Button key={item.id} className="destination" disabled={added} onClick={() => {
          collection.addSong(item.id, dialog.song.id)
          setNotice(`Added ${dialog.song.title} to ${item.name}`)
          setDialog(undefined)
        }}><ListMusic size={18} /><span>{item.name}</span>{added ? <Check size={17} aria-label="Already added" /> : <Plus size={17} />}</Button>
      })}</div>
      <div className="modal-actions"><Button className="primary-button" onClick={() => openName(undefined, dialog.song)}><Plus size={17} /> Create playlist</Button></div>
    </Modal>}
  </MainLayout>
}
