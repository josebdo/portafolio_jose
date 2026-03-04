import Image from 'next/image'

export default function About() {
  return (
    <section id="sobre-mi" className="py-20" style={{ background: 'linear-gradient(180deg, #0d0d2b 0%, #0a0a1a 100%)' }}>
      <div className="max-w-6xl mx-auto px-6">
        <h2 className="section-title reveal">Sobre Mí</h2>

        <div className="grid lg:grid-cols-2 gap-14 items-center mt-12">
          {/* Photo left - like reference */}
          <div className="flex justify-center reveal">
            <div className="relative w-80 h-96 rounded-2xl overflow-hidden group shadow-2xl shadow-purple-500/10"
              style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.1)' }}>
              <Image
                src="/img/foto.jpg"
                alt="Jose Rivas"
                fill
                className="object-cover transition-all duration-700"
                sizes="(max-width: 1024px) 320px, 384px"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0d0d2b] to-transparent opacity-40 group-hover:opacity-20 transition-opacity duration-700" />
            </div>
          </div>

          {/* Text right - exactly like reference */}
          <div className="reveal reveal-delay-2">
            <h3 className="text-2xl font-bold text-white mb-2">
              Desarrollador Web
              <span className="text-purple-400"> Enfocado en Resultados</span>
            </h3>

            <p className="text-gray-400 leading-relaxed mb-4">
              Soy un <strong className="text-white">desarrollador web full stack</strong> especializado en crear sitios web que no solo se ven bien, sino que{' '}
              <strong className="text-white">convierten visitantes en clientes</strong>. Mi enfoque está en el rendimiento, la accesibilidad y el SEO técnico.
            </p>
            <p className="text-gray-400 leading-relaxed mb-4">
              Trabajo con <strong className="text-white">Next.js, React y TypeScript</strong> para construir aplicaciones web modernas y escalables. Cada proyecto lo abordo pensando en la experiencia del usuario final y los objetivos de negocio del cliente.
            </p>

            <div className="mb-5">
              <p className="font-bold text-white mb-3">Mi proceso de trabajo:</p>
              <ul className="space-y-2">
                {[
                  'Análisis de requerimientos y objetivos del proyecto',
                  'Diseño de la arquitectura y planificación técnica',
                  'Desarrollo iterativo con feedback constante',
                  'Testing, optimización y despliegue',
                  'Documentación y soporte post-lanzamiento',
                ].map((step, i) => (
                  <li key={i} className="flex items-start gap-2 text-gray-400 text-sm">
                    <span className="text-purple-400 mt-0.5">•</span> {step}
                  </li>
                ))}
              </ul>
            </div>

            <p className="text-gray-400 text-sm leading-relaxed">
              Me mantengo actualizado con las últimas tecnologías y mejores prácticas de la industria. Creo en el código limpio, la comunicación clara y la entrega de valor real en cada línea de código.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
