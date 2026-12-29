import { useEffect } from 'react'
import { createPortal } from 'react-dom'

export default function Modal({ label, onClose, className, children }) {
  useEffect(() => {
    const onKey = (e) => e.key === 'Escape' && onClose()
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [onClose])

  return createPortal(
    <div onClick={onClose} className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4">
      <div onClick={(e) => e.stopPropagation()} role="dialog" aria-modal="true" aria-label={label}
        className={`relative w-full overflow-y-auto scrollbar-none rounded-2xl bg-[#1e1d16] text-lime-100 ${className}`}>
        <button onClick={onClose} aria-label="Close" className="absolute top-3 right-3 size-9 cursor-pointer rounded-full bg-black/70 text-white">✕</button>
        {children}
      </div>
    </div>,
    document.body
  )
}
