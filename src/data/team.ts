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
    avatar: '/images/team/jerryeatsbeans.png',
    social: { label: 'X', href: 'https://x.com/jerryeatsbeans' },
  },
  {
    name: 'CapitainePro',
    role: 'Add-on Developer',
    avatar: '/images/team/capitainepro.png',
  },
  {
    name: 'Lupullus',
    role: 'Artist',
    avatar: '/images/team/lupullus.png',
  },
  {
    name: 'Rosvoltaz',
    role: 'Artist',
    avatar: '/images/team/rosvoltaz.png',
  },
  {
    name: 'VolitantSerpent',
    role: 'Artist',
    avatar: '/images/team/volitantserpent.png',
  },
]
