import React, { useEffect, useRef, useState } from 'react'
import { motion } from 'framer-motion'
import {
  Github,
  Linkedin,
  Download,
  Mail,
  Server,
  Terminal,
  FileText,
  ExternalLink,
  Link2,
  BrainCircuit,
  GraduationCap,
  University,
  ScanSearch,
  Zap,
  MapPin,
  Sparkles,
  Cpu,
  Workflow,
  ListChecks,
  BarChart3
} from 'lucide-react'

import { SiPython, SiJavascript, SiMysql, SiGit, SiGithub, SiX, SiTypescript, SiReact, SiTailwindcss, SiSupabase, SiPostgresql, SiExpress, SiNodedotjs, SiDjango, SiNumpy, SiPandas, SiDocker, SiVercel, SiRender, SiGithubactions, SiVite, SiChartdotjs, SiUltralytics, SiRoboflow, SiKaggle, SiGooglecolab, SiHtml5, SiPhp } from 'react-icons/si'
import { FaCss3Alt } from 'react-icons/fa'

// Employer brand marks from the official sites linked by their LinkedIn pages.
import mfapisLogo from './assets/employers/mfapis.svg'
import aptechLogo from './assets/employers/aptech-wordmark.png'
import filamentLogo from './assets/employers/filament-ai.svg'

const ease = [0.16, 1, 0.3, 1]


// ---------------- PARTICLE BACKGROUND ----------------
const ParticleBackground = () => {
  const canvasRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    const ctx = canvas.getContext('2d')

    let animationFrameId
    let particles = []

    const mouse = { x: null, y: null }

    const isMobile = window.matchMedia('(max-width: 640px)').matches

    const config = {
      particleCount: isMobile ? 70 : 90,
      connectionDistance: isMobile ? 120 : 140,
      mouseDistance: 160,
      dotColor: isMobile ? 'rgba(59,130,246,0.85)' : 'rgba(59,130,246,0.7)',
      lineColor: isMobile ? 'rgba(59,130,246,0.35)' : 'rgba(59,130,246,0.25)',
      particleSpeed: isMobile ? 0.3 : 0.35,
      baseRadius: isMobile ? 1.7 : 1.5
    }

    let viewWidth = window.innerWidth
    let viewHeight = window.innerHeight

    const resizeCanvas = () => {
      viewWidth = window.innerWidth
      viewHeight = window.innerHeight
      const devicePixelRatio = Math.min(window.devicePixelRatio || 1, 2)

      canvas.width = Math.floor(viewWidth * devicePixelRatio)
      canvas.height = Math.floor(viewHeight * devicePixelRatio)
      canvas.style.width = `${viewWidth}px`
      canvas.style.height = `${viewHeight}px`
      ctx.setTransform(devicePixelRatio, 0, 0, devicePixelRatio, 0, 0)

      initParticles()
    }

    const initParticles = () => {
      particles = Array.from({ length: config.particleCount }, () => ({
        x: Math.random() * viewWidth,
        y: Math.random() * viewHeight,
        vx: (Math.random() - 0.5) * config.particleSpeed,
        vy: (Math.random() - 0.5) * config.particleSpeed,
        radius: Math.random() * config.baseRadius + 0.5
      }))
    }

    const animate = () => {
      ctx.clearRect(0, 0, viewWidth, viewHeight)

      particles.forEach((p, i) => {
        p.x += p.vx
        p.y += p.vy

        if (p.x < 0 || p.x > viewWidth) p.vx *= -1
        if (p.y < 0 || p.y > viewHeight) p.vy *= -1

        ctx.fillStyle = config.dotColor
        ctx.beginPath()
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2)
        ctx.fill()

        for (let j = i + 1; j < particles.length; j++) {
          const p2 = particles[j]
          const dist = Math.sqrt((p.x - p2.x) ** 2 + (p.y - p2.y) ** 2)

          if (dist < config.connectionDistance) {
            ctx.strokeStyle = config.lineColor
            ctx.lineWidth = (1 - dist / config.connectionDistance) * 1.2
            ctx.beginPath()
            ctx.moveTo(p.x, p.y)
            ctx.lineTo(p2.x, p2.y)
            ctx.stroke()
          }
        }

        if (mouse.x && mouse.y) {
          const distMouse = Math.sqrt((p.x - mouse.x) ** 2 + (p.y - mouse.y) ** 2)

          if (distMouse < config.mouseDistance) {
            ctx.strokeStyle = 'rgba(59,130,246,0.4)'
            ctx.lineWidth = 1
            ctx.beginPath()
            ctx.moveTo(p.x, p.y)
            ctx.lineTo(mouse.x, mouse.y)
            ctx.stroke()
          }
        }
      })

      animationFrameId = requestAnimationFrame(animate)
    }

    const handleMouseMove = e => {
      mouse.x = e.clientX
      mouse.y = e.clientY
    }

    const handleTouchMove = e => {
      const touch = e.touches?.[0]
      if (!touch) return
      mouse.x = touch.clientX
      mouse.y = touch.clientY
    }

    const handleTouchEnd = () => {
      mouse.x = null
      mouse.y = null
    }

    const handleMouseLeave = () => {
      mouse.x = null
      mouse.y = null
    }

    window.addEventListener('mousemove', handleMouseMove)
    window.addEventListener('mouseleave', handleMouseLeave)
    window.addEventListener('touchmove', handleTouchMove, { passive: true })
    window.addEventListener('touchend', handleTouchEnd)
    window.addEventListener('resize', resizeCanvas)

    resizeCanvas()
    animate()

    return () => {
      cancelAnimationFrame(animationFrameId)
      window.removeEventListener('resize', resizeCanvas)
      window.removeEventListener('mousemove', handleMouseMove)
      window.removeEventListener('mouseleave', handleMouseLeave)
      window.removeEventListener('touchmove', handleTouchMove)
      window.removeEventListener('touchend', handleTouchEnd)
    }
  }, [])

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 z-0 bg-[#020202]"
      style={{ pointerEvents: 'none' }}
    />
  )
}

