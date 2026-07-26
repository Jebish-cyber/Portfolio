import { motion } from 'framer-motion'

function Education() {
  return (
    <section className="px-4 py-20 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="mb-10 max-w-2xl">
          <p className="text-sm font-semibold uppercase tracking-[0.32em] text-cyan-300">Education</p>
          <h2 className="mt-3 text-3xl font-semibold text-slate-50 sm:text-4xl">Academic foundation with a strong focus on applied intelligence.</h2>
        </div>

        <div className="grid gap-6 lg:grid-cols-[1.15fr_0.85fr]">
          <motion.article
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            className="glass-panel rounded-[1.8rem] p-8"
          >
            <p className="text-sm uppercase tracking-[0.3em] text-cyan-300">University</p>
            <h3 className="mt-3 text-2xl font-semibold text-slate-50">KPR Institute of Engineering and Technology</h3>
            <p className="mt-2 text-lg text-slate-300">B.Tech Artificial Intelligence and Data Science</p>
            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              <div className="rounded-2xl border border-white/10 bg-slate-900/70 p-4">
                <p className="text-sm text-slate-400">CGPA</p>
                <p className="mt-1 text-2xl font-semibold text-slate-50">8.22</p>
              </div>
              <div className="rounded-2xl border border-white/10 bg-slate-900/70 p-4">
                <p className="text-sm text-slate-400">Expected Graduation</p>
                <p className="mt-1 text-xl font-semibold text-slate-50">June 2028</p>
              </div>
            </div>
          </motion.article>

          <motion.article
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            className="glass-panel rounded-[1.8rem] p-8"
          >
            <p className="text-sm uppercase tracking-[0.3em] text-cyan-300">Schooling</p>
            <div className="mt-6 space-y-4">
              <div className="rounded-2xl border border-white/10 bg-slate-900/70 p-4">
                <p className="text-sm text-slate-400">12th</p>
                <p className="mt-1 text-2xl font-semibold text-slate-50">91%</p>
              </div>
              <div className="rounded-2xl border border-white/10 bg-slate-900/70 p-4">
                <p className="text-sm text-slate-400">10th</p>
                <p className="mt-1 text-2xl font-semibold text-slate-50">91%</p>
              </div>
            </div>
          </motion.article>
        </div>
      </div>
    </section>
  )
}

export default Education
