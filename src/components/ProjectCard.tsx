import { motion } from 'framer-motion'
import { ProjectMedia } from './Media'
import type { Project } from '../data/projects'

export default function ProjectCard({ project, index }: { project: Project; index: number }) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.5, delay: index * 0.08, ease: 'easeOut' }}
      whileHover={{ y: -8, scale: 1.015, rotate: index % 2 === 0 ? -1 : 1 }}
      className="group flex flex-col rounded-chunky border-3 border-surface-2 bg-surface p-5 transition-colors hover:border-yellow sm:p-6"
    >
      <ProjectMedia src={project.image} alt={`${project.title} preview`} />

      <h3 className="mt-5 font-display text-xl font-extrabold text-white sm:text-2xl">
        {project.title}
      </h3>
      <p className="mt-2 flex-1 text-sm text-muted sm:text-base">{project.description}</p>

      <div className="mt-4 flex flex-wrap gap-2">
        {project.tags.map((tag) => (
          <span
            key={tag}
            className="rounded-full border-2 border-surface-2 bg-bg px-3 py-1 text-xs font-bold uppercase tracking-wide text-muted transition-colors group-hover:border-pink group-hover:text-pink"
          >
            {tag}
          </span>
        ))}
      </div>

      <div className="mt-6 flex items-center justify-between">
        <a
          href="#"
          className="font-display text-sm font-bold text-white transition-colors hover:text-yellow"
        >
          View Project →
        </a>
        <a
          href="#"
          aria-label={`View ${project.title}`}
          className="flex h-10 w-10 items-center justify-center rounded-full border-3 border-black bg-pink text-black transition-transform group-hover:bg-yellow group-hover:-rotate-6"
        >
          →
        </a>
      </div>
    </motion.article>
  )
}
