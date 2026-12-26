import Reveal from './Reveal'
import Logo from './Logo'
import { Dot, Square, Star } from './Decorations'

export default function FinalCTA() {
  return (
    <section id="contact" className="mx-auto max-w-6xl scroll-mt-28 px-4 py-20 sm:px-6">
      <Reveal>
        <div className="relative overflow-hidden rounded-chunky border-3 border-black bg-gradient-to-br from-pink via-pink to-pink-deep px-6 py-16 text-center sm:px-12 sm:py-20">
          <div className="pointer-events-none absolute -left-20 -top-24 h-64 w-64 rounded-full bg-white/10 blur-2xl" />
          <div className="pointer-events-none absolute -bottom-24 -right-16 h-72 w-72 rounded-full bg-black/10 blur-2xl" />
          <Dot className="left-8 top-8 h-3 w-3 bg-yellow" />
          <Star className="bottom-10 right-10 h-6 w-6 text-yellow" />
          <Square className="right-12 top-14 hidden h-5 w-5 rotate-12 bg-black/10 sm:block" />

          <div className="relative mx-auto flex max-w-2xl flex-col items-center">
            <div className="flex h-16 w-16 items-center justify-center rounded-full border-3 border-black bg-white shadow-[0_4px_0_0_#000] sm:h-20 sm:w-20">
              <Logo className="h-10 w-10 object-contain sm:h-12 sm:w-12" />
            </div>

            <h2 className="mt-7 font-display text-3xl font-extrabold leading-tight text-black sm:text-4xl lg:text-5xl">
              Let's make something <span className="text-yellow">awesome</span> together.
            </h2>
            <p className="mx-auto mt-4 max-w-md text-base text-black/70 sm:text-lg">
              Have a project idea, a question, or just want to say hi? We'd love to hear
              from you.
            </p>

            <div className="mt-9 flex flex-col items-center gap-3 sm:flex-row">
              <a
                href="#"
                className="w-full rounded-full border-3 border-black bg-black px-7 py-3.5 text-center font-display text-base font-bold text-white shadow-[0_5px_0_0_#000] transition-transform hover:-translate-y-0.5 active:translate-y-0 active:shadow-none sm:w-auto"
              >
                Get in Touch →
              </a>
              <a
                href="#community"
                className="w-full rounded-full border-3 border-black bg-white/0 px-7 py-3.5 text-center font-display text-base font-bold text-black transition-colors hover:bg-black/10 sm:w-auto"
              >
                Join Our Community
              </a>
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  )
}