// ---------------- SECTION TITLE ----------------
const SectionTitle = ({ children, subtitle }) => (
  <div className="mb-16 sm:mb-20 md:mb-24 text-center">

    <motion.h2
      initial={{ opacity: 0, y: 40, letterSpacing: '0.4em' }}
      whileInView={{ opacity: 1, y: 0, letterSpacing: '0.15em' }}
      viewport={{ once: false }}
      transition={{ duration: 1.4, ease }}
      className="text-3xl sm:text-4xl md:text-7xl font-extralight uppercase text-white mb-5 sm:mb-6"
    >
      {children}
    </motion.h2>

    <motion.div
      initial={{ width: 0 }} nonce=''
      whileInView={{ width: '100px' }}  
      transition={{ duration: 1 }}
      className="h-[1px] bg-blue-500 mx-auto mb-6"
    />

    <motion.p
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 0.6 }}
      transition={{ delay: 0.4, duration: 1 }}
      className="text-gray-400 text-base sm:text-lg md:text-xl italic"
    >
      {subtitle}
    </motion.p>

  </div>
)

// ---------------- HERO ----------------
const ActOrigin = () => {
  const words = 'Exploring the intersection of data and vision_'.split(' ')

  return (
    <section className="min-h-screen flex items-center justify-center relative overflow-hidden bg-black/8 backdrop-blur-[3px] px-4 sm:px-6">

      <motion.div
        animate={{
          background: [
            'radial-gradient(circle at 50% 50%, rgba(17,17,17,0.28) 0%, rgba(0,0,0,0.14) 100%)',
            'radial-gradient(circle at 50% 50%, rgba(26,26,46,0.28) 0%, rgba(0,0,0,0.14) 100%)',
            'radial-gradient(circle at 50% 50%, rgba(17,17,17,0.28) 0%, rgba(0,0,0,0.14) 100%)'
          ]
        }}
        transition={{ duration: 10, repeat: Infinity, ease: 'linear' }}
        className="absolute inset-0 -z-10"
      />

      <div className="text-center max-w-5xl">

        <div className="flex flex-wrap justify-center gap-x-2 sm:gap-x-4 mb-5 sm:mb-6">
          {words.map((word, i) => (
            <motion.span
              key={i}
              initial={{ opacity: 0, y: 20, filter: 'blur(10px)' }}
              animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
              transition={{ delay: i * 0.12, duration: 1.4, ease }}
              className={`text-sm sm:text-lg md:text-2xl font-light ${word.endsWith('_') ? 'text-blue-500' : 'text-gray-400'}`}
            >
              {word}
            </motion.span>
          ))}
        </div>

        <motion.h1
          initial={{ letterSpacing: '0.8em', opacity: 0 }}
          animate={{ letterSpacing: '0.15em', opacity: 1 }}
          transition={{ delay: 1.4, duration: 2.5, ease }}
          className="text-3xl sm:text-5xl md:text-7xl lg:text-8xl font-black text-white uppercase leading-none"
        >
          MAAZ ANSARI
        </motion.h1>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.5 }}
          transition={{ delay: 3, duration: 2 }}
          className="mt-4 sm:mt-6 text-[10px] sm:text-sm md:text-lg tracking-[0.2em] sm:tracking-[0.35em] md:tracking-[0.5em] text-blue-400 uppercase"
        >
          Data Engineering Intern at MFAPI
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 3.2, duration: 0.8 }}
          className="mt-8 sm:mt-10 flex flex-col items-center gap-8"
        >
          <a
            href="https://drive.google.com/file/d/1q55tMRmXCtT0Vjr0H04WNvF3noMkRQ0H/view?usp=sharing"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-6 sm:px-10 py-3 sm:py-4 bg-white text-black rounded-full font-bold text-xs sm:text-lg transition-transform duration-300 hover:scale-105 hover:text-black"
          >
            <Download className="w-4 h-4 sm:w-5 sm:h-5 text-black" />
            VIEW RESUME
          </a>

          <div className="flex items-center gap-8 sm:gap-10 text-gray-500 [&_svg]:w-7 [&_svg]:h-7 sm:[&_svg]:w-8 sm:[&_svg]:h-8">
            <a href="https://github.com/Ansari-Maaz" target="_blank" rel="noopener noreferrer" className="text-gray-500 hover:text-blue-500 transition-colors">
              <Github />
            </a>
            <a href="https://www.linkedin.com/in/maazansari1710/" target="_blank" rel="noopener noreferrer" className="text-gray-500 hover:text-blue-500 transition-colors">
              <Linkedin />
            </a>
            <a href="mailto:maazansari1710@gmail.com" className="text-gray-500 hover:text-blue-500 transition-colors">
              <Mail />
            </a>
          </div>
        </motion.div>

      </div>

      <motion.div
        animate={{ y: [0, 10, 0], opacity: [0.2, 0.5, 0.2] }}
        transition={{ repeat: Infinity, duration: 3 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2"
      >
        <div className="w-[1px] h-16 bg-gradient-to-b from-blue-500 to-transparent" />
      </motion.div>

    </section>
  )
}

