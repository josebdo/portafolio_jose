'use client'
import { useState } from 'react'
import { ExternalLink, Github, ChevronDown, ChevronUp } from 'lucide-react'

const projects = [
  {
    id: 'trenzas',
    title: 'Trenzas & Glamour',
    subtitle: 'SaaS de gestión para salón de belleza',
    tags: ['SaaS', 'Reservas', 'Multi-rol', 'WhatsApp'],
    stack: ['Next.js', 'TypeScript', 'Supabase', 'Tailwind CSS', 'PostgreSQL'],
    validation: '✓ Sistema en producción con roles, reservas y gestión completa de agenda.',
    problem: 'Los salones de belleza pierden clientes por no-shows y pierden tiempo gestionando citas manualmente por WhatsApp o llamadas.',
    solution: 'App web con flujo de reservas paso a paso, control de horarios por empleada, sistema de veto para clientes problemáticos y recordatorios vía WhatsApp.',
    value: ['Reducción de no-shows con sistema de veto automático', 'Agenda digital eliminando errores de doble reserva', 'Notificaciones WhatsApp sin costo adicional', 'Panel admin con visibilidad total del negocio'],
    features: ['Sistema de roles: superadmin, admin, empleada y cliente', 'Calendario inteligente con bloqueo automático de slots', 'Horario individual por empleada', 'Sistema de blacklist para clientes problemáticos', 'Notificaciones WhatsApp automáticas', 'RLS completo en Supabase'],
    github: 'https://github.com/josebdo/trenzas_glamour',
    live: null,
    gradient: 'from-rose-900 to-pink-950',
    screens: ['Dashboard', 'Reservas', 'Empleadas', 'Clientes'],
  },
  {
    id: 'uptask',
    title: 'UpTask',
    subtitle: 'Gestor de proyectos y tareas colaborativo',
    tags: ['SaaS', 'Colaboración', 'Auth', 'Fullstack'],
    stack: ['React', 'TypeScript', 'Node.js', 'Express', 'MongoDB', 'JWT', 'Nodemailer'],
    validation: '✓ Producto funcional con autenticación JWT, confirmación por email y gestión completa de proyectos.',
    problem: 'Equipos pequeños necesitan una herramienta simple para organizar proyectos sin pagar por soluciones empresariales complejas.',
    solution: 'SaaS con autenticación JWT, confirmación de email via Nodemailer, gestión de proyectos, asignación de tareas y estados personalizables.',
    value: ['Centralización de proyectos y tareas en un solo lugar', 'Colaboración en equipo con asignación de roles', 'Autenticación segura con confirmación por email', 'Estados personalizables por proyecto'],
    features: ['Autenticación completa con JWT', 'Confirmación de cuenta por email (Nodemailer)', 'CRUD de proyectos con colaboradores', 'Estados de tareas personalizables', 'API REST con Express y TypeScript', 'Base de datos MongoDB con Mongoose'],
    github: 'https://github.com/josebdo/UpTask_Frontend',
    live: null,
    gradient: 'from-blue-900 to-indigo-950',
    screens: ['Dashboard', 'Proyectos', 'Tareas', 'Perfil'],
  },
  {
    id: 'inmobiliaria',
    title: 'REST API Inmobiliaria',
    subtitle: 'API REST fullstack para gestión inmobiliaria',
    tags: ['REST API', 'Testing', 'TypeScript', 'Fullstack'],
    stack: ['Node.js', 'Express', 'TypeScript', 'PostgreSQL', 'Sequelize', 'Jest', 'Supertest', 'React', 'Vite'],
    validation: '✓ API REST funcional con suite de tests automatizados y frontend React conectado.',
    problem: 'Las inmobiliarias necesitan centralizar su inventario de propiedades con una API confiable que garantice su funcionamiento mediante tests.',
    solution: 'API REST construida con Express y TypeScript, ORM Sequelize con PostgreSQL, testing con Jest y Supertest, y frontend React con Vite.',
    value: ['API confiable respaldada por tests automatizados', 'Gestión centralizada de propiedades', 'Frontend React desacoplado del backend', 'Código tipado con TypeScript end-to-end'],
    features: ['API REST completa con Express 5 y TypeScript', 'ORM Sequelize con PostgreSQL', 'Tests con Jest y Supertest', 'Frontend React + Vite', 'Validación con Express Validator', 'Variables de entorno con dotenv'],
    github: 'https://github.com/josebdo/rest_apis_typescript_frontend',
    live: null,
    gradient: 'from-amber-900 to-orange-950',
    screens: ['Dashboard', 'Propiedades', 'Clientes', 'Reportes'],
  },
  {
    id: 'quiosco',
    title: 'Quiosco Next — Pizzería',
    subtitle: 'Sistema de pedidos para restaurante',
    tags: ['POS', 'Pedidos', 'Prisma', 'Cloudinary'],
    stack: ['Next.js 14', 'TypeScript', 'Prisma', 'PostgreSQL', 'Cloudinary', 'Zustand', 'SWR'],
    validation: '✓ Sistema de quiosco funcional con gestión de menú, pedidos y actualizaciones en tiempo real.',
    problem: 'Los restaurantes pierden tiempo tomando pedidos manualmente y cometen errores que afectan la experiencia del cliente.',
    solution: 'Quiosco digital con carrito de compras, gestión de menú desde panel admin con imágenes en Cloudinary y estado de pedidos con SWR.',
    value: ['Reducción de errores en pedidos', 'Experiencia de autoservicio para clientes', 'Panel admin para gestionar menú en tiempo real', 'Actualización automática de estado de pedidos'],
    features: ['Flujo de pedido completo desde selección hasta confirmación', 'Panel admin para menú y categorías', 'Imágenes con Cloudinary', 'Carrito global con Zustand', 'Actualizaciones en tiempo real con SWR', 'ORM Prisma con seeds incluidos'],
    github: 'https://github.com/josebdo/quisco_next_app_router',
    live: null,
    gradient: 'from-green-900 to-emerald-950',
    screens: ['Menú', 'Carrito', 'Admin', 'Pedidos'],
  },
  {
    id: 'cristal',
    title: 'Cristal Event Planner',
    subtitle: 'E-commerce de productos personalizados',
    tags: ['E-commerce', 'Catálogo', 'Supabase', 'shadcn/ui'],
    stack: ['Next.js', 'TypeScript', 'Supabase', 'Tailwind CSS', 'shadcn/ui', 'React Hook Form', 'Zod'],
    validation: '✓ E-commerce funcional con catálogo, sistema de pedidos y panel de administración.',
    problem: 'Negocios de productos personalizados no tienen presencia digital y gestionan pedidos por Instagram sin orden ni trazabilidad.',
    solution: 'E-commerce con catálogo de productos, pedidos validados con Zod, panel admin con Supabase y UI accesible con shadcn/ui.',
    value: ['Presencia digital profesional para el negocio', 'Pedidos organizados con trazabilidad completa', 'Catálogo fácil de gestionar desde el panel admin', 'Formularios validados que reducen errores'],
    features: ['Catálogo de productos con categorías y filtros', 'Sistema de pedidos con validación Zod', 'Panel admin con Supabase', 'RLS para seguridad de datos', 'UI con shadcn/ui', 'React Hook Form + Zod'],
    github: 'https://github.com/josebdo/Cristal-Event-Planner',
    live: null,
    gradient: 'from-purple-900 to-violet-950',
    screens: ['Catálogo', 'Producto', 'Pedido', 'Admin'],
  },
]

