import { useEffect, useRef } from 'react'
import type { ReactNode } from 'react'
import { X } from 'lucide-react'
import { Button } from '../Button/Button'

export function Modal({ title, close, children }: { title: string; close: () => void; children: ReactNode }) {
  const dialog = useRef<HTMLDialogElement>(null)
  useEffect(() => { dialog.current?.showModal() }, [])

  return (
    <dialog ref={dialog} className="modal" aria-labelledby="modal-title" onCancel={event => { event.preventDefault(); close() }}>
      <div className="flex items-center justify-between gap-3">
        <h2 id="modal-title">{title}</h2>
        <Button className="icon-button" onClick={close} aria-label="Close dialog"><X size={19} /></Button>
      </div>
      {children}
    </dialog>
  )
}
