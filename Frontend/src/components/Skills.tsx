import { Code } from 'lucide-react'
import Section, { Reveal } from './Section'

// Only technologies used in the projects listed in Projects.tsx.
const skillGroups = [
  {
    title: 'Frontend',
    items: ['React', 'TypeScript', 'JavaScript', 'Vite', 'Tailwind CSS', 'React Router', 'Framer Motion'],
  },
  {
    title: 'Backend',
    items: ['Node.js', 'Express', 'REST APIs', 'JWT Authentication', 'Nodemailer', 'PDFKit'],
  },
  {
    title: 'Databases',
    items: ['PostgreSQL', 'MySQL', 'Prisma'],
  },
  {
    title: 'Mobile',
    items: ['React Native'],
  },
  {
    title: 'Integrations & Tools',
    items: ['Chapa Payments', 'Cloudinary', 'Gemini API', 'Git & GitHub', 'Render', 'Vercel'],
  },
]

const Skills = () => {
  return (
    <Section id="skills">
      <div className="flex items-center gap-3 mb-12">
        <Code className="w-8 h-8 text-white" />
        <h2 className="text-4xl md:text-5xl font-bold text-white">Skills</h2>
      </div>

      <div className="space-y-10">
        {skillGroups.map((group, gIdx) => (
          <div key={group.title}>
            <h3 className="text-xl font-semibold text-purple-300 mb-4">{group.title}</h3>
            <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4 md:gap-6">
              {group.items.map((skill, idx) => (
                <Reveal key={skill} delay={(gIdx * 3 + idx) * 0.02}>
                  <div className="p-5 md:p-6 bg-white/10 backdrop-blur-sm rounded-2xl border border-white/20 text-center hover:bg-white/20 transition-colors">
                    <span className="text-lg text-white">{skill}</span>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        ))}
      </div>
    </Section>
  )
}

export default Skills