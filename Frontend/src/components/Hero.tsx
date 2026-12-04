import { motion } from 'framer-motion'
import { Mail, Phone, MapPin, Github, Linkedin, Download, ArrowRight, Eye } from 'lucide-react'
import { ReactTyped } from 'react-typed'
import { CONTAINER_CLASS } from './Section'

const Hero = () => {
  return (
    <section id="home" className="min-h-[85vh] flex items-center py-12 md:py-16">
      {/* Two equal columns: text touches the left edge, photo touches the right edge of max-w-7xl */}
      <div className={`${CONTAINER_CLASS} grid md:grid-cols-2 items-center gap-10 lg:gap-16`}>

        {/* LEFT SIDE */}
        <motion.div
          initial={{ opacity: 0, x: -24 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="space-y-5 w-full"
        >
          <div className="text-purple-400 font-medium">
            Available for work
          </div>

          <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold leading-tight">
            <span className="bg-gradient-to-r from-purple-400 via-pink-400 to-cyan-400 bg-clip-text text-transparent">
              Hi, I'm Henok
            </span>
          </h1>

          <div className="text-2xl md:text-3xl text-gray-300">
            <ReactTyped
              strings={[
                'Software Engineer',
                'Full-Stack Developer',
                'Problem Solver',
                'Tech Enthusiast'
              ]}
              typeSpeed={50}
              backSpeed={30}
              loop={true}
              className="text-purple-300 font-semibold"
            />
          </div>

          <p className="text-gray-400 text-base leading-relaxed max-w-xl">
            Software Engineering student at Injibara University. I build complete full-stack systems for
            real Ethiopian organizations: a hospital, a college and an online marketplace.
          </p>

          <div className="flex flex-wrap gap-4 pt-4">
            {/* VIEW: opens the resume in a new tab so it is displayed right away */}
            <a
              href="/Hnok_Amare_Resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full hover:shadow-lg hover:shadow-purple-500/50 transition-shadow"
            >
              <Eye className="w-5 h-5" />
              View Resume
            </a>

            {/* DOWNLOAD: saves the PDF to the device */}
            <a
              href="/Hnok_Amare_Resume.pdf"
              download="Henok_Amare_Resume.pdf"
              className="flex items-center gap-2 px-6 py-3 border border-purple-500/50 rounded-full hover:bg-purple-500/10 transition-colors"
            >
              <Download className="w-5 h-5" />
              Download
            </a>

            <a
              href="#contact"
              className="flex items-center gap-2 px-6 py-3 border border-purple-500/50 rounded-full hover:bg-purple-500/10 transition-colors"
            >
              Let's Connect
              <ArrowRight className="w-4 h-4" />
            </a>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-6">
            <a href="mailto:heni1500896@gmail.com" className="flex items-center gap-2 text-gray-400 hover:underline">
              <Mail className="w-4 h-4 text-purple-400" />
              <span className="text-sm">heni1500896@gmail.com</span>
            </a>

            <a href="tel:+251925325154" className="flex items-center gap-2 text-gray-400 hover:underline">
              <Phone className="w-4 h-4 text-purple-400" />
              <span className="text-sm">+251 925325154</span>
            </a>

            <div className="flex items-center gap-2 text-gray-400">
              <MapPin className="w-4 h-4 text-purple-400" />
              <span className="text-sm">Addis Ababa, Ethiopia</span>
            </div>

            <a href="https://github.com/HeniTech2" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-gray-400 hover:underline">
              <Github className="w-4 h-4 text-purple-400" />
              <span className="text-sm">github.com/HeniTech2</span>
            </a>

            <a href="https://www.linkedin.com/in/henok-amare" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-gray-400 hover:underline">
              <Linkedin className="w-4 h-4 text-purple-400" />
              <span className="text-sm">linkedin.com/in/henok-amare</span>
            </a>

            <a href="https://t.me/Heni_12_21" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-gray-400 hover:underline">
              <svg className="w-4 h-4 text-purple-400" viewBox="0 0 24 24" fill="currentColor">
                <path d="M2.01 21L23 12 2.01 3 2 10l15 2-15 2z" />
              </svg>
              <span className="text-sm">t.me/Heni_12_21</span>
            </a>
          </div>
        </motion.div>

        {/* RIGHT SIDE - PROFILE (pushed to the right edge on desktop) */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
          className="flex justify-center md:justify-end w-full"
        >
          <div className="relative">
            <div className="absolute inset-0 bg-gradient-to-r from-purple-500/30 to-cyan-500/30 rounded-full blur-2xl animate-pulse" />

            <div className="relative w-64 h-64 md:w-72 md:h-72 lg:w-96 lg:h-96 rounded-full overflow-hidden border-4 border-purple-500/30 shadow-2xl shadow-purple-500/20">
              <img
                src="/p1.jpg"
                alt="Henok Amare"
                className="w-full h-full object-cover"
                onError={(e) => {
                  (e.target as HTMLImageElement).src =
                    'https://ui-avatars.com/api/?name=Henok+Amare&background=8b5cf6&color=fff&bold=true&size=320'
                }}
              />
            </div>

            <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 bg-gradient-to-r from-purple-500 to-pink-500 px-4 py-1 rounded-full text-white text-sm font-medium shadow-lg whitespace-nowrap">
              Full-Stack Developer
            </div>
          </div>
        </motion.div>

      </div>
    </section>
  )
}

export default Hero