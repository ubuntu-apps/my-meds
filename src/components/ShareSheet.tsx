import { useLayoutEffect, useRef, useState } from 'react'
import { Mail, MessageSquare, X } from 'lucide-react'
import { APP_URL, shareApp } from '../lib/shareApp'
import type { ShareResult, ShareVariant } from '../lib/shareApp'
import { AppQrCode } from './AppQrCode'
import { IconButton } from './ui'

const SHARE_NOTES: Record<ShareResult, string> = {
  shared: '',
  cancelled: '',
  copied: 'Copied. Paste it into a message or email.',
  unsupported: "Couldn't share from this browser. Use the QR code or the address above.",
}

export function ShareSheet({ onClose }: { onClose: () => void }) {
  const dialogRef = useRef<HTMLDialogElement>(null)
  const [note, setNote] = useState('')

  // As a modal dialog the browser keeps keyboard focus inside and closes it on Escape. A
  // layout effect, so close() runs while it is still on the page and focus goes back to the button.
  useLayoutEffect(() => {
    const dialog = dialogRef.current
    dialog?.showModal()
    const { style } = document.body
    const previous = style.overflow
    style.overflow = 'hidden'
    return () => {
      style.overflow = previous
      dialog?.close()
    }
  }, [])

  const handleShare = async (variant: ShareVariant) => {
    setNote('')
    const result = await shareApp(variant)
    if (result === 'shared') onClose()
    else setNote(SHARE_NOTES[result])
  }

  return (
    <dialog
      ref={dialogRef}
      className="modal share"
      aria-labelledby="share-title"
      onCancel={(e) => {
        e.preventDefault()
        onClose()
      }}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose()
      }}
    >
      <div className="modal__panel">
        <header className="modal__header">
          <h2 id="share-title">Share My Meds</h2>
          <IconButton label="Close" onClick={onClose}>
            <X size={20} />
          </IconButton>
        </header>

        <div className="share__qr">
          <AppQrCode />
          <p>Point a phone's camera at the code to open My Meds.</p>
          <p className="share__address">{APP_URL.replace(/^https:\/\/|\/$/g, '')}</p>
        </div>

        <div className="share__actions">
          <button type="button" className="share__option" onClick={() => void handleShare('text')}>
            <MessageSquare size={22} aria-hidden />
            <span>
              <strong>Text message</strong>
              Short summary with the link
            </span>
          </button>
          <button type="button" className="share__option" onClick={() => void handleShare('full')}>
            <Mail size={22} aria-hidden />
            <span>
              <strong>Email or other</strong>
              The link and how to install it
            </span>
          </button>
        </div>
        <p className={`share__note${note ? ' is-result' : ''}`} role="status">
          {note || 'Your medications are never included.'}
        </p>
      </div>
    </dialog>
  )
}