// ---------------- EDUCATION ----------------
const ActGrowth = () => {

  const edu = [
    {
      period: 'Completed 2026',
      degree: 'B.E. in Information Technology',
      institution: 'Shree L.R. Tiwari College of Engineering',
      sub: 'University of Mumbai',
      tag: 'CGPA: 8.00 / 10',
      desc: '' ,
      icon: <University className="text-gray-400 transition-colors duration-300 group-hover:text-blue-500" />
    },
    {
      period: '2021 – 2023',
      degree: 'Diploma in Information Technology',
      institution: 'M.H. Saboo Siddik Polytechnic',
      sub: 'MSBTE',
      tag: '82.50%',
      desc: 'Built fundamental knowledge of programming, computer networks, database systems and web technologies through practical labs and academic coursework.',
      icon: <GraduationCap className="text-gray-400 transition-colors duration-300 group-hover:text-blue-500" />
    }
  ]

  return (
    <section className="py-24 sm:py-32 md:py-40 px-4 sm:px-6 max-w-5xl mx-auto">

      <SectionTitle subtitle="Structured foundations for complex systems.">
        Education
      </SectionTitle>

      <div className="space-y-16">
        {edu.map((e, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.2, duration: 1 }}
            className="group p-6 sm:p-8 md:p-10 border border-white/10 bg-black/8 backdrop-blur-[3px] rounded-3xl"
          >

            <div className="flex gap-4 sm:gap-6">

              <div className="w-12 h-12 min-w-12 min-h-12 sm:w-14 sm:h-14 sm:min-w-14 sm:min-h-14 md:w-16 md:h-16 md:min-w-16 md:min-h-16 shrink-0 border border-white/10 rounded-xl sm:rounded-2xl flex items-center justify-center [&_svg]:w-6 [&_svg]:h-6 sm:[&_svg]:w-7 sm:[&_svg]:h-7 md:[&_svg]:w-8 md:[&_svg]:h-8">
                {e.icon}
              </div>

              <div>

                <span className="text-xs sm:text-sm text-blue-500 font-mono tracking-[0.2em] sm:tracking-widest uppercase">
                  {e.period}
                </span>

                <h3 className="text-base sm:text-2xl font-bold text-white transition-colors duration-300 group-hover:text-blue-500">
                  {e.degree}
                </h3>

                <div className="flex gap-4 mt-4">
                  <div className="w-px bg-blue-500" />

                  <div>
                    <p className={`text-base sm:text-lg text-gray-400 ${e.institution === 'Shree L.R. Tiwari College of Engineering' ? 'sm:whitespace-nowrap' : ''}`}>{e.institution}</p>

                    <div className="flex flex-wrap gap-x-2 gap-y-1 sm:gap-x-3 items-center mt-2">
                      <span className="text-gray-500 text-sm sm:text-base">{e.sub}</span>

                      {e.tag && (
                        <span className="text-blue-400 text-sm sm:text-base font-mono tracking-wide">
                          {e.tag}
                        </span>
                      )}
                    </div>
                  </div>
                </div>

                

              </div>

            </div>

          </motion.div>
        ))}
      </div>

    </section>
  )
}

