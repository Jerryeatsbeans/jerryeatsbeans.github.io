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
    avatar: '/public/images/team/jerryeatsbeans.png',
    social: { label: 'X', href: 'https://x.com/jerryeatsbeans' },
  },
  {
    name: 'CapitainePro',
    role: 'Add-on Developer',
    avatar: '/public/images/team/capitainepro.png',
  },
  {
    name: 'Lupullus',
    role: 'Artist',
    avatar: '/public/images/team/lupullus.png',
  },
  {
    name: 'Rosvoltaz',
    role: 'Artist',
    avatar: '/public/images/team/rosvoltaz.png',
  },
  {
    name: 'VolitantSerpent',
    role: 'Artist',
    avatar: '/public/images/team/volitantserpent.png',
  },
]
