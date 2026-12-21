'use client';
import { useRef, useState } from 'react';

type Img = { src: string; alt: string };

// Thumbnails + click-to-zoom lightbox. `variant="large"` for project pages.
// The lightbox is a native <dialog>: showModal() traps focus, Escape closes it, focus returns to the thumbnail.
export default function Gallery({ images, variant = 'thumbs' }: { images: Img[]; variant?: 'thumbs' | 'large' }) {
  const [open, setOpen] = useState<Img | null>(null);
  const dialog = useRef<HTMLDialogElement>(null);

  const show = (img: Img) => { setOpen(img); dialog.current?.showModal(); };

  return (
    <>
      <div className={variant === 'large' ? `grid gap-4 ${images.length > 1 ? 'sm:grid-cols-2' : ''}` : 'flex gap-3 mt-5 overflow-x-auto pb-1'}>
        {images.map(img => (
          <button key={img.src} onClick={() => show(img)} aria-label={`ขยายภาพ: ${img.alt}`} className="relative group flex-shrink-0 cursor-zoom-in text-left rounded-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-mint">
            <img
              src={img.src}
              alt={img.alt}
              loading="lazy"
              className={`${variant === 'large' ? 'w-full max-h-[420px] object-contain bg-card' : 'w-44 h-32 object-cover'} rounded-xl border border-fg/8 group-hover:border-fg/20 transition-colors duration-150`}
            />
            {variant === 'large' && <span className="block mt-2 text-xs text-fg-3">{img.alt}</span>}
          </button>
        ))}
      </div>
      <dialog
        ref={dialog}
        aria-label={open?.alt}
        onClose={() => setOpen(null)}
        onClick={() => dialog.current?.close()}
        className="fixed inset-0 m-0 p-0 w-screen h-screen max-w-none max-h-none bg-deep/90 cursor-zoom-out open:flex items-center justify-center open:animate-[fadeScale_0.2s_var(--ease-out)] backdrop:bg-transparent"
      >
        {open && <img src={open.src} alt={open.alt} className="max-w-[90vw] max-h-[90vh] object-contain rounded-xl" />}
        <button autoFocus onClick={() => dialog.current?.close()} aria-label="ปิด" className="absolute top-6 right-6 w-10 h-10 rounded-lg bg-raised border border-fg/8 hover:bg-fg/10 text-fg text-xl transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-mint">&times;</button>
      </dialog>
    </>
  );
}
