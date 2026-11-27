import { useState } from 'react'
import { Button } from '../../components/ui/Button/Button'
import { Input } from '../../components/ui/Input/Input'
import { Modal } from '../../components/ui/Modal/Modal'
import type { Song } from '../../types/api.types'

export function ShareTrack({ song, close }: { song: Song; close: () => void }) {
  const [status, setStatus] = useState('')
  const url = new URL(window.location.pathname, window.location.origin)
  url.searchParams.set('track', song.id)

  return <Modal title="Share track" close={close}>
    <p className="mt-3 text-[.95rem] wrap-anywhere text-[#c0b9bb]">{song.title} · {song.artist}</p>
    <label className="mt-[15px] mb-1.5 block text-sm/[1.5]" htmlFor="share-link">Track link</label>
    <Input id="share-link" value={url.href} readOnly autoFocus onFocus={event => event.currentTarget.select()} />
    <p className="mt-1.5 min-h-[1.2em] text-[.85rem] text-[#c0b9bb]" role="status">{status}</p>
    <div className="mt-[18px] flex flex-wrap justify-end gap-2">
      <Button variant="primary" onClick={async () => {
        try {
          await navigator.clipboard.writeText(url.href)
          setStatus('Link copied.')
        } catch {
          setStatus('Select the link and copy it manually.')
        }
      }}>Copy link</Button>
    </div>
  </Modal>
}
