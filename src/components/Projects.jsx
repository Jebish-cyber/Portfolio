import { motion } from 'framer-motion'

const publicBase = import.meta.env.BASE_URL

const projects = [
  {
    title: 'RecruiterMatch AI',
    description:
      'AI-powered resume screening application using Gemini API that calculates skill match percentage, performs skill-gap analysis, and connects recruiters with candidates.',
    tech: ['React', 'Spring Boot', 'MongoDB', 'Gemini API'],
  },
  {
    title: 'Quantum Brain Tumour Analysis using MRI Images',
    description:
      'A medical imaging project focused on analysing MRI scans for brain tumour detection using advanced AI techniques and image-based diagnostics.',
    tech: ['MRI Analysis', 'Deep Learning', 'PyTorch', 'OpenCV', 'CNN'],
  },
  {
    title: 'AI Website Rebranding',
    description:
      'React and Tailwind CSS website redesign with AI-generated branding assets and improved responsiveness.',
    tech: ['React', 'Tailwind CSS', 'UI Design'],
  },
]

function Projects() {
  return (
    <section id="projects" className="px-4 py-20 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="mb-10 max-w-2xl">
          <p className="text-sm font-semibold uppercase tracking-[0.32em] text-cyan-300">Projects</p>
          <h2 className="mt-3 text-3xl font-semibold text-slate-50 sm:text-4xl">Selected work showcasing AI, full-stack, and design-driven development.</h2>
        </div>

        <div className="grid gap-6 lg:grid-cols-3">
          {projects.map((project, index) => (
            <motion.article
              key={project.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.35, delay: index * 0.08 }}
              whileHover={{ y: -8, scale: 1.01, rotateX: 3, rotateY: -3 }}
              className="glass-panel overflow-hidden rounded-[1.8rem]"
            >
              <div className="p-6">
                <h3 className="text-xl font-semibold text-slate-50">{project.title}</h3>
                <p className="mt-3 text-sm leading-7 text-slate-300">{project.description}</p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {project.tech.map((tag) => (
                    <span key={tag} className="rounded-full border border-cyan-400/20 bg-cyan-400/10 px-3 py-1 text-xs font-medium text-cyan-200">
                      {tag}
                    </span>
                  ))}
                </div>
                <div className="mt-6 flex flex-wrap gap-3">
                  {project.live ? (
                    <a href={project.live} target="_blank" rel="noreferrer" className="rounded-full bg-gradient-to-r from-blue-500 to-cyan-400 px-4 py-2 text-sm font-semibold text-slate-950">
                      Live Demo
                    </a>
                  ) : null}
                  
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Projects
