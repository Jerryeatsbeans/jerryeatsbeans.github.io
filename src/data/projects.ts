export interface Project {
  slug: string
  title: string
  description: string
  tags: string[]
  image: string
  imageAlt: string
  href: string
}

export const projects: Project[] = [
  {
    slug: 'jerrys-nations',
    title: "Jerry's Nations",
    description: 'Found a nation, recruit citizens, build settlements, and shape alliances or wage battles.',
    tags: ['Nations', 'Strategy', 'Multiplayer'],
    image: '/public/images/projects/nations-soldiers.png',
    imageAlt: "A soldier training in a settlement in Jerry's Nations",
    href: 'https://www.curseforge.com/minecraft-bedrock/addons/jerrys-nations',
  },
  {
    slug: 'fly-me-to-the-moon',
    title: 'Fly Me to the Moon',
    description: 'Build a rocket, suit up, and explore beyond your Minecraft world.',
    tags: ['Space', 'Exploration', 'Survival'],
    image: '/public/images/projects/moon-spacesuits.png',
    imageAlt: 'A collection of spacesuits on the lunar surface in Fly Me to the Moon',
    href: 'https://www.curseforge.com/minecraft-bedrock/addons/fly-me-to-the-moon-space-exploration',
  },
  {
    slug: 'custom-paintings',
    title: 'Custom Paintings',
    description: 'Turn your own images into custom paintings inside Minecraft Bedrock.',
    tags: ['Creative', 'Customization', 'Utility'],
    image: '/public/images/projects/paintings-in-game.png',
    imageAlt: 'A custom apple painting displayed inside a Minecraft build',
    href: 'https://www.curseforge.com/minecraft-bedrock/addons/custom-paintings-instant-image-from-web-or-camera-roll',
  },
]