// ---------------- SKILLS ----------------
const ActEvolution = () => {

  const skills = [
    ['Python', SiPython],
    ['JavaScript', SiJavascript],
    ['Git', SiGit],
    ['GitHub', SiGithub],
    ['MySQL', SiMysql],
    ['Computer Vision', ScanSearch],
    ['Server Basics', Server],
    ['Networking', Zap],
    ['NLP', BrainCircuit],
    ['Problem Solving', Sparkles],
    ['PostgreSQL', SiPostgresql],
    ['ETL Pipelines', Workflow],
    ['Data Quality', ListChecks],
    ['Express', SiExpress],
    ['Docker', SiDocker],
    ['TypeScript', SiTypescript],
    ['React', SiReact],
    ['Tailwind CSS', SiTailwindcss],
    ['Node.js', SiNodedotjs],
    ['Supabase', SiSupabase],
    ['Django', SiDjango],
    ['NumPy', SiNumpy],
    ['pandas', SiPandas],
    ['Vercel', SiVercel],
    ['Render', SiRender]
  ]

  return (
    <section className="py-24 sm:py-32 md:py-40 px-4 sm:px-6 bg-white/[0.01]">

      <SectionTitle subtitle="A technical toolkit evolving with every project.">
        Skills
      </SectionTitle>

      <div className="max-w-6xl mx-auto grid grid-cols-2 md:grid-cols-5 gap-4 sm:gap-6">
        {skills.map(([name, Icon], i) => (
          <motion.div
            key={name}
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ delay: (i % 5) * 0.05, duration: 0.6 }}
            className="group p-5 sm:p-7 md:p-8 border border-white/10 bg-black/8 backdrop-blur-[3px] rounded-2xl text-center"
          >

            <div className="flex justify-center mb-4">
              <Icon aria-hidden="true" className="w-7 h-7 sm:w-8 sm:h-8 md:w-10 md:h-10 text-gray-400 transition-colors duration-300 group-hover:text-blue-500" />
            </div>

            <span className="text-white uppercase text-[11px] sm:text-sm tracking-[0.14em] sm:tracking-widest transition-colors duration-300 group-hover:text-blue-500">
              {name}
            </span>

          </motion.div>
        ))}
      </div>

    </section>
  )
}

