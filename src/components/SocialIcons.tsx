interface IconProps {
  className?: string
}

export function DiscordIcon({ className = 'h-5 w-5' }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M20.3 5.4A17.6 17.6 0 0 0 15.9 4l-.3.6a13 13 0 0 1 3.7 1.4 15.9 15.9 0 0 0-14.6 0A13 13 0 0 1 8.4 4.6L8.1 4a17.6 17.6 0 0 0-4.4 1.4C1.6 9.3 1 13.1 1.3 16.8a17.7 17.7 0 0 0 5.4 2.7l.7-1.1a11.3 11.3 0 0 1-1.7-.8l.4-.3a12.8 12.8 0 0 0 11.8 0l.4.3a11.3 11.3 0 0 1-1.7.8l.7 1.1a17.7 17.7 0 0 0 5.4-2.7c.4-4.3-.6-8-2.4-11.4ZM8.7 14.3c-.8 0-1.5-.8-1.5-1.7s.6-1.7 1.5-1.7 1.5.8 1.5 1.7-.7 1.7-1.5 1.7Zm6.6 0c-.8 0-1.5-.8-1.5-1.7s.6-1.7 1.5-1.7 1.5.8 1.5 1.7-.6 1.7-1.5 1.7Z" />
    </svg>
  )
}

export function YouTubeIcon({ className = 'h-5 w-5' }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M22.5 6.4a2.8 2.8 0 0 0-2-2C18.7 4 12 4 12 4s-6.7 0-8.5.4a2.8 2.8 0 0 0-2 2A29 29 0 0 0 1 12a29 29 0 0 0 .5 5.6 2.8 2.8 0 0 0 2 2C5.3 20 12 20 12 20s6.7 0 8.5-.4a2.8 2.8 0 0 0 2-2A29 29 0 0 0 23 12a29 29 0 0 0-.5-5.6ZM9.8 15.5V8.5l6.3 3.5-6.3 3.5Z" />
    </svg>
  )
}

export function XIcon({ className = 'h-5 w-5' }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M18.9 3H22l-7.3 8.3L23 21h-6.8l-5.3-6.6L4.8 21H1.7l7.8-8.9L1 3h7l4.8 6.1L18.9 3Zm-1.2 16.1h1.7L7.4 4.8H5.6l12.1 14.3Z" />
    </svg>
  )
}

export function CurseForgeIcon({ className = 'h-5 w-5' }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M4 3h10l6 6v12H4V3Zm9 1.5V9h4.5L13 4.5ZM8 13h8v2H8v-2Zm0 4h8v2H8v-2Zm0-8h4v2H8V9Z" />
    </svg>
  )
}

export const socialLinks = [
  { label: 'Discord', href: 'https://discord.gg/vup4jcZguT', Icon: DiscordIcon },
  { label: 'YouTube', href: 'https://www.youtube.com/@Jerryeatsbeans', Icon: YouTubeIcon },
  { label: 'X', href: 'https://x.com/jerryeatsbeans', Icon: XIcon },
]
