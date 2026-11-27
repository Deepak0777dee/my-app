import { useEffect, useState } from 'react'
import { api } from '../../services/api/axiosInstance'
import type { Song } from '../../types/api.types'

export function useLibrary() {
  const [songs, setSongs] = useState<Song[]>([])
  const [status, setStatus] = useState<'loading' | 'ready' | 'error'>('loading')
  const [attempt, setAttempt] = useState(0)

  useEffect(() => {
    const controller = new AbortController()
    api.get<Song[]>('songs.json', { signal: controller.signal }).then(({ data }) => {
      if (controller.signal.aborted) return
      setSongs(data)
      setStatus('ready')
    }).catch(() => {
      if (!controller.signal.aborted) setStatus('error')
    })
    return () => controller.abort()
  }, [attempt])

  return { songs, status, retry: () => { setStatus('loading'); setAttempt(value => value + 1) } }
}
