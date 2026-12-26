import Reveal from './Reveal'
import { Blob, Dot, Star } from './Decorations'

export default function Community() {
  return (
    <section
      id="community"
      className="relative mx-auto max-w-6xl scroll-mt-28 overflow-hidden px-4 py-20 sm:px-6"
    >
      <Blob className="-left-16 top-6 h-40 w-40 bg-pink/10 animate-float-slow" />
      <Blob className="-right-10 bottom-0 h-56 w-56 bg-yellow/10 animate-float" />
      <Dot className="left-1/4 top-0 h-3 w-3 bg-yellow" />
      <Star className="right-1/4 bottom-4 h-6 w-6 text-pink" />

      <Reveal className="relative mx-auto max-w-2xl text-center">
        <h2 className="font-display text-3xl font-extrabold text-white sm:text-4xl">
          Join the Bowl
        </h2>
        <p className="mt-4 text-base text-muted sm:text-lg">
          Follow development, share your builds, report bugs, and hang out with the
          Bean Bowl community.
        </p>

        <div className="mt-8 flex flex-col items-center gap-3 sm:flex-row sm:justify-center">
          <a
            href="#"
            className="w-full rounded-full border-3 border-black bg-yellow px-7 py-3.5 text-center font-display text-base font-bold text-black shadow-[0_5px_0_0_#000] transition-transform hover:-translate-y-0.5 active:translate-y-0 active:shadow-none sm:w-auto"
          >
            Join Our Discord
          </a>
          <a
            href="#projects"
            className="w-full rounded-full border-3 border-pink bg-transparent px-7 py-3.5 text-center font-display text-base font-bold text-white transition-colors hover:bg-pink/10 sm:w-auto"
          >
            Follow Our Projects
          </a>
        </div>
      </Reveal>
    </section>
  )
}
