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
    <p className="modal-description">{song.title} · {song.artist}</p>
    <label className="form-label" htmlFor="share-link">Track link</label>
    <Input id="share-link" value={url.href} readOnly autoFocus onFocus={event => event.currentTarget.select()} />
    <p className="share-status" role="status">{status}</p>
    <div className="modal-actions">
      <Button className="primary-button" onClick={async () => {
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
