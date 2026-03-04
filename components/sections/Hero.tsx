import Image from 'next/image'
import { Mail, Download } from 'lucide-react'

export default function Hero() {
  return (
    <section id="inicio" className="min-h-screen flex items-center pt-20 pb-10" style={{ background: 'linear-gradient(135deg, #0d0d2b 0%, #12122e 50%, #0a0a1a 100%)' }}>
      <div className="max-w-6xl mx-auto px-6 w-full">
        <div className="grid lg:grid-cols-2 gap-12 items-center">

          {/* Left — logo/imagen igual al reference */}
          <div className="flex justify-center lg:justify-start reveal">
            <div className="relative w-72 h-72 md:w-80 md:h-80 rounded-2xl overflow-hidden flex items-center justify-center transition-transform hover:scale-[1.02] duration-500 shadow-2xl shadow-purple-500/10"
              style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.1)' }}>
              <Image 
                src="/img/foto.jpg" 
                alt="Jose Rivas" 
                fill 
                className="object-cover transition-opacity duration-700 hover:opacity-90"
                sizes="(max-width: 768px) 288px, 320px"
                priority
              />
            </div>
          </div>

          {/* Right — texto igual al reference */}
          <div className="reveal reveal-delay-1">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold leading-tight mb-4">
              <span className="text-white">Jose Rivas</span><br />
              <span className="text-purple-400">Desarrollador</span><br />
              <span className="text-purple-400">Web Full Stack</span>
            </h1>

            <p className="text-gray-300 text-lg leading-relaxed mb-3">
              Creo sitios web <strong className="text-white">rápidos, accesibles y optimizados para SEO</strong> que convierten visitantes en clientes.
            </p>
            <p className="text-gray-400 leading-relaxed mb-8">
              Especializado en <strong className="text-white">Next.js</strong>, <strong className="text-white">React</strong> y <strong className="text-white">TypeScript</strong>. Transformo tus ideas en experiencias digitales profesionales con código limpio y escalable.
            </p>

            {/* Botones igual al reference */}
            <div className="flex flex-wrap gap-4 mb-6">
              <a href="#contacto" className="btn-primary">
                <Mail size={16} /> Hablemos de tu proyecto
              </a>
              <a href="#proyectos" className="btn-secondary">
                Ver mi trabajo
              </a>
            </div>

            {/* Download CV */}
            <a href="#" className="inline-flex items-center gap-2 text-sm text-gray-400 hover:text-purple-400 transition-colors">
              <Download size={14} /> Descargar CV
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
