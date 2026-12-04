import { useState } from 'react'
import { Github, ExternalLink } from 'lucide-react'
import Section, { Reveal } from './Section'

interface Project {
  name: string
  desc: string
  tags: string[]
  image?: string  // screenshot in Frontend/public/projects/ -> shows in the browser preview
  demo?: string   // live deployed site -> shows "Live Demo" button
  github?: string // source code -> shows "GitHub" button
  inProgress?: boolean // shows an "In progress" label
}

const projects: Project[] = [
  {
    name: 'Himra Health Science and Business College',
    desc: 'College management system with 7 role-based dashboards: admin, dean, department head, teacher, student, registrar and HR. Covers registration, course assignment, classrooms, attendance, a multi-level grade approval workflow, PDF certificates, announcements with photos and videos, reports, system health and activity logs.',
    tags: ['React', 'Vite', 'Express', 'PostgreSQL', 'JWT Auth'],
    image: '/projects/himra.jpg',
    demo: 'https://himara-college.onrender.com',
  },
  {
    name: 'Yuna – Online Fashion, Beauty & Home Store',
    desc: 'Full-stack online store with cart, coupons, reviews, wishlist and order tracking. Customers pay with Chapa, CBE bank transfer (approved by an admin) or cash on delivery. Includes an AI shopping assistant with voice input, an optional 3D product view and a 14-page admin panel.',
    tags: ['React', 'Vite', 'Tailwind CSS', 'Express', 'Prisma', 'PostgreSQL', 'Gemini API'],
    image: '/projects/yuna.jpg',
    demo: 'https://e-commerce-web-app-nine-puce.vercel.app',
  },
  {
    name: 'Kidus Gebrael Hospital Management System',
    desc: 'Hospital management system for a medical clinic with role-based access for reception, doctors, pharmacy and admin. Covers patient registration, appointments, cashier desk, medical inventory and a public website with an admin content manager, in English and Amharic.',
    tags: ['React', 'Node.js', 'Express', 'MySQL', 'Tailwind CSS'],
    image: '/projects/khms.jpg',
    demo: 'https://khms-frontend.onrender.com',
  },
]

const hostOf = (url?: string) =>
  url ? url.replace(/^https?:\/\//, '').replace(/\/$/, '') : ''

// Small browser window that shows the real UI of the project
const Preview = ({ project }: { project: Project }) => {
  const [failed, setFailed] = useState(false)
  const showImage = Boolean(project.image) && !failed

  return (
    <a
      href={project.demo}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`Open ${project.name} live demo`}
      className="group block mb-6 rounded-xl overflow-hidden border border-white/20 bg-black/30 shadow-lg shadow-black/30"
    >
      {/* browser top bar */}
      <div className="flex items-center gap-3 px-3 py-2 bg-white/10 border-b border-white/10">
        <span className="flex gap-1.5 shrink-0">
          <span className="w-2.5 h-2.5 rounded-full bg-red-400/80" />
          <span className="w-2.5 h-2.5 rounded-full bg-yellow-400/80" />
          <span className="w-2.5 h-2.5 rounded-full bg-green-400/80" />
        </span>
        <span className="flex-1 min-w-0 truncate text-[11px] text-gray-300 bg-black/30 rounded-md px-2 py-0.5 text-center">
          {hostOf(project.demo)}
        </span>
      </div>

      {/* screenshot */}
      <div className="relative aspect-[21/10] overflow-hidden">
        {showImage ? (
          <img
            src={project.image}
            alt={`${project.name} screenshot`}
            loading="lazy"
            onError={() => setFailed(true)}
            className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-purple-500/40 to-pink-500/40">
            <span className="text-6xl font-bold text-white/80">{project.name.charAt(0)}</span>
          </div>
        )}

        {/* hover hint */}
        <div className="absolute inset-0 flex items-center justify-center bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
          <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/20 backdrop-blur-sm text-white text-sm font-medium">
            <ExternalLink className="w-4 h-4" />
            Open live demo
          </span>
        </div>
      </div>
    </a>
  )
}

const Projects = () => {
  return (
    <Section id="projects">
      <div className="flex items-center gap-3 mb-12">
        <Github className="w-8 h-8 text-white" />
        <h2 className="text-4xl md:text-5xl font-bold text-white">My Projects</h2>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
        {projects.map((project, idx) => (
          <Reveal key={project.name} delay={idx * 0.08} className="h-full">
            <div className="flex flex-col h-full p-6 md:p-8 bg-white/5 backdrop-blur-sm rounded-3xl border border-white/20 hover:border-white/40 transition-colors">
              {/* UI PREVIEW */}
              <Preview project={project} />

              <div className="flex justify-between items-start mb-3 gap-3">
                <h3 className="text-2xl font-bold text-white">{project.name}</h3>
                {project.demo && (
                  <span className="flex items-center gap-1.5 shrink-0 mt-1.5 text-xs text-green-300">
                    <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
                    Live
                  </span>
                )}
                {project.inProgress && (
                  <span className="flex items-center gap-1.5 shrink-0 mt-1.5 text-xs text-amber-300">
                    <span className="w-2 h-2 rounded-full bg-amber-400" />
                    In progress
                  </span>
                )}
              </div>

              <p
                className="text-gray-300 mb-4"
                style={{ textAlign: 'left', hyphens: 'manual' }}
              >
                {project.desc}
              </p>

              <div className="flex flex-wrap gap-2 mb-6">
                {project.tags.map((tag) => (
                  <span key={tag} className="px-3 py-1 bg-white/20 rounded-full text-sm text-white">
                    {tag}
                  </span>
                ))}
              </div>

              {/* BUTTONS (only shown when the project has a link) */}
              {(project.demo || project.github) && (
                <div className="flex flex-wrap gap-3 mt-auto">
                  {project.demo && (
                    <a
                      href={project.demo}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-gradient-to-r from-purple-500 to-pink-500 text-white text-sm font-medium hover:opacity-90 transition-opacity"
                    >
                      <ExternalLink className="w-4 h-4" />
                      Live Demo
                    </a>
                  )}
                  {project.github && (
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-5 py-2 rounded-full border border-white/30 text-white text-sm font-medium hover:bg-white/10 transition-colors"
                    >
                      <Github className="w-4 h-4" />
                      GitHub
                    </a>
                  )}
                </div>
              )}
            </div>
          </Reveal>
        ))}
      </div>
    </Section>
  )
}

export default Projects