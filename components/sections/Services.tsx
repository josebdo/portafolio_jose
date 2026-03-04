import { Monitor, Code2, Zap } from 'lucide-react'

const services = [
  {
    Icon: Monitor,
    title: 'Diseño Web Responsivo',
    desc: 'Sitios web que se adaptan perfectamente a cualquier dispositivo. Optimizados para móviles, tablets y desktop con diseño moderno y experiencia de usuario fluida.',
    checks: ['Mobile-first', 'UX optimizada', 'Carga rápida'],
    gradient: 'from-blue-900 via-blue-800 to-indigo-900',
  },
  {
    Icon: Code2,
    title: 'Desarrollo Web Full Stack',
    desc: 'Desarrollo completo de aplicaciones web con Next.js, React y TypeScript. Desde landing pages hasta aplicaciones complejas con backend integrado y bases de datos.',
    checks: ['Next.js y React', 'TypeScript', 'Escalable'],
    gradient: 'from-purple-900 via-violet-800 to-purple-900',
  },
  {
    Icon: Zap,
    title: 'Optimización y SEO Técnico',
    desc: 'Mejoro la velocidad, accesibilidad y posicionamiento en buscadores de tu sitio web. Core Web Vitals optimizados, código limpio y estructura semántica correcta.',
    checks: ['SEO técnico', 'Performance', 'Accesibilidad'],
    gradient: 'from-teal-900 via-cyan-800 to-teal-900',
  },
]

export default function Services() {
  return (
    <section id="servicios" className="py-20" style={{ background: '#0d0d2b' }}>
      <div className="max-w-6xl mx-auto px-6">
        <h2 className="section-title reveal">Servicios de Desarrollo Web</h2>
        <p className="text-center text-gray-400 mb-14 reveal reveal-delay-1">
          Soluciones web completas con foco en rendimiento, accesibilidad y resultados de negocio.
        </p>

        <div className="grid md:grid-cols-3 gap-6">
          {services.map((svc, i) => {
            const { Icon } = svc
            return (
              <div key={i} className={`dark-card overflow-hidden reveal reveal-delay-${i + 1}`}>
                {/* Image area - gradient with icon like reference */}
                <div className={`h-52 bg-gradient-to-br ${svc.gradient} flex items-center justify-center relative overflow-hidden`}>
                  <div className="absolute inset-0 opacity-20" style={{ backgroundImage: 'radial-gradient(circle at 30% 50%, rgba(139,92,246,0.4) 0%, transparent 60%), radial-gradient(circle at 70% 50%, rgba(45,212,191,0.3) 0%, transparent 60%)' }} />
                  <Icon size={64} className="text-white/80" strokeWidth={1} />
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-bold text-white mb-3">{svc.title}</h3>
                  <p className="text-gray-400 text-sm leading-relaxed mb-4">{svc.desc}</p>
                  <div className="flex flex-wrap gap-2">
                    {svc.checks.map((c) => (
                      <span key={c} className="tag-pill-teal">✓ {c}</span>
                    ))}
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
