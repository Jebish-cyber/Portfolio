import { motion } from 'framer-motion'

const skillGroups = [
  {
    title: 'Programming',
    theme: 'from-blue-500 to-cyan-400',
    skills: [
      { name: 'Java', level: 90 },
      { name: 'Python', level: 92 },
      { name: 'JavaScript', level: 80 },
    ],
  },
  {
    title: 'AI / ML',
    theme: 'from-cyan-400 to-sky-500',
    skills: [
      { name: 'Machine Learning', level: 90 },
      { name: 'Computer Vision', level: 88 },
      { name: 'YOLOv11', level: 85 },
      { name: 'PyTorch', level: 84 },
      { name: 'OpenCV', level: 86 },
    ],
  },
  {
    title: 'Backend',
    theme: 'from-sky-500 to-indigo-500',
    skills: [
      { name: 'Spring Boot', level: 90 },
      { name: 'REST API', level: 91 },
      { name: 'MongoDB', level: 86 },
    ],
  },
  {
    title: 'Frontend',
    theme: 'from-indigo-500 to-blue-500',
    skills: [
      { name: 'React', level: 89 },
      { name: 'HTML', level: 90 },
      { name: 'CSS', level: 88 },
      { name: 'Tailwind CSS', level: 81 },
    ],
  },
  {
    title: 'Database',
    theme: 'from-blue-500 to-slate-400',
    skills: [
      { name: 'MongoDB', level: 85 },
      { name: 'MySQL', level: 80 },
      { name: 'Firebase', level: 78 },
    ],
  },
  {
    title: 'Tools',
    theme: 'from-cyan-500 to-blue-500',
    skills: [
      { name: 'Git', level: 88 },
      { name: 'VS Code', level: 92 },
      { name: 'Jupyter Notebook', level: 90 },
    ],
  },
]

function Skills() {
  return (
    <section id="skills" className="px-4 py-20 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="mb-10 flex flex-col items-start justify-between gap-4 lg:flex-row lg:items-end">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.32em] text-cyan-300">Skills</p>
            <h2 className="mt-3 text-3xl font-semibold text-slate-50 sm:text-4xl">Core competencies across AI, data, and product engineering.</h2>
          </div>
          <p className="max-w-2xl text-slate-300">A mix of practical experience and modern tooling, shaped around building scalable systems and intelligent interfaces.</p>
        </div>

        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {skillGroups.map((group, index) => (
            <motion.article
              key={group.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.35, delay: index * 0.06 }}
              whileHover={{ y: -6, scale: 1.01 }}
              className="glass-panel rounded-[1.6rem] p-6"
            >
              <div className={`mb-5 h-1.5 w-full rounded-full bg-gradient-to-r ${group.theme}`} />
              <h3 className="text-xl font-semibold text-slate-50">{group.title}</h3>
              <div className="mt-5 space-y-4">
                {group.skills.map((skill) => (
                  <div key={skill.name}>
                    <div className="mb-2 flex items-center justify-between text-sm text-slate-300">
                      <span>{skill.name}</span>
                      <span className="text-cyan-300">{skill.level}%</span>
                    </div>
                    <div className="h-2 rounded-full bg-slate-800">
                      <div
                        className={`h-2 rounded-full bg-gradient-to-r ${group.theme}`}
                        style={{ width: `${skill.level}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Skills
