import { useLocalStorage } from '../../hooks/useLocalStorage'
import type { Playlist } from '../../types/api.types'

const initialPlaylists: Playlist[] = [
  { id: 'late-night', name: 'Late Night Drive', songIds: ['1', '4', '7'] },
  { id: 'focus', name: 'Deep Focus', songIds: ['2', '9'] },
]

export function usePlaylists() {
  const { value: playlists, setValue, storageError } = useLocalStorage('afterhours.playlists.v1', initialPlaylists)

  function change(id: string, update: (playlist: Playlist) => Playlist) {
    setValue(current => current.map(playlist => playlist.id === id ? update(playlist) : playlist))
  }

  function save(name: string, id?: string) {
    const trimmedName = name.trim()
    if (!trimmedName) return { error: 'Enter a playlist name.' }
    if (playlists.some(item => item.id !== id && item.name.toLowerCase() === trimmedName.toLowerCase())) {
      return { error: 'A playlist with that name already exists.' }
    }
    if (id) {
      change(id, playlist => ({ ...playlist, name: trimmedName }))
      return { id }
    }
    const newId = crypto.randomUUID()
    setValue(current => [...current, { id: newId, name: trimmedName, songIds: [] }])
    return { id: newId }
  }

  function move(id: string, songId: string, offset: number) {
    change(id, playlist => {
      const songIds = [...playlist.songIds]
      const index = songIds.indexOf(songId)
      const destination = index + offset
      if (index < 0 || destination < 0 || destination >= songIds.length) return playlist
      ;[songIds[index], songIds[destination]] = [songIds[destination], songIds[index]]
      return { ...playlist, songIds }
    })
  }

  return {
    playlists, storageError, save, move,
    deletePlaylist: (id: string) => setValue(current => current.filter(item => item.id !== id)),
    addSong: (id: string, songId: string) => change(id, playlist =>
      playlist.songIds.includes(songId) ? playlist : { ...playlist, songIds: [...playlist.songIds, songId] }),
    removeSong: (id: string, songId: string) => change(id, playlist =>
      ({ ...playlist, songIds: playlist.songIds.filter(item => item !== songId) })),
  }
}
