import { useEffect, useState } from 'react'
import { useLocalStorage } from '../../hooks/useLocalStorage'
import type { Song } from '../../types/api.types'

export function usePlayer() {
  const [queue, setQueue] = useState<Song[]>([])
  const [index, setIndex] = useState(0)
  const [playback, setPlayback] = useState({ elapsed: 0, playing: false })
  const [recentPlayed, setRecentPlayed] = useState<Song[]>([])
  const { value: liked, setValue: setLiked } = useLocalStorage<string[]>('afterhours.likes.v1', [])
  const song = queue[index]
  const duration = song?.duration ?? 0
  const { playing, elapsed } = playback

  useEffect(() => {
    if (!playing || !duration) return
    let previous = performance.now()
    const timer = window.setInterval(() => {
      const now = performance.now()
      const delta = (now - previous) / 1000
      previous = now
      setPlayback(current => {
        if (!current.playing) return current
        const elapsed = Math.min(duration, current.elapsed + delta)
        return { elapsed, playing: elapsed < duration }
      })
    }, 200)
    return () => window.clearInterval(timer)
  }, [duration, playing, song?.id])

  function remember(track: Song) {
    setRecentPlayed(current => [track, ...current.filter(item => item.id !== track.id)].slice(0, 8))
  }

  function toggle() {
    if (!song) return
    if (!playing) remember(song)
    setPlayback({ elapsed: elapsed >= duration ? 0 : elapsed, playing: !playing })
  }

  function play(songs: Song[], id: string) {
    const nextIndex = songs.findIndex(item => item.id === id)
    if (nextIndex < 0) return
    if (song?.id === id && songs.length === queue.length && songs.every((item, i) => item.id === queue[i].id)) {
      toggle()
      return
    }
    setQueue(songs)
    setIndex(nextIndex)
    setPlayback({ elapsed: 0, playing: true })
    remember(songs[nextIndex])
  }

  function skip(offset: number) {
    if (!queue.length) return
    const nextIndex = (index + offset + queue.length) % queue.length
    setIndex(nextIndex)
    setPlayback({ elapsed: 0, playing })
    if (playing) remember(queue[nextIndex])
  }

  function seek(value: number) {
    setPlayback(current => ({ elapsed: value, playing: current.playing && value < duration }))
  }

  function toggleLike(id: string) {
    setLiked(current => current.includes(id) ? current.filter(item => item !== id) : [...current, id])
  }

  return { song, playing, play, toggle, skip, elapsed, duration, seek, recentPlayed, toggleLike, isLiked: (id: string) => liked.includes(id) }
}
