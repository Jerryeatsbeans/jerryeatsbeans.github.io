// Abstract CSS-only decorative shapes: circles, blobs, stars, and dots. No artwork or mascots.

export function Blob({ className = '' }: { className?: string }) {
  return (
    <div
      className={`absolute rounded-[40%_60%_55%_45%/50%_45%_55%_50%] ${className}`}
      aria-hidden="true"
    />
  )
}

export function Dot({ className = '' }: { className?: string }) {
  return <div className={`absolute rounded-full ${className}`} aria-hidden="true" />
}

export function Square({ className = '' }: { className?: string }) {
  return <div className={`absolute rounded-lg ${className}`} aria-hidden="true" />
}

export function Star({ className = '' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      className={`absolute ${className}`}
      aria-hidden="true"
    >
      <path d="M12 0l2.6 8.1H23l-6.9 5 2.6 8.1L12 16.2l-6.7 4.9 2.6-8.1L1 8.1h8.4L12 0Z" />
    </svg>
  )
}
