import { useState } from 'react'
import type { Song } from '../../types/api.types'

export function usePlayer() {
  const [queue, setQueue] = useState<Song[]>([])
  const [index, setIndex] = useState(0)
  const [playing, setPlaying] = useState(false)
  const song = queue[index]

  function play(songs: Song[], id: string) {
    const nextIndex = songs.findIndex(item => item.id === id)
    if (nextIndex < 0) return
    if (song?.id === id && songs.length === queue.length && songs.every((item, i) => item.id === queue[i].id)) {
      setPlaying(value => !value)
      return
    }
    setQueue(songs)
    setIndex(nextIndex)
    setPlaying(true)
  }

  return {
    song, playing, play,
    toggle: () => { if (song) setPlaying(value => !value) },
    skip: (offset: number) => { if (queue.length) setIndex(value => (value + offset + queue.length) % queue.length) },
  }
}