// ---------------- EXPERIENCE ----------------
const ActExperience = () => {

  const exp = [
    {
      company: '@MFAPI',
      role: 'Data Engineering Intern',
      date: 'NOV 2026 – PRESENT',
      desc: 'Build and maintain Python ETL workflows for global mutual-fund data. Use official sources to check coverage and data quality for fund profiles, NAV history, and holdings.',
      logo: mfapisLogo
    },
    {
      company: '@Aptech Ltd.',
      role: 'Junior Server Administrator - Trainee',
      date: 'JAN 2026 – FEB 2026',
      desc: 'Configured and maintained enterprise server environments while supporting network setup, system troubleshooting, and SQL database management. Gained hands‑on experience in server monitoring, performance optimization, and maintaining stable infrastructure for internal applications.',
      logo: aptechLogo,
      wideLogo: true
    },
    {
      company: '@Filament AI',
      role: 'Model Trainer - Intern',
      date: 'AUG 2023 – JAN 2024',
      desc: 'Trained and optimized computer vision models using YOLOv5 for object detection tasks. Worked with large annotated datasets, performed data preprocessing, and evaluated model performance to improve detection accuracy for real‑world scenarios.',
      logo: filamentLogo
    }
  ]

  return (
    <section className="py-24 sm:py-32 md:py-40 px-4 sm:px-6 max-w-5xl mx-auto">

      <SectionTitle subtitle="Real-world application of technical theory.">
        Experience
      </SectionTitle>

      <div className="space-y-16">
        {exp.map((e, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.2, duration: 1 }}
            className="group p-6 sm:p-8 md:p-10 border border-white/10 bg-black/8 backdrop-blur-[3px] rounded-3xl"
          >

            <div className="flex gap-4 sm:gap-6">

              <div className={`${e.wideLogo ? "w-20 min-w-20 sm:w-24 sm:min-w-24 md:w-28 md:min-w-28" : "w-12 min-w-12 sm:w-14 sm:min-w-14 md:w-16 md:min-w-16"} h-12 min-h-12 sm:h-14 sm:min-h-14 md:h-16 md:min-h-16 shrink-0 border border-white/10 rounded-xl flex items-center justify-center`}>
                <span
                  aria-hidden="true"
                  className={`${e.wideLogo ? "h-7 w-[4.5rem] sm:w-[5.5rem] md:h-8 md:w-24" : "size-6 sm:size-7 md:size-9"} bg-current text-gray-400 transition-colors duration-300 group-hover:text-blue-500`}
                  style={{ mask: `url("${e.logo}") center / contain no-repeat` }}
                />
              </div>

              <div>

                <h3 className="text-xl sm:text-2xl font-bold text-white transition-colors duration-300 group-hover:text-blue-500">
                  {e.role}
                </h3>

                <p className="text-sm sm:text-base text-gray-400 italic">{e.company}</p>

                <div className="flex gap-4 mt-4">
                  <div className="w-px bg-blue-500" />
                  <p className="text-sm sm:text-base text-gray-400">{e.desc}</p>
                </div>

                <p className="text-blue-500 text-[10px] sm:text-xs font-mono mt-3 sm:mt-4">{e.date}</p>

              </div>

            </div>

          </motion.div>
        ))}
      </div>

    </section>
  )
}

// ---------------- PROJECTS ----------------
// Monochrome adaptations of the project repositories' brand marks.
const LinkVaultMark = (props) => (
  <svg viewBox="3 3 34 34" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <path d="M20 5.5 33 12.5v15L20 34.5 7 27.5v-15L20 5.5Z" strokeWidth="2.2" />
    <path d="M14 15 20 27 26 15" strokeWidth="2.8" />
  </svg>
)

const StockSightMark = (props) => (
  <svg viewBox="3 3 58 58" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <rect x="7" y="7" width="50" height="50" rx="13" strokeWidth="3" />
    <path d="M14 22h36M14 32h36M14 42h36" strokeWidth="1" opacity=".35" />
    <path d="M16 44l9-11 7 5 11-15" strokeWidth="5" />
    <circle cx="45" cy="23" r="3.4" fill="currentColor" stroke="none" />
    <path d="M16 50h32" strokeWidth="3" opacity=".65" />
  </svg>
)

const ProjectTechnologyLogos = ({ technologies, compact = false }) => (
  <ul aria-label="Technology stack" className={`flex flex-wrap items-center gap-2.5 ${compact ? 'justify-center mb-6' : 'mb-6'}`}>
    {technologies.map(([name, Icon]) => (
      <li key={name} title={name} aria-label={name} className={`flex items-center justify-center rounded-lg border border-white/10 bg-white/[0.025] text-gray-400 transition-colors duration-300 group-data-[revealed=true]:text-blue-400 ${compact ? 'size-9' : 'size-10 sm:size-11'}`}>
        <Icon aria-hidden="true" className={compact ? 'size-5' : 'size-5 sm:size-6'} />
        <span className="sr-only">{name}</span>
      </li>
    ))}
  </ul>
)

