import { Github, Linkedin, Mail } from 'lucide-react'

export default function Footer() {
  return (
    <footer style={{ background: '#0a0a1a', borderTop: '1px solid rgba(255,255,255,0.06)' }}>
      <div className="max-w-6xl mx-auto px-6 py-10">
        <div className="grid md:grid-cols-3 gap-8 mb-8">
          <div>
            <p className="font-bold text-lg mb-3">
              <span className="text-purple-400">&lt;/&gt;</span>
              <span className="text-white ml-1">JOSE</span>
              <span className="text-purple-400 ml-1">&lt;/&gt;</span>
            </p>
            <p className="text-gray-500 text-sm leading-relaxed">
              Desarrollador Web Full Stack especializado en Next.js, React y TypeScript.
            </p>
          </div>

          {/* Social icons center - like reference */}
          <div className="flex items-center justify-center gap-5">
            <a href="https://github.com/josebdo" target="_blank" rel="noopener noreferrer"
              className="w-10 h-10 rounded-full flex items-center justify-center text-gray-400 hover:text-white hover:bg-white/10 transition-all"
              style={{ border: '1px solid rgba(255,255,255,0.1)' }}>
              <Github size={18} />
            </a>
            <a href="https://www.linkedin.com/in/jose-bienvenido-rivas-perez-488945149/" target="_blank" rel="noopener noreferrer"
              className="w-10 h-10 rounded-full flex items-center justify-center text-gray-400 hover:text-blue-400 hover:bg-blue-400/10 transition-all"
              style={{ border: '1px solid rgba(255,255,255,0.1)' }}>
              <Linkedin size={18} />
            </a>
            <a href="mailto:josebdo@gmail.com"
              className="w-10 h-10 rounded-full flex items-center justify-center text-gray-400 hover:text-purple-400 hover:bg-purple-400/10 transition-all"
              style={{ border: '1px solid rgba(255,255,255,0.1)' }}>
              <Mail size={18} />
            </a>
          </div>

          <div className="md:text-right">
            <p className="font-semibold text-white text-sm mb-3">Información</p>
            <ul className="space-y-2 text-sm text-gray-500">
              <li><a href="#sobre-mi" className="hover:text-purple-400 transition-colors">Sobre Mí</a></li>
              <li><a href="#proyectos" className="hover:text-purple-400 transition-colors">Proyectos</a></li>
              <li><a href="#contacto" className="hover:text-purple-400 transition-colors">Contacto</a></li>
            </ul>
          </div>
        </div>

        <div style={{ borderTop: '1px solid rgba(255,255,255,0.06)' }} className="pt-6 text-center">
          <p className="text-gray-600 text-sm">
            © {new Date().getFullYear()} Jose Rivas. Todos los derechos reservados.
          </p>
          <p className="text-gray-700 text-xs mt-1">
            Desarrollado con ⚡ usando Next.js 14 & Tailwind CSS
          </p>
        </div>
      </div>
    </footer>
  )
}
