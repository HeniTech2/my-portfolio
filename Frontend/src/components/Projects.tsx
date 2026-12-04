import { Github, ExternalLink } from 'lucide-react'
import Section, { Reveal } from './Section'

interface Project {
  name: string
  desc: string
  highlights: string[]
  tags: string[]
  demo?: string   // live deployed site -> shows "Live Demo" button
  github?: string // source code -> shows "GitHub" button
  inProgress?: boolean // shows an "In progress" label
}

const projects: Project[] = [
  {
    name: 'Yuna – Ethiopian E-Commerce Marketplace',
    desc: 'Full-stack online store for fashion, beauty and home products in Ethiopia, with a complete admin panel to run the shop without touching code.',
    highlights: [
      'Three checkout options: Cash on Delivery, Chapa online payment, and CBE bank transfer with receipt upload and admin approve/reject.',
      'Admin panel with 14 pages: products, orders, payments, customers, coupons, reviews, messages, blog, analytics, marketing and a site customizer.',
      'AI shopping assistant "Selam" (Gemini) that answers in English or Amharic using live catalog and stock data.',
      'Product reviews with moderation, wishlist, order tracking, 3D product viewer, delivery map pin, password reset by email.',
    ],
    tags: ['React', 'Vite', 'Tailwind CSS', 'Node.js', 'Express', 'Prisma', 'PostgreSQL', 'Cloudinary'],
    demo: 'https://e-commerce-web-app-nine-puce.vercel.app',
    github: 'https://github.com/HeniTech2/E-Commerce-Web-App',
  },
  {
    name: 'Himra College Management System',
    desc: 'Management portal for Himra Health Science and Business College covering registration, schedules, attendance, grades and certificates, with a separate dashboard for each of 7 roles.',
    highlights: [
      'Role-based dashboards for admin, registrar, HR, dean, department head, teacher and student.',
      'Grade approval workflow that moves from teacher to department head, dean and registrar, with history and logs.',
      'Course assignment, classroom and block/room allocation, attendance sessions, academic history and graduation records.',
      'PDF certificate generation, reports, system logs and health monitoring, maintenance mode, and an announcements manager with photos and videos.',
      'Migrated the database from MySQL to PostgreSQL.',
    ],
    tags: ['React', 'Vite', 'Node.js', 'Express', 'PostgreSQL', 'JWT', 'PDFKit'],
    demo: 'https://himara-college.onrender.com',
    github: 'https://github.com/HeniTech2/IHECS',
  },
  {
    name: 'Kidus Gebrael Hospital Management System',
    desc: 'Hospital management system for Kidus Gebrael Hospital with role-based access for reception, doctors, pharmacy and admin, plus a public website with an admin content manager, in English and Amharic.',
    highlights: [
      'Patient registration, appointments, cashier desk, ID management and medical inventory.',
      'Large role-permission model with 39 web pages and 241 backend endpoints.',
      'Staff chat between roles (doctor, lab, nurse, midwifery, admin).',
    ],
    tags: ['React', 'Vite', 'Tailwind CSS', 'Node.js', 'Express', 'MySQL'],
    demo: 'https://khms-frontend.onrender.com',
  },
  {
    name: 'KHMS Mobile App',
    desc: 'Mobile companion app for the Kidus Gebrael Hospital Management System. It signs in through the same backend and follows its roles and workflows, with English and Amharic.',
    highlights: [
      'Native screens built from the hospital UI kit, such as the doctor dashboard.',
      'Uses the existing KHMS login and token API, so web and mobile share one backend.',
    ],
    tags: ['React Native', 'TypeScript', 'REST API'],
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

      <div className="grid md:grid-cols-2 gap-6 lg:gap-8">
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

              <ul className="space-y-2 mb-5">
                {project.highlights.map((point) => (
                  <li key={point} className="text-gray-400 text-sm flex items-start gap-2">
                    <span className="text-purple-400 mt-0.5">•</span>
                    <span>{point}</span>
                  </li>
                ))}
              </ul>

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