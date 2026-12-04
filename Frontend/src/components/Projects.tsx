import { Github, ExternalLink } from 'lucide-react'
import Section, { Reveal } from './Section'

interface Project {
  name: string
  desc: string
  tags: string[]
  demo?: string   // live deployed site -> shows "Live Demo" button
  github?: string // source code -> shows "GitHub" button
  inProgress?: boolean // shows an "In progress" label
}

const projects: Project[] = [
  {
    name: 'Kidus Gebrael Hospital Management System',
    desc: 'Hospital management system for a medical clinic with role-based access for reception, doctors, pharmacy and admin. Covers patient registration, appointments, medical inventory and a public website with an admin content manager, in English and Amharic.',
    tags: ['React', 'Node.js', 'Express', 'MySQL', 'Tailwind CSS'],
    demo: 'https://khms-frontend.onrender.com',
  },
  {
    name: 'KHMS Mobile App',
    desc: 'React Native (Expo) mobile app for the hospital system, using the same Node/Express backend.',
    tags: ['React Native', 'Expo', 'TypeScript'],
    inProgress: true,
  },
  {
    name: 'Marqato – Ethiopian Handmade Goods Marketplace',
    desc: 'Full‑stack e‑commerce marketplace with product, cart and order management, online payments (Chapa), manual bank‑transfer checkout with admin approval, reviews, coupons, an admin panel, an AI shopping assistant with voice input, and English/Amharic support.',
    tags: ['React', 'Express', 'Prisma', 'PostgreSQL', 'Gemini API'],
    demo: 'https://e-commerce-web-app-nine-puce.vercel.app',
  },
  {
    name: 'Himra College Management System (IHBC)',
    desc: 'College management system for Himra Health Science and Business College with portals for admin, dean, department head, teacher, student, registrar and HR. Covers courses and course assignment, classrooms, attendance, grades and academic results, announcements with photos and videos, reports, system health and activity logs.',
    tags: ['React', 'Vite', 'Express', 'PostgreSQL'],
  },
  {
    name: 'College Management System',
    desc: 'Full‑stack college management system with 24 modules for admin, teacher and student roles, built on a config‑driven frontend and a generic CRUD API.',
    tags: ['React', 'Vite', 'Tailwind CSS', 'Express', 'Prisma', 'PostgreSQL'],
    demo: 'https://himara-college.onrender.com',
  },
  {
    name: 'TaskFlow – Mobile Task App',
    desc: 'Mobile task app built while learning React Native, with an Express and TypeScript backend.',
    tags: ['React Native', 'Expo', 'Express', 'TypeScript'],
    inProgress: true,
  },
]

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

              <p className="text-gray-300 mb-4">{project.desc}</p>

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