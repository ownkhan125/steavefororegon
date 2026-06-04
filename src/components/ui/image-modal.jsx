'use client'

import Image from 'next/image'

import Modal from './modal'

export default function ImageModal({ open, src, alt, caption, onClose }) {
  return (
    <Modal open={open} onClose={onClose} title={caption} eyebrow="Portrait" size="xl">
      <div className="relative aspect-[4/5] w-full overflow-hidden rounded-2xl border border-line">
        {src && (
          <Image
            src={src}
            alt={alt || ''}
            fill
            sizes="(min-width: 768px) 600px, 100vw"
            className="object-cover"
          />
        )}
      </div>
    </Modal>
  )
}
