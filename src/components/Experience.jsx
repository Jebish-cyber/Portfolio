import { motion } from 'framer-motion'

const responsibilities = [
  'Developed REST APIs',
  'Worked with Spring Boot',
  'Handled CRUD operations',
  'Integrated MongoDB',
  'Implemented exception handling',
  'Improved performance and reliability',
]

function Experience() {
  return (
    <section className="px-4 py-20 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="mb-10 max-w-2xl">
          <p className="text-sm font-semibold uppercase tracking-[0.32em] text-cyan-300">Experience</p>
          <h2 className="mt-3 text-3xl font-semibold text-slate-50 sm:text-4xl">Hands-on experience building backend solutions and scalable services.</h2>
        </div>

        <motion.article
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          className="glass-panel rounded-[1.8rem] p-8"
        >
          <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <p className="text-sm uppercase tracking-[0.3em] text-cyan-300">Internship</p>
              <h3 className="mt-3 text-2xl font-semibold text-slate-50">Java Backend Development Intern</h3>
            </div>
            <div className="rounded-full border border-white/10 bg-slate-900/70 px-4 py-2 text-sm text-slate-300">
              Focused on RESTful backend delivery
            </div>
          </div>

          <div className="mt-8 grid gap-4 md:grid-cols-2">
            {responsibilities.map((item) => (
              <div key={item} className="rounded-2xl border border-white/10 bg-slate-900/70 p-4 text-slate-300">
                {item}
              </div>
            ))}
          </div>
        </motion.article>
      </div>
    </section>
  )
}

export default Experience
