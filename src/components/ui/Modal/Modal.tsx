import { useEffect, useRef } from 'react'
import type { ReactNode } from 'react'
import { X } from 'lucide-react'
import { Button } from '../Button/Button'

export function Modal({ title, close, children }: { title: string; close: () => void; children: ReactNode }) {
  const dialog = useRef<HTMLDialogElement>(null)
  useEffect(() => { dialog.current?.showModal() }, [])

  return (
    <dialog ref={dialog} className="m-auto max-h-[calc(100dvh-32px)] w-[min(440px,calc(100%-32px))] overflow-y-auto rounded-[20px] border border-white/[0.08] bg-[rgba(28,23,40,0.95)] p-6 text-[#f7f4f3] shadow-[0_24px_80px_#0008] backdrop-blur-[30px] backdrop:bg-[rgba(8,5,15,0.7)] backdrop:backdrop-blur-md" aria-labelledby="modal-title" onCancel={event => { event.preventDefault(); close() }}>
      <div className="flex items-center justify-between gap-3">
        <h2 id="modal-title" className="m-0 min-w-0 wrap-anywhere text-xl/[1.5] font-[720]">{title}</h2>
        <Button variant="icon" className="ml-auto rounded-full!" onClick={close} aria-label="Close dialog"><X size={19} /></Button>
      </div>
      {children}
    </dialog>
  )
}
