import Reveal from './Reveal'
import ProjectCard from './ProjectCard'
import { projects } from '../data/projects'

export default function FeaturedProjects() {
  return (
    <section id="projects" className="mx-auto max-w-6xl scroll-mt-28 px-4 py-20 sm:px-6">
      <Reveal className="flex flex-col items-center justify-between gap-6 text-center sm:flex-row sm:text-left">
        <div>
          <p className="font-display text-sm font-bold uppercase tracking-[0.2em] text-pink">
            Our Projects
          </p>
          <h2 className="mt-2 font-display text-3xl font-extrabold sm:text-4xl">
            <span className="text-white">Featured</span>{' '}
            <span className="text-yellow">Add-ons</span>
          </h2>
        </div>
        <a
          href="#"
          className="shrink-0 rounded-full border-3 border-black bg-surface-2 px-6 py-3 font-display text-sm font-bold text-white transition-colors hover:border-yellow hover:text-yellow"
        >
          View All Projects →
        </a>
      </Reveal>

      <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {projects.map((project, index) => (
          <ProjectCard key={project.slug} project={project} index={index} />
        ))}
      </div>
    </section>
  )
}
