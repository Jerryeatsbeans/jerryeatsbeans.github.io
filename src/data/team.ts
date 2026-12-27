export interface TeamMember {
  name: string
  role: string
  avatar?: string
  social?: { label: string; href: string }
}

// Update roles/socials as needed. Avatars are the provided Minecraft skin renders.
export const team: TeamMember[] = [
  {
    name: 'Jerryeatsbeans',
    role: 'Founder & Lead Developer',
    avatar: '/assets/jerryeatsbeans.gif',
    social: { label: 'X', href: 'https://x.com/jerryeatsbeans' },
  },
  {
    name: 'CapitainePro',
    role: 'Add-on Developer',
    avatar: '/assets/capitainepro.gif',
  },
  {
    name: 'Lupullus',
    role: 'Artist',
    avatar: '/assets/lupullus.gif',
  },
  {
    name: 'Rosvoltaz',
    role: 'Artist',
    avatar: '/assets/rosvoltaz.gif',
  },
  {
    name: 'VolitantSerpent',
    role: 'Artist',
    avatar: '/assets/serpent.gif',
  },
  {
    name: 'Kido',
    role: 'Artist',
    avatar: '/assets/kido.gif',
  },
]
