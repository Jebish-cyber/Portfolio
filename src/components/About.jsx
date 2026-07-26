import { motion } from 'framer-motion'

function About() {
  return (
    <section id="about" className="px-4 py-20 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          className="glass-panel rounded-[2rem] p-8 sm:p-10 lg:p-12"
        >
          <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-3xl">
              <p className="text-sm font-semibold uppercase tracking-[0.32em] text-cyan-300">About Me</p>
              <h2 className="mt-4 text-3xl font-semibold text-slate-50 sm:text-4xl">
                Building thoughtful software at the intersection of AI, data, and modern web platforms.
              </h2>
            </div>
            <div className="rounded-full border border-cyan-400/30 bg-cyan-400/10 px-4 py-2 text-sm font-medium text-cyan-200">
              Based in India · Open to opportunities
            </div>
          </div>

          <div className="mt-10 grid gap-6 lg:grid-cols-[1.2fr_0.8fr]">
            <p className="text-lg leading-8 text-slate-300">
              Artificial Intelligence and Data Science undergraduate with experience in Machine Learning, Data Science, Java Backend Development, Spring Boot, MongoDB, React and AI-powered applications. Passionate about scalable backend systems and intelligent software solutions.
            </p>
            <div className="rounded-2xl border border-white/10 bg-slate-900/70 p-6">
              <p className="text-sm font-semibold uppercase tracking-[0.3em] text-slate-400">What I enjoy</p>
              <ul className="mt-4 space-y-3 text-sm text-slate-300">
                <li>• Designing resilient APIs and backend services</li>
                <li>• Training and deploying computer vision models</li>
                <li>• Building polished, user-centered product experiences</li>
              </ul>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default About
