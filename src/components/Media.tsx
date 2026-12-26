import { useState, type ImgHTMLAttributes } from 'react'

interface LogoProps {
  className?: string
  floating?: boolean
}

// Uses the provided Bean Bowl Studios logo at /public/images/logo.png.
// Falls back to a minimal styled placeholder if the file hasn't been added yet.
export default function Logo({ className = '', floating = false }: LogoProps) {
  const [failed, setFailed] = useState(false)

  if (failed) {
    return (
      <div
        className={`flex items-center justify-center rounded-full border-4 border-black bg-surface-2 text-xs font-bold tracking-wide text-muted ${className}`}
      >
        LOGO
      </div>
    )
  }

  return (
    <img
      src="/public/images/logo.png"
      alt="Bean Bowl Studios"
      onError={() => setFailed(true)}
      className={`${className} ${floating ? 'animate-float-slow' : ''}`}
    />
  )
}

export function AvatarImage({
  src,
  alt,
  className = '',
  ...rest
}: { src?: string; alt: string; className?: string } & ImgHTMLAttributes<HTMLImageElement>) {
  const [failed, setFailed] = useState(!src)

  if (failed || !src) {
    return (
      <div
        className={`flex items-center justify-center rounded-full border-4 border-black bg-surface-2 text-[11px] font-bold uppercase tracking-wide text-muted ${className}`}
      >
        Avatar
      </div>
    )
  }

  return (
    <img
      src={src}
      alt={alt}
      onError={() => setFailed(true)}
      className={`rounded-full border-4 border-black bg-surface-2 object-contain object-top p-1 ${className}`}
      {...rest}
    />
  )
}

export function ProjectMedia({ src, alt }: { src?: string; alt: string }) {
  const [failed, setFailed] = useState(!src)

  if (failed || !src) {
    return (
      <div className="flex h-48 w-full items-center justify-center rounded-2xl border-3 border-dashed border-surface-2 bg-surface text-sm font-bold uppercase tracking-wide text-muted sm:h-56">
        Project Image
      </div>
    )
  }

  return (
    <img
      src={src}
      alt={alt}
      onError={() => setFailed(true)}
      className="h-48 w-full rounded-2xl border-3 border-black object-cover sm:h-56"
    />
  )
}
