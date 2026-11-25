import { useEffect, useRef } from 'react'
import type { SiteImage } from '../data/images'

type Props = {
  images: SiteImage[]
  index: number | null
  onClose: () => void
  onPrev: () => void
  onNext: () => void
}

export function Lightbox({ images, index, onClose, onPrev, onNext }: Props) {
  const closeRef = useRef<HTMLButtonElement>(null)
  const open = index !== null
  const image = open ? images[index] : null

  useEffect(() => {
    if (!open) return
    closeRef.current?.focus()
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
      if (e.key === 'ArrowLeft') onPrev()
      if (e.key === 'ArrowRight') onNext()
    }
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = prevOverflow
      window.removeEventListener('keydown', onKey)
    }
  }, [open, onClose, onPrev, onNext])

  if (!open || !image) return null

  return (
    <div
      className="fixed inset-0 z-[80] flex items-center justify-center bg-brand-ink/90 p-3 pt-[max(0.75rem,env(safe-area-inset-top))] pb-[max(0.75rem,env(safe-area-inset-bottom))] sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-label="Image lightbox"
      onClick={onClose}
    >
      <div
        className="relative flex max-h-full w-full max-w-5xl flex-col items-center"
        onClick={(e) => e.stopPropagation()}
      >
        <img
          src={image.src}
          alt={image.alt}
          className="max-h-[70svh] w-auto max-w-full rounded-sm object-contain sm:max-h-[80vh]"
        />
        <p className="mt-4 max-w-xl px-2 text-center text-sm text-brand-paper/80">
          {image.alt}
        </p>
        <p className="mt-1 text-xs uppercase tracking-[0.16em] text-brand-paper/50">
          {index + 1} / {images.length}
        </p>

        <button
          ref={closeRef}
          type="button"
          onClick={onClose}
          className="touch-target absolute right-1 top-1 rounded-full bg-brand-paper/15 px-4 text-xs uppercase tracking-[0.14em] text-brand-paper hover:bg-brand-paper/25 sm:right-0 sm:top-0"
        >
          Close
        </button>

        <button
          type="button"
          onClick={onPrev}
          className="touch-target absolute left-1 top-1/2 flex -translate-y-1/2 items-center justify-center rounded-full bg-brand-paper/15 px-4 text-brand-paper hover:bg-brand-paper/25 sm:left-0"
          aria-label="Previous image"
        >
          ←
        </button>
        <button
          type="button"
          onClick={onNext}
          className="touch-target absolute right-1 top-1/2 flex -translate-y-1/2 items-center justify-center rounded-full bg-brand-paper/15 px-4 text-brand-paper hover:bg-brand-paper/25 sm:right-0"
          aria-label="Next image"
        >
          →
        </button>
      </div>
    </div>
  )
}