const ProjectCard = ({ project: p, index }) => {
  const [hovered, setHovered] = useState(false)
  const [pinned, setPinned] = useState(false)
  const [linksFocused, setLinksFocused] = useState(false)
  const trigger = useRef(null)
  const revealed = hovered || pinned || linksFocused
  const linksId = `project-links-${index}`
  const Logo = p.logo
  const logoColor = 'text-gray-400 transition-colors duration-300 group-hover:text-blue-500 group-data-[revealed=true]:text-blue-500'
  const faceClass = 'rounded-3xl border p-6 sm:p-8 md:p-10'

  function close(event) {
    if (event.key !== 'Escape' || !revealed) return
    setPinned(false)
    setHovered(false)
    setLinksFocused(false)
    trigger.current?.focus()
  }

  return (
    <motion.article
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ delay: Math.min(index * 0.12, 0.36), duration: 0.6 }}
      className="group project-card"
      data-revealed={revealed}
      onPointerEnter={(event) => {
        if (event.pointerType === 'mouse') setHovered(true)
      }}
      onPointerLeave={() => setHovered(false)}
      onKeyDown={close}
    >
      <div className={`project-face project-front border-white/10 bg-black/8 backdrop-blur-[3px] ${faceClass}`}>
        <div className="flex items-center gap-3 sm:gap-4 mb-5 sm:mb-6">
          <div className="size-12 sm:size-14 md:size-16 shrink-0 border border-white/10 rounded-xl flex items-center justify-center [&_svg]:size-6 sm:[&_svg]:size-7 md:[&_svg]:size-9">
            {Logo ? <Logo className={logoColor} aria-hidden="true" data-project-logo="true" /> : p.icon}
          </div>
          <h3 className="text-xl sm:text-2xl font-bold text-white">{p.title}</h3>
        </div>
        {p.technologies ? <ProjectTechnologyLogos technologies={p.technologies} /> : (
          <div className="flex flex-wrap gap-2 mb-6">
            {p.tags.map(tag => (
              <span key={tag} className="px-2.5 sm:px-3 py-1 text-[10px] sm:text-xs border border-white/10 rounded-full text-gray-400">{tag}</span>
            ))}
          </div>
        )}
        <div className="flex gap-4">
          <div className="w-px shrink-0 bg-blue-500" />
          <div className="space-y-3 text-sm sm:text-base leading-relaxed text-gray-400">
            <p>{p.desc}</p>
            {p.detail && <p>{p.detail}</p>}
            {p.highlight && <p className="text-blue-300/90 text-sm font-medium">{p.highlight}</p>}
          </div>
        </div>
        <div aria-hidden="true" className="mt-5 inline-flex items-center gap-2 text-sm font-medium text-blue-400">
          <Link2 className="size-4" /> Project links
        </div>
      </div>

      <button
        ref={trigger}
        type="button"
        className="project-trigger"
        aria-label={`${p.title} project links`}
        aria-expanded={revealed}
        aria-controls={linksId}
        onClick={() => {
          if (pinned) setHovered(false)
          setPinned(!pinned)
        }}
      />

      <div
        id={linksId}
        className={`project-face project-back ${faceClass}`}
        inert={!revealed}
        aria-hidden={!revealed}
        onFocus={() => setLinksFocused(true)}
        onBlur={(event) => {
          if (!event.currentTarget.contains(event.relatedTarget)) setLinksFocused(false)
        }}
      >
        <div className="text-center">
          {Logo && (
            <div className="mb-3 mx-auto flex size-12 sm:size-14 md:size-16 items-center justify-center rounded-xl border border-white/10">
              <Logo className={`${logoColor} size-6 sm:size-7 md:size-9`} aria-hidden="true" />
            </div>
          )}
          <p className="mb-4 text-xl sm:text-2xl font-bold text-white">{p.title}</p>
          {p.technologies && <ProjectTechnologyLogos technologies={p.technologies} compact />}
          <div className="flex flex-wrap justify-center gap-3">
            {[
              { label: 'Live', href: p.live, Icon: ExternalLink },
              { label: 'GitHub', href: p.github, Icon: Github }
            ].map(({ label, href, Icon }) => href ? (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${p.title} on ${label === 'Live' ? 'its live site' : 'GitHub'} (opens in a new tab)`}
                className="project-link"
              >
                <Icon aria-hidden="true" className="size-4" /> {label}
              </a>
            ) : (
              <span key={label} className="project-link project-link-unavailable">
                <Icon aria-hidden="true" className="size-4" /> {label} unavailable
              </span>
            ))}
          </div>
        </div>
      </div>
    </motion.article>
  )
}

const ActCreations = () => {

  const projects = [
    {
      title: 'FundFlow',
      technologies: [['Python', SiPython], ['PostgreSQL', SiPostgresql], ['Node.js', SiNodedotjs], ['Express', SiExpress], ['React', SiReact], ['Docker', SiDocker], ['GitHub Actions', SiGithubactions], ['Render', SiRender]],
      desc: 'An end-to-end global mutual-fund data platform that collects reference data, NAV observations and portfolio holdings from regulator and provider sources. Python ETL connectors validate and normalize records, preserve source provenance and use idempotent PostgreSQL upserts for repeatable ingestion.',
      detail: 'An Express REST API and React dashboard provide country coverage, fund search, NAV history, holdings and ETL monitoring. Scheduled GitHub Actions run bounded data refreshes, while run logs and validation reports expose data-quality gaps.',
      highlight: 'Hosted dataset verified in Dec 2026: 187K+ source fund records, 333K+ NAV observations and 5.4M+ holdings across 20 markets.',
      live: 'https://fundflow-m7s1.onrender.com/',
      github: 'https://github.com/Ansari-Maaz/Mutual-Funds-ETL-Pipeline',
      logo: BarChart3
    },
    {
      title: 'LinkVault',
      technologies: [['React', SiReact], ['TypeScript', SiTypescript], ['Supabase', SiSupabase], ['PostgreSQL', SiPostgresql], ['Tailwind CSS', SiTailwindcss], ['Vite', SiVite], ['Vercel', SiVercel]],
      desc: 'A full-stack personal knowledge vault for saving links, articles, videos, documents and notes in a searchable library. Nested folders, tags, favorites, a customizable dashboard and command-palette search help users organize material and find it again quickly.',
      detail: 'Supports URL metadata extraction, browser bookmark imports, library exports, revocable read-only sharing and a Chromium quick-save extension. Supabase provides authentication, Postgres, file storage and row-level access policies for private-by-default libraries.',
      live: 'https://linkvaultstudio.vercel.app/',
      github: 'https://github.com/Ansari-Maaz/Linkvault',
      logo: LinkVaultMark
    },
    {
      title: 'StockSight',
      technologies: [['Python', SiPython], ['Django', SiDjango], ['NumPy', SiNumpy], ['pandas', SiPandas], ['Chart.js', SiChartdotjs], ['Docker', SiDocker], ['Render', SiRender]],
      desc: 'A local-first stock market research dashboard with interactive price and volume charts, stock comparisons, a screener, company-specific news and a browser-local watchlist. Historical market data is cached by ticker and incrementally refreshed, retaining available records if a provider is unavailable.',
      detail: 'The hosted lightweight forecasting model uses NumPy ridge regression over historical closing-price windows and evaluates predictions against a naive baseline on chronological holdout data. Reports include MAE, RMSE, MAPE and directional accuracy so forecast quality is transparent.',
      live: 'https://stocksight-oqhk.onrender.com/dashboard/',
      github: 'https://github.com/Ansari-Maaz/StockSight',
      logo: StockSightMark
    },
    {
      title: 'CV Object Detection',
      technologies: [['Python', SiPython], ['YOLOv5', SiUltralytics], ['Roboflow', SiRoboflow], ['Kaggle', SiKaggle], ['Google Colab', SiGooglecolab]],
      desc: 'Collected raw datasets from Kaggle and manually annotated images using Roboflow to create custom training labels. The model was trained using YOLOv5 on Google Colab GPU, enabling detection of multiple real‑world objects including cat, dog, face, person, fire, and smoke. The project focused on building a complete computer vision pipeline from dataset preparation to model training and evaluation.',
      icon: <ScanSearch className="text-gray-400 transition-colors duration-300 group-hover:text-blue-500" />
    },
    {
      title: 'Chat with PDF',
      technologies: [['Python', SiPython], ['NLP', BrainCircuit], ['PyPDF2', FileText]],
      desc: 'Built an NLP powered document interaction tool that allows users to ask natural language questions about PDF files. Implemented text extraction, intelligent document chunking, and semantic search techniques to quickly retrieve relevant information from large documents and improve information accessibility.',
      icon: <FileText className="text-gray-400 transition-colors duration-300 group-hover:text-blue-500" />
    },
    {
      title: 'Web Tech Learner',
      technologies: [['HTML', SiHtml5], ['CSS', FaCss3Alt], ['JavaScript', SiJavascript], ['PHP', SiPhp]],
      desc: 'Developed a collection of reusable UI components to help users quickly build custom web interfaces. Created multiple design elements such as button‑1, button‑2, loader‑1, loader‑2 and other styled components, each with dedicated class names so developers can easily mix, customize, and implement them across different layouts.',
      icon: <Terminal className="text-gray-400 transition-colors duration-300 group-hover:text-blue-500" />
    }
  ]

  return (
    <section className="py-24 sm:py-32 md:py-40 px-4 sm:px-6 bg-white/[0.01]">

      <SectionTitle subtitle="Turning logic into functional software solutions.">
        Projects
      </SectionTitle>

      <div className="max-w-4xl mx-auto flex flex-col gap-10">
        {projects.map((project, i) => (
          <ProjectCard key={project.title} project={project} index={i} />
        ))}
      </div>

    </section>
  )
}

// ---------------- MAIN APP ----------------
export default function App() {

  return (
    <div className="relative text-white font-sans antialiased bg-black">

      <ParticleBackground />

      <div className="relative z-10">

      <ActOrigin />
      <ActGrowth />
      <ActEvolution />
      <ActExperience />
      <ActCreations />

      <footer className="py-20 sm:py-24 md:py-32 px-4 sm:px-6 text-center border-t border-white/5 bg-black/8 backdrop-blur-[3px]">

        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="text-3xl sm:text-4xl md:text-6xl font-black mb-5 sm:mb-6"
        >
          Let's Build Something <span className="text-blue-500">Impactful</span>
        </motion.h2>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="text-sm sm:text-base text-gray-400 max-w-2xl mx-auto mb-10 sm:mb-12"
        >
          I'm always interested in working on challenging problems involving AI and Data.
          <br />If you have an opportunity or collaboration idea, feel free to reach out.
        </motion.p>

        <a
          href="mailto:maazansari1710@gmail.com"
          className="inline-flex items-center justify-center px-7 sm:px-10 py-3.5 sm:py-5 text-sm sm:text-base bg-white text-black rounded-full font-bold transition-transform duration-300 transform-gpu hover:scale-105 hover:text-black hover:blur-none"
        >
          Initiate Contact
        </a>

        <p className="mt-8 sm:mt-10 text-xs sm:text-sm tracking-[0.2em] uppercase text-gray-500">
          Follow me
        </p>

        <div className="mt-5 sm:mt-6 flex justify-center gap-6 sm:gap-8 text-gray-500 [&_svg]:w-6 [&_svg]:h-6 sm:[&_svg]:w-7 sm:[&_svg]:h-7">

          <a href="https://github.com/Ansari-Maaz" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-blue-500 transition-colors">
            <Github />
          </a>

          <a href="https://www.linkedin.com/in/maazansari1710/" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-blue-500 transition-colors">
            <Linkedin />
          </a>

          <a href="https://x.com/https_Maaz" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-blue-500 transition-colors">
            <SiX />
          </a>

        </div>

        <div className="mt-6 sm:mt-8 text-[11px] sm:text-xs text-gray-600 flex justify-center items-center gap-2">
          <MapPin size={12} /> Mumbai, Maharashtra
        </div>

        <p className="text-[10px] text-gray-700 mt-4">Maaz Ansari © 2026</p>

      </footer>

      </div>

    </div>
  )
}
