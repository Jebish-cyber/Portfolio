import { motion } from 'framer-motion'

const achievements = [
  'NPTEL Practical Cyber Security',
  'Devspark National Level Hackathon',
]

function Achievements() {
  return (
    <section className="px-4 py-20 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="mb-10 max-w-2xl">
          <p className="text-sm font-semibold uppercase tracking-[0.32em] text-cyan-300">Achievements</p>
          <h2 className="mt-3 text-3xl font-semibold text-slate-50 sm:text-4xl">Recognized for technical depth, innovation, and problem-solving.</h2>
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          {achievements.map((item, index) => (
            <motion.div
              key={item}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.35, delay: index * 0.08 }}
              className="rounded-[1.6rem] border border-cyan-400/20 bg-gradient-to-br from-cyan-400/10 to-blue-500/10 p-8 shadow-[0_0_40px_rgba(34,211,238,0.15)]"
            >
              <div className="text-2xl font-semibold text-slate-50">{item}</div>
              <p className="mt-3 text-slate-300">A milestone that reflects consistent curiosity and hands-on execution.</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Achievements