function ProjectCard({ project }: { project: typeof projects[0] }) {
  const [open, setOpen] = useState(false)

  return (
    <div className="dark-card overflow-hidden">
      {/* Screenshot area with EN PRODUCCIÓN badge - exactly like reference */}
      <div className={`relative h-52 bg-gradient-to-br ${project.gradient} flex items-center justify-center overflow-hidden`}>
        <div className="absolute inset-0 opacity-30" style={{ backgroundImage: 'radial-gradient(circle at 20% 50%, rgba(255,255,255,0.1) 0%, transparent 50%)' }} />
        {/* Mock screenshot */}
        <div className="w-11/12 h-36 rounded-lg bg-black/40 border border-white/10 p-3 backdrop-blur-sm">
          <div className="flex items-center gap-1.5 mb-2">
            <div className="w-2 h-2 rounded-full bg-red-400/60" />
            <div className="w-2 h-2 rounded-full bg-yellow-400/60" />
            <div className="w-2 h-2 rounded-full bg-green-400/60" />
            <div className="h-3 flex-1 rounded bg-white/5 ml-2" />
          </div>
          <div className="grid grid-cols-3 gap-1.5 h-24">
            <div className="bg-white/5 rounded" />
            <div className="col-span-2 space-y-1.5">
              <div className="h-2 bg-white/10 rounded w-3/4" />
              <div className="h-2 bg-white/5 rounded w-full" />
              <div className="h-2 bg-white/5 rounded w-2/3" />
              <div className="h-8 bg-purple-500/20 rounded mt-2 border border-purple-500/30" />
            </div>
          </div>
        </div>
        {/* Badge EN PRODUCCIÓN */}
        <div className="prod-badge">🚀 EN PRODUCCIÓN</div>
      </div>

      <div className="p-5">
        <h3 className="text-xl font-bold text-white mb-0.5">{project.title}</h3>
        <p className="text-gray-400 text-sm mb-3">{project.subtitle}</p>

        {/* Tags */}
        <div className="flex flex-wrap gap-1.5 mb-3">
          {project.tags.map((t) => <span key={t} className="tag-pill">{t}</span>)}
        </div>

        {/* Description */}
        <p className="text-gray-400 text-sm leading-relaxed mb-3 line-clamp-3">
          {project.problem.slice(0, 120)}...
        </p>

        {/* Stack */}
        <div className="flex flex-wrap gap-1.5 mb-3">
          {project.stack.map((t) => (
            <span key={t} className="text-xs px-2.5 py-1 rounded-full border border-white/10 text-gray-400">
              {t}
            </span>
          ))}
        </div>

        {/* Validation */}
        <div className="validation-box mb-4">{project.validation}</div>

        {/* Toggle */}
        <button
          onClick={() => setOpen(!open)}
          className="flex items-center gap-2 text-sm text-purple-400 hover:text-purple-300 transition-colors font-medium"
        >
          {open ? <><ChevronUp size={14} /> Cerrar detalles</> : <><ChevronDown size={14} /> Ver detalles</>}
        </button>

        {/* Expanded */}
        {open && (
          <div className="mt-4 pt-4 border-t border-white/05 space-y-4">
            <div>
              <h4 className="font-bold text-white text-sm mb-1">Problema</h4>
              <p className="text-gray-400 text-sm leading-relaxed">{project.problem}</p>
            </div>
            <div>
              <h4 className="font-bold text-white text-sm mb-1">Solución</h4>
              <p className="text-gray-400 text-sm leading-relaxed">{project.solution}</p>
            </div>
            <div>
              <h4 className="font-bold text-white text-sm mb-2">Valor</h4>
              <ul className="space-y-1">
                {project.value.map((v, i) => (
                  <li key={i} className="text-sm text-gray-400 flex items-start gap-2">
                    <span className="text-teal-400 mt-0.5">✓</span> {v}
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h4 className="font-bold text-purple-400 text-sm mb-2">Features clave</h4>
              <ul className="space-y-1">
                {project.features.map((f, i) => (
                  <li key={i} className="text-sm text-gray-400 flex items-start gap-2">
                    <span className="text-purple-400 mt-0.5">•</span> {f}
                  </li>
                ))}
              </ul>
            </div>

            {/* Capturas - like reference */}
            <div>
              <h4 className="font-bold text-white text-sm mb-3">Capturas</h4>
              <div className="grid grid-cols-2 gap-2">
                {project.screens.map((screen) => (
                  <div key={screen} className="rounded-lg overflow-hidden border border-white/10">
                    <div className={`h-16 bg-gradient-to-br ${project.gradient} opacity-70 flex items-center justify-center`}>
                      <div className="w-full h-full p-2">
                        <div className="h-2 bg-white/20 rounded mb-1 w-1/2" />
                        <div className="h-1.5 bg-white/10 rounded mb-1 w-full" />
                        <div className="h-1.5 bg-white/10 rounded w-3/4" />
                      </div>
                    </div>
                    <p className="text-xs text-gray-400 text-center py-1.5 bg-black/30">{screen}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Links */}
            <div className="flex gap-3 pt-2">
              <a href={project.github} target="_blank" rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-lg border border-white/15 text-sm text-gray-300 hover:border-purple-400/50 hover:text-purple-400 transition-all">
                <Github size={14} /> Ver código
              </a>
              {project.live && (
                <a href={project.live} target="_blank" rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-teal-600 text-white text-sm font-medium hover:bg-teal-500 transition-colors">
                  <ExternalLink size={14} /> Visitar sitio
                </a>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

export default function Projects() {
  return (
    <section id="proyectos" className="py-20" style={{ background: 'linear-gradient(180deg, #0d0d2b 0%, #0a0a1a 100%)' }}>
      <div className="max-w-6xl mx-auto px-6">
        <h2 className="section-title reveal">Proyectos Destacados</h2>
        <p className="text-center text-gray-400 mb-4 reveal reveal-delay-1">
          Selección de productos en producción con enfoque en resultados de negocio reales
        </p>

        {/* Sub-header like reference */}
        <div className="flex items-center gap-3 mb-10 reveal reveal-delay-2">
          <span className="text-purple-400 text-lg">🚀</span>
          <span className="text-purple-400 font-semibold">En Producción — Productos & Apps</span>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {projects.map((p) => <ProjectCard key={p.id} project={p} />)}
        </div>
      </div>
    </section>
  )
}
