import { motion } from 'framer-motion'
import Logo from './Logo'
import { Blob, Dot, Square, Star } from './Decorations'

export default function Hero() {
  return (
    <section className="relative mx-auto max-w-6xl overflow-hidden px-4 pb-16 pt-14 sm:px-6 sm:pt-20 lg:pb-24 lg:pt-28">
      <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-8">
        <div className="relative z-10 text-center lg:text-left">
          <h1 className="font-display text-4xl font-extrabold leading-[1.05] tracking-tight sm:text-5xl lg:text-6xl">
            <span className="text-white">We build</span>
            <br />
            <span className="text-yellow">Minecraft add-ons</span>
            <br />
            <span className="relative inline-block text-pink">
              with extra flavor.
              <svg
                viewBox="0 0 320 24"
                className="absolute -bottom-2 left-0 w-full text-pink"
                preserveAspectRatio="none"
                aria-hidden="true"
              >
                <path
                  d="M4 16c60-12 200-12 312 2"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="7"
                  strokeLinecap="round"
                />
              </svg>
            </span>
          </h1>

          <p className="mx-auto mt-7 max-w-md text-base text-muted sm:text-lg lg:mx-0">
            Bean Bowl Studios creates awesome, system-driven Minecraft Bedrock add-ons that
            bring more life, creativity, and fun to your worlds.
          </p>

          <div className="mt-9 flex flex-col items-center gap-3 sm:flex-row sm:justify-center lg:justify-start">
            <a
              href="#projects"
              className="w-full rounded-full border-3 border-black bg-yellow px-7 py-3.5 text-center font-display text-base font-bold text-black shadow-[0_5px_0_0_#000] transition-transform hover:-translate-y-0.5 active:translate-y-0 active:shadow-none sm:w-auto"
            >
              See Our Work →
            </a>
            <a
              href="#team"
              className="w-full rounded-full border-3 border-pink bg-transparent px-7 py-3.5 text-center font-display text-base font-bold text-white transition-colors hover:bg-pink/10 sm:w-auto"
            >
              Meet the Team
            </a>
          </div>
        </div>

        <div className="relative mx-auto flex h-72 w-72 items-center justify-center sm:h-96 sm:w-96">
          <Blob className="h-64 w-64 bg-surface-2 sm:h-80 sm:w-80" />
          <Dot className="-top-2 right-6 h-5 w-5 bg-yellow sm:top-2" />
          <Dot className="bottom-8 -left-4 h-4 w-4 bg-pink" />
          <Square className="-right-2 bottom-10 h-6 w-6 rotate-12 bg-pink-deep sm:right-2" />
          <Star className="left-0 top-6 h-7 w-7 text-yellow animate-spin-slow" />
          <Star className="-right-4 top-1/3 h-5 w-5 text-pink" />

          <motion.div
            animate={{ y: [0, -14, 0] }}
            transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
            className="relative z-10"
          >
            <Logo className="h-60 w-60 object-contain drop-shadow-[0_10px_0_rgba(0,0,0,0.4)] sm:h-80 sm:w-80" />
          </motion.div>
        </div>
      </div>
    </section>
  )
}
