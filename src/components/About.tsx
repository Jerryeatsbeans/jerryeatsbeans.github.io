import Reveal from './Reveal'

const stats = [
  { value: '380K+', label: 'Downloads', color: 'text-yellow' },
  { value: '3', label: 'Featured Add-ons', color: 'text-pink' },
  { value: 'Est. 2023', label: 'Minecraft Studio', color: 'text-yellow' },
  { value: 'Community', label: 'Driven', color: 'text-pink' },
]

export default function About() {
  return (
    <section id="about" className="mx-auto max-w-6xl scroll-mt-28 px-4 py-20 sm:px-6">
      <div className="grid gap-12 lg:grid-cols-2 lg:items-center lg:gap-16">
        <Reveal>
          <h2 className="font-display text-3xl font-extrabold text-white sm:text-4xl">
            Small studio. Big worlds.
          </h2>
          <p className="mt-5 text-base text-muted sm:text-lg">
            Bean Bowl Studios is an independent team focused on creating memorable
            Minecraft Bedrock add-ons. We love turning simple ideas into polished
            experiences players can explore, build with, and share.
          </p>
        </Reveal>

        <Reveal delay={0.1} className="grid grid-cols-2 gap-4 sm:gap-5">
          {stats.map((stat) => (
            <div
              key={stat.label}
              className="rounded-chunky border-3 border-surface-2 bg-surface p-5 text-center sm:p-6"
            >
              <p className={`font-display text-3xl font-extrabold sm:text-4xl ${stat.color}`}>
                {stat.value}
              </p>
              <p className="mt-2 text-xs font-bold uppercase tracking-wide text-muted sm:text-sm">
                {stat.label}
              </p>
            </div>
          ))}
        </Reveal>
      </div>
    </section>
  )
}
