import { Code2, Server, Wrench, Zap, Search, Accessibility } from 'lucide-react'

const groups = [
  {
    label: 'Frontend',
    icon: <Code2 className="w-6 h-6" />,
    color: 'text-purple-400',
    borderColor: 'border-purple-500/20',
    bgColor: 'bg-purple-500/5',
    skills: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS', 'JavaScript', 'HTML5 / CSS3'],
  },
  {
    label: 'Backend',
    icon: <Server className="w-6 h-6" />,
    color: 'text-blue-400',
    borderColor: 'border-blue-500/20',
    bgColor: 'bg-blue-500/5',
    skills: ['Node.js', 'Express', 'PostgreSQL', 'MongoDB', 'Prisma', 'REST API', 'JWT / Auth', 'Mysql'],
  },
  {
    label: 'Herramientas',
    icon: <Wrench className="w-6 h-6" />,
    color: 'text-teal-400',
    borderColor: 'border-teal-500/20',
    bgColor: 'bg-teal-500/5',
    skills: ['Git', 'Docker', 'Vercel', 'Supabase', 'Figma', 'Cloudinary', 'GitHub'],
  },
]

const stats = [
  {
    icon: <Search className="w-8 h-8" />,
    label: 'Optimización Técnica',
    desc: 'Sitios optimizados para motores de búsqueda con estructura semántica correcta',
    color: 'text-purple-400'
  },
  {
    icon: <Zap className="w-8 h-8" />,
    label: 'Performance',
    desc: 'Carga rápida y Core Web Vitals optimizados para mejor experiencia',
    color: 'text-yellow-400'
  },
  {
    icon: <Accessibility className="w-8 h-8" />,
    label: 'Accesibilidad',
    desc: 'Sitios accesibles para todos siguiendo estándares WCAG',
    color: 'text-blue-400'
  },
]

export default function Skills() {
  return (
    <section id="skills" className="py-24 relative overflow-hidden" style={{ background: '#0a0a1a' }}>
      {/* Background Decorative Elements */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-purple-600/5 rounded-full blur-3xl -mr-48 -mt-48" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-teal-600/5 rounded-full blur-3xl -ml-48 -mb-48" />

      <div className="max-w-6xl mx-auto px-6 relative z-10">
        <div className="text-center mb-16">
          <h2 className="section-title reveal inline-block border-b-2 border-purple-500/20 pb-2">Habilidades Técnicas</h2>
          <p className="max-w-2xl mx-auto text-gray-400 mt-6 reveal reveal-delay-1 text-lg leading-relaxed">
            Mi stack tecnológico está enfocado en crear soluciones de alto rendimiento,
            combinando las mejores prácticas de desarrollo moderno con un diseño excepcional.
          </p>
        </div>

        {/* Categories Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-20">
          {groups.map((g, gi) => (
            <div
              key={gi}
              className={`reveal reveal-delay-${gi + 1} dark-card p-8 group transition-all duration-500 hover:-translate-y-2`}
              style={{ border: '1px solid rgba(255,255,255,0.05)' }}
            >
              <div className={`mb-6 flex items-center gap-3 ${g.color}`}>
                <div className={`p-3 rounded-xl ${g.bgColor} ${g.borderColor} border group-hover:scale-110 transition-transform duration-300`}>
                  {g.icon}
                </div>
                <h3 className="font-bold text-xl tracking-tight text-white">{g.label}</h3>
              </div>

              <div className="flex flex-wrap gap-2">
                {g.skills.map((s) => (
                  <span
                    key={s}
                    className="px-3 py-1.5 rounded-lg text-xs font-medium bg-white/5 border border-white/10 text-gray-300 transition-all hover:border-purple-500/50 hover:text-white"
                  >
                    {s}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Stats Section with Divider */}
        <div className="pt-20 border-t border-white/5">
          <div className="grid md:grid-cols-3 gap-8">
            {stats.map((s, i) => (
              <div key={i} className="reveal p-8 rounded-2xl bg-gradient-to-b from-white/5 to-transparent border border-white/5 hover:border-white/10 transition-colors group">
                <div className={`mb-6 transition-transform duration-300 group-hover:scale-110 ${s.color}`}>
                  {s.icon}
                </div>
                <h4 className="font-bold text-xl text-white mb-3">{s.label}</h4>
                <p className="text-gray-400 text-sm leading-relaxed">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
