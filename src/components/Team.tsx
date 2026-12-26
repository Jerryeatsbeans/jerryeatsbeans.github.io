import Reveal from './Reveal'
import TeamCard from './TeamCard'
import { team } from '../data/team'

export default function Team() {
  return (
    <section id="team" className="mx-auto max-w-6xl scroll-mt-28 px-4 py-20 sm:px-6">
      <Reveal className="mx-auto max-w-2xl text-center">
        <p className="font-display text-sm font-bold uppercase tracking-[0.2em] text-pink">
          Our Team
        </p>
        <h2 className="mt-2 font-display text-3xl font-extrabold text-white sm:text-4xl">
          Meet the Bowl
        </h2>
        <p className="mt-4 text-base text-muted sm:text-lg">
          A small team of creators, developers, artists, and builders making ambitious
          Minecraft experiences.
        </p>
      </Reveal>

      <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {team.map((member, index) => (
          <TeamCard key={member.name} member={member} index={index} />
        ))}
      </div>
    </section>
  )
}
