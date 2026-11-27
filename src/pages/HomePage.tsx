import { useState } from 'react'
import { AudioLines, Check, ChevronDown, Clock3, Disc3, ListMusic, Pencil, Play, Plus, Search, Trash2 } from 'lucide-react'
import { EmptyState } from '../components/common/EmptyState'
import { Button } from '../components/ui/Button/Button'
import { Input } from '../components/ui/Input/Input'
import { Modal } from '../components/ui/Modal/Modal'
import { Skeleton } from '../components/ui/Skeleton/Skeleton'
import { SongRow } from '../features/library/SongRow'
import { useLibrary } from '../features/library/useLibrary'
import { PlayerBar } from '../features/player/PlayerBar'
import { usePlayer } from '../features/player/usePlayer'
import { usePlaylists } from '../features/playlist/usePlaylists'
import { MainLayout } from '../layouts/MainLayout'
import type { Playlist, Song } from '../types/api.types'
import { formatDuration } from '../utils/formatDuration'

type Dialog = { kind: 'name'; playlist?: Playlist; song?: Song } | { kind: 'delete'; playlist: Playlist } | { kind: 'add'; song: Song }

export function HomePage() {
  const { songs, status, retry } = useLibrary()
  const collection = usePlaylists()
  const player = usePlayer()
  const [selected, setSelected] = useState<string>()
  const [query, setQuery] = useState('')
  const [genre, setGenre] = useState('')
  const [dialog, setDialog] = useState<Dialog>()
  const [name, setName] = useState('')
  const [error, setError] = useState('')
  const [notice, setNotice] = useState('')
  const playlist = collection.playlists.find(item => item.id === selected)
  const genres = [...new Set(songs.map(song => song.genre))].sort()
  const search = query.trim().toLowerCase()
  const songMap = new Map(songs.map(song => [song.id, song]))
  const visibleSongs = playlist
    ? playlist.songIds.flatMap(id => songMap.get(id) ?? [])
    : songs.filter(song => (!genre || song.genre === genre) && `${song.title} ${song.artist}`.toLowerCase().includes(search))
  const duration = visibleSongs.reduce((total, song) => total + song.duration, 0)

  function openName(item?: Playlist, song?: Song) {
    setName(item?.name ?? '')
    setError('')
    setDialog({ kind: 'name', playlist: item, song })
  }

  return <MainLayout playlists={collection.playlists} selected={playlist?.id} select={setSelected} create={() => openName()} player={<PlayerBar player={player} />}>
    <header className="topbar"><span><AudioLines size={17} /> Workspace <span className="breadcrumb-slash">/</span> <strong>{playlist ? 'Playlists' : 'Library'}</strong></span><Button className="primary-button" onClick={() => openName()}><Plus size={18} /> New playlist</Button></header>
    <section className="hero">
      <div className="hero-vinyl" aria-hidden="true"><span /><i /></div>
      <div className="hero-content">
        <div className="hero-label">{playlist ? <ListMusic size={15} /> : <Disc3 size={15} />}{playlist ? 'Your playlist' : 'Your collection'}</div>
        <h1>{playlist?.name ?? 'Song Library'}</h1>
        <p>{playlist ? `${visibleSongs.length} ${visibleSongs.length === 1 ? 'song' : 'songs'} · ${formatDuration(duration)} total` : 'Browse your tracks and build playlists for every mood.'}</p>
        {playlist && <div className="hero-actions">
          <Button className="primary-button" disabled={!visibleSongs.length} onClick={() => player.play(visibleSongs, visibleSongs[0].id)}><Play size={16} /> Play</Button>
          <Button className="secondary-button" onClick={() => openName(playlist)}><Pencil size={15} /> Rename</Button>
          <Button className="secondary-button" onClick={() => setDialog({ kind: 'delete', playlist })}><Trash2 size={15} /> Delete</Button>
        </div>}
      </div>
    </section>

    <section className="track-section" aria-labelledby="tracks-heading">
      <div className="section-head">
        <div><h2 id="tracks-heading">{playlist ? 'Playlist tracks' : 'All tracks'}</h2><p>{status === 'ready' ? `${visibleSongs.length} ${visibleSongs.length === 1 ? 'track' : 'tracks'}${playlist ? ' in this playlist' : ' available'}` : 'Song collection'}</p></div>
        {!playlist && <div className="filters">
          <label className="search-box"><Search size={18} /><Input type="search" value={query} onChange={event => setQuery(event.target.value)} placeholder="Search tracks or artists" aria-label="Search tracks or artists" /></label>
          <label className="genre-filter"><select aria-label="Filter by genre" value={genre} onChange={event => setGenre(event.target.value)}><option value="">All genres</option>{genres.map(item => <option key={item}>{item}</option>)}</select><ChevronDown size={16} /></label>
        </div>}
        {playlist && <Button className="secondary-button" onClick={() => setSelected(undefined)}><Plus size={17} /> Browse tracks</Button>}
      </div>
      {collection.storageError && <p className="form-error" role="alert">Playlist changes could not be saved to this browser.</p>}
      <div className="sr-only" role="status">{notice}</div>
      {status === 'loading' ? <Skeleton /> : status === 'error' ? <EmptyState title="Could not load tracks" description="Try loading the song library again." action={<Button className="secondary-button" onClick={retry}>Retry</Button>} /> : visibleSongs.length === 0
        ? <EmptyState title={playlist ? 'This playlist is empty' : 'No tracks found'} description={playlist ? 'Add a track from the song library to get started.' : 'Try another search or clear the genre filter.'} action={playlist ? <Button className="secondary-button" onClick={() => setSelected(undefined)}>Go to library</Button> : <Button className="secondary-button" onClick={() => { setQuery(''); setGenre('') }}>Clear filters</Button>} />
        : <div className={`track-table ${playlist ? 'playlist-table' : ''}`}>
          <div className="table-head" aria-hidden="true"><span>#</span><span>Title</span><span className="genre">Genre</span><span className="duration"><Clock3 size={16} /></span><span /></div>
          <ol aria-label={playlist ? 'Playlist tracks' : 'Library tracks'}>
            {visibleSongs.map((song, index) => <SongRow key={song.id} song={song} index={index} active={player.song?.id === song.id} playing={player.song?.id === song.id && player.playing} play={() => player.play(visibleSongs, song.id)}
              actions={!playlist && <Button className="icon-button add-button" aria-label={`Add ${song.title} to playlist`} onClick={() => setDialog({ kind: 'add', song })}><Plus size={19} /></Button>}
              reorder={playlist && (offset => collection.move(playlist.id, song.id, offset))}
              remove={playlist && (() => collection.removeSong(playlist.id, song.id))}
              last={index === visibleSongs.length - 1}
            />)}
          </ol>
        </div>}
    </section>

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
        setSelected(undefined)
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
