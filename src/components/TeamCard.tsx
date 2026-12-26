import { motion } from 'framer-motion'
import { AvatarImage } from './Media'
import { DiscordIcon, XIcon } from './SocialIcons'
import type { TeamMember } from '../data/team'

export default function TeamCard({ member, index }: { member: TeamMember; index: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.5, delay: index * 0.06, ease: 'easeOut' }}
      whileHover={{ y: -6 }}
      className="flex flex-col items-center rounded-chunky border-3 border-surface-2 bg-surface p-6 text-center transition-colors hover:border-pink"
    >
      <AvatarImage src={member.avatar} alt={member.name} className="h-24 w-24 sm:h-28 sm:w-28" />
      <h3 className="mt-4 font-display text-lg font-extrabold text-white">{member.name}</h3>
      <p className="mt-1 text-sm text-muted">{member.role}</p>

      {member.social && (
        <a
          href={member.social.href}
          aria-label={`${member.name} on ${member.social.label}`}
          className="mt-4 flex h-9 w-9 items-center justify-center rounded-full border-2 border-black bg-surface-2 text-muted transition-colors hover:border-yellow hover:text-yellow"
        >
          {member.social.label === 'X' ? (
            <XIcon className="h-4 w-4" />
          ) : (
            <DiscordIcon className="h-4 w-4" />
          )}
        </a>
      )}
    </motion.div>
  )
}
