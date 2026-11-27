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

const pageHeading = 'text-[clamp(2rem,5vw,3.4rem)] leading-[1.12] font-[760] tracking-[-.06em] wrap-anywhere'
const introPanel = 'rounded-[14px] border border-white/[0.08] bg-[#131315] p-5 max-[601px]:p-[11px]'
const modalActions = 'mt-[18px] flex flex-wrap justify-end gap-2'
const modalDescription = 'mt-3 text-[.95rem] wrap-anywhere text-[#c0b9bb]'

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
    {!playlist && view === 'search' && <section className={introPanel}>
      <h1 className={pageHeading}>Search</h1>
      <div className="mt-[15px] flex flex-wrap items-center gap-2.5 max-[601px]:flex-col max-[601px]:items-stretch">
        <label className="flex min-w-0 max-w-120 flex-[1_1_260px] items-center gap-2.5 rounded-full border border-white/[0.08] bg-[#19191c] pr-3.5 pl-4 backdrop-blur-[20px] focus-within:border-[#ff9c75] focus-within:shadow-[0_0_0_3px_#ff9c7528] max-[601px]:w-full max-[601px]:max-w-full max-[601px]:flex-none"><Search className="shrink-0 text-[#c0b9bb]" size={18} /><Input className="flex-1 rounded-none! border-0! bg-transparent! px-0! text-[.9rem]! focus:shadow-none! focus-visible:outline-none!" autoFocus type="search" value={query} onChange={event => setQuery(event.target.value)} placeholder="Search tracks or artists" aria-label="Search tracks or artists" /></label>
        <label className="relative flex items-center rounded-full border border-white/[0.08] bg-[#19191c] backdrop-blur-[20px] hover:border-white/[0.14] focus-within:border-[#ff9c75] focus-within:shadow-[0_0_0_3px_#ff9c7528]">
          <select className="min-h-10 w-full cursor-pointer appearance-none rounded-[inherit] bg-transparent pr-8 pl-3.5 text-sm/[1.5] outline-none [&>option]:bg-[#18181b]" aria-label="Filter by genre" value={genre} onChange={event => setGenre(event.target.value)}>
            <option value="">All genres</option>{genres.map(item => <option key={item}>{item}</option>)}
          </select><ChevronDown className="pointer-events-none absolute right-2.5 text-[#c0b9bb]" size={16} />
        </label>
      </div>
    </section>}
    {!playlist && view === 'explore' && <section className={introPanel}><h1 className={pageHeading}>Explore</h1><ExploreGenres genres={genres} selected={genre} choose={setGenre} /></section>}
    {!playlist && view === 'liked' && <section className={introPanel}><h1 className={pageHeading}>Liked songs</h1></section>}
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
    {playlist && <section className="mb-6 rounded-2xl border border-white/[0.08] bg-[#19191c] px-8 py-7 backdrop-blur-[20px] max-[481px]:p-5">
      <div>
        <h1 className={pageHeading}>{playlist.name}</h1>
        <p className="mt-1 text-[.9rem] text-[#c0b9bb]">{visibleSongs.length} {visibleSongs.length === 1 ? 'song' : 'songs'} · {totalMinutes} min</p>
        <div className="mt-4 flex flex-wrap gap-2.5">
          <Button variant="primary" disabled={!visibleSongs.length} onClick={() => player.play(visibleSongs, visibleSongs[0].id)}>
            <Play size={16} /> Play All
          </Button>
          <Button variant="secondary" onClick={() => openName(playlist)}><Pencil size={15} /> Rename</Button>
          <Button variant="secondary" onClick={() => setDialog({ kind: 'delete', playlist })}><Trash2 size={15} /> Delete</Button>
          <Button variant="secondary" onClick={() => navigate('home')}><Plus size={15} /> Browse tracks</Button>
        </div>
      </div>
    </section>}

    <h2 id="tracks-heading" className="mx-[13px] mt-4 text-[1.18rem] font-[720] tracking-[-.02em]">{playlist ? 'Playlist tracks' : view === 'search' ? 'Search results' : view === 'explore' && genre ? genre + ' tracks' : 'All tracks'}</h2>
    {/* Track count summary */}
    {status === 'ready' && visibleSongs.length > 0 && (
      <p className="mx-[13px] mt-1 mb-[9px] text-[.85rem] text-[#c0b9bb]">
        {visibleSongs.length} {visibleSongs.length === 1 ? 'track' : 'tracks'}
        {playlist ? ' in this playlist' : ' available'}
        {' · '}{formatDuration(totalDuration)} total
      </p>
    )}

    {/* Song list */}
    <section className="mt-[5px] rounded-[14px] border border-white/[0.08] bg-[#131315] p-[5px]" aria-labelledby="tracks-heading">
      {collection.storageError && <p className="my-2 text-sm/[1.5] text-[#ff6b6b]" role="alert">Playlist changes could not be saved.</p>}
      <div className="sr-only" role="status">{notice}</div>

      {status === 'loading' ? <Skeleton /> :
        status === 'error' ? <EmptyState title="Could not load tracks" description="Try loading the song library again." action={<Button variant="secondary" onClick={retry}>Retry</Button>} /> :
        visibleSongs.length === 0 ? <EmptyState title={playlist ? 'This playlist is empty' : view === 'liked' ? 'No liked songs yet' : 'No tracks found'} description={playlist ? 'Add a track from the song library to get started.' : view === 'liked' ? 'Use the heart beside a track to save it here.' : 'Try another search or clear the genre filter.'} action={playlist || view === 'liked' ? <Button variant="secondary" onClick={() => navigate('home')}>Go to library</Button> : <Button variant="secondary" onClick={() => { setQuery(''); setGenre('') }}>Clear filters</Button>} /> :
        <div>
          <ol className="flex list-none flex-col" aria-label={playlist ? 'Playlist tracks' : 'Library tracks'}>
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
                actions={!playlist && <Button variant="icon" className="bg-white/[0.04]" aria-label={`Add ${song.title} to playlist`} onClick={() => setDialog({ kind: 'add', song })}><Plus size={17} /></Button>}
                reorder={playlist ? (offset => {
                  collection.move(playlist.id, song.id, offset)
                  setNotice(`${song.title} moved to position ${index + offset + 1} of ${visibleSongs.length}.`)
                }) : undefined}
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
      <div className="mt-4 flex items-center gap-[11px]">
        <span className="grid size-[41px] shrink-0 place-items-center rounded-full border border-white/40 bg-[radial-gradient(circle_at_25%_20%,#ffe3b5,#e68b83_55%,#8d4d73)] font-[780] text-[#2e1628] shadow-[0_4px_18px_#0009]" aria-hidden="true">A</span>
        <div><strong>Afterhours listener</strong><p className="text-[.85rem] text-[#c0b9bb]">{collection.playlists.length} {collection.playlists.length === 1 ? 'playlist' : 'playlists'} · {likedSongs.length} {likedSongs.length === 1 ? 'favorite' : 'favorites'}</p></div>
      </div>
      <div className={modalActions}>
        <Button variant="secondary" onClick={() => { setDialog(undefined); navigate('explore') }}>Explore genres</Button>
        <Button variant="primary" onClick={() => { setDialog(undefined); navigate('liked') }}>Open favorites</Button>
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
        <label className="mt-[15px] mb-1.5 block text-sm/[1.5]" htmlFor="playlist-name">Playlist name</label>
        <Input id="playlist-name" value={name} onChange={event => { setName(event.target.value); setError('') }} autoFocus required maxLength={64} placeholder="e.g. Sunday listening" aria-invalid={!!error} aria-describedby={error ? 'name-error' : undefined} />
        {error && <p className="my-2 text-sm/[1.5] text-[#ff6b6b]" id="name-error" role="alert">{error}</p>}
        <div className={modalActions}><Button variant="secondary" onClick={() => setDialog(undefined)}>Cancel</Button><Button variant="primary" type="submit">{dialog.playlist ? 'Save changes' : 'Create playlist'}</Button></div>
      </form>
    </Modal>}

    {dialog?.kind === 'delete' && <Modal title="Delete playlist?" close={() => setDialog(undefined)}>
      <p className={modalDescription}>Delete <strong>{dialog.playlist.name}</strong> and its track order? The songs will still be available in your library.</p>
      <div className={modalActions}><Button variant="secondary" autoFocus onClick={() => setDialog(undefined)}>Cancel</Button><Button variant="danger" onClick={() => {
        collection.deletePlaylist(dialog.playlist.id)
        navigate('home')
        setDialog(undefined)
      }}>Delete playlist</Button></div>
    </Modal>}

    {dialog?.kind === 'add' && <Modal title="Add to playlist" close={() => setDialog(undefined)}>
      <p className={modalDescription}>{dialog.song.title} · {dialog.song.artist}</p>
      <div className="mt-3 grid gap-[5px]">{collection.playlists.map(item => {
        const added = item.songIds.includes(dialog.song.id)
        return <Button key={item.id} className="min-h-[41px] justify-start! rounded-lg! bg-white/[0.04] px-3 py-2 enabled:hover:bg-white/[0.08] [&>span]:min-w-0 [&>span]:flex-1 [&>span]:text-left [&>span]:wrap-anywhere" disabled={added} onClick={() => {
          collection.addSong(item.id, dialog.song.id)
          setNotice(`Added ${dialog.song.title} to ${item.name}`)
          setDialog(undefined)
        }}><ListMusic size={18} /><span>{item.name}</span>{added ? <Check size={17} aria-label="Already added" /> : <Plus size={17} />}</Button>
      })}</div>
      <div className={modalActions}><Button variant="primary" onClick={() => openName(undefined, dialog.song)}><Plus size={17} /> Create playlist</Button></div>
    </Modal>}
  </MainLayout>
}
