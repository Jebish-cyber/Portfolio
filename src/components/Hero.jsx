import { motion } from 'framer-motion'
import { FaGithub, FaLinkedin, FaEnvelope } from 'react-icons/fa'

const socials = [
  { label: 'GitHub', href: 'https://github.com/Jebish-cyber', icon: <FaGithub /> },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/jebish-j-479b6a328', icon: <FaLinkedin /> },
  { label: 'Email', href: 'mailto:jebishj76@example.com', icon: <FaEnvelope /> },
]

const heroImage = `${import.meta.env.BASE_URL}jebish.jpeg`

function Hero() {
  return (
    <section id="home" className="relative px-4 pb-24 pt-28 sm:px-6 lg:px-8 lg:pb-32 lg:pt-36">
      <div className="mx-auto flex max-w-7xl flex-col items-center gap-10 lg:flex-row lg:justify-between">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="max-w-2xl"
        >
          <div className="mb-6 inline-flex items-center rounded-full border border-white/20 bg-white/10 px-4 py-2 text-sm font-medium text-slate-200">
            Available for internships and collaborative product building
          </div>
          <h1 className="text-4xl font-semibold leading-tight text-white sm:text-5xl lg:text-7xl">
            I create <span className="text-neutral-300">AI-powered</span> experiences that feel modern and reliable.
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-8 text-slate-300 sm:text-xl">
            I’m Jebish, an Artificial Intelligence and Data Science undergraduate focused on machine learning, backend systems, and intelligent software products.
          </p>

          <div className="mt-8 flex flex-wrap gap-4">
            <a
              href="/Resume.pdf"
              download
              className="rounded-full bg-white px-6 py-3 font-semibold text-slate-950 transition hover:bg-neutral-200"
            >
              Download Resume
            </a>
            <a
              href="#projects"
              className="rounded-full border border-white/15 bg-white/10 px-6 py-3 font-semibold text-slate-100 transition hover:bg-white/20"
            >
              View Projects
            </a>
          </div>

          <div className="mt-8 flex items-center gap-3">
            {socials.map((social) => (
              <a
                key={social.label}
                href={social.href}
                target="_blank"
                rel="noreferrer"
                className="rounded-full border border-white/10 bg-slate-900/70 p-3 text-slate-200 transition hover:-translate-y-1 hover:border-white/40 hover:text-white"
                aria-label={social.label}
              >
                {social.icon}
              </a>
            ))}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 24 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7 }}
          className="relative"
        >
          <div className="absolute inset-0 rounded-full bg-white/10 blur-3xl" />
          <div className="relative rounded-[2rem] border border-white/15 bg-slate-900/70 p-3 shadow-[0_0_80px_rgba(255,255,255,0.08)] backdrop-blur-xl">
            <img
              src={heroImage}
              alt="Portrait of Jebish"
              className="h-[360px] w-[280px] rounded-[1.5rem] object-cover sm:h-[440px] sm:w-[340px]"
            />
          </div>
          <motion.div
            animate={{ y: [0, -8, 0], rotate: [0, 3, 0] }}
            transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
            className="absolute -bottom-6 left-6 rounded-2xl border border-white/10 bg-slate-900/80 px-4 py-3 shadow-xl backdrop-blur"
          >
            <p className="text-sm text-slate-400">Focus Area</p>
            <p className="font-semibold text-neutral-300">ML + Backend Engineering</p>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}

export default Hero
