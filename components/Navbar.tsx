'use client'
import { useState, useEffect } from 'react'
import { Menu, X } from 'lucide-react'

const links = [
  { href: '#inicio', label: 'INICIO' },
  { href: '#servicios', label: 'SERVICIOS' },
  { href: '#proyectos', label: 'PROYECTOS' },
  { href: '#skills', label: 'SKILLS' },
  { href: '#sobre-mi', label: 'SOBRE MÍ' },
  { href: '#contacto', label: 'CONTACTO' },
]

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState('#inicio')

  return (
    <>
      <header className="fixed top-3 left-0 right-0 z-50">
        <div className="max-w-6xl mx-auto px-6">
          <div className="flex items-center justify-between h-14 px-6 rounded-xl" style={{ background: 'rgba(13,13,43,0.95)', backdropFilter: 'blur(12px)', border: '1px solid rgba(255,255,255,0.08)' }}>
            {/* Logo - igual al reference con </> */}
            <a href="#inicio" className="flex items-center gap-1 font-bold text-lg">
              <span className="text-purple-400">&lt;/&gt;</span>
              <span className="text-white ml-1">JOSE</span>
              <span className="text-purple-400 ml-1">&lt;/&gt;</span>
            </a>

            {/* Links desktop */}
            <nav className="hidden md:flex items-center gap-1">
              {links.map((l) => (
                <a
                  key={l.href}
                  href={l.href}
                  onClick={() => setActive(l.href)}
                  className={`text-xs font-medium tracking-wide px-4 py-1.5 rounded transition-all ${
                    active === l.href
                      ? 'bg-purple-600/30 text-white'
                      : 'text-gray-400 hover:text-white'
                  }`}
                >
                  {l.label}
                </a>
              ))}
            </nav>

            <button onClick={() => setOpen(!open)} className="md:hidden text-gray-400">
              {open ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>
      </header>

      {open && (
        <div className="fixed inset-0 z-40 flex flex-col items-center justify-center gap-6" style={{ background: '#0d0d2b' }}>
          {links.map((l) => (
            <a key={l.href} href={l.href} onClick={() => setOpen(false)}
              className="text-xl font-semibold text-gray-300 hover:text-purple-400 transition-colors">
              {l.label}
            </a>
          ))}
        </div>
      )}
    </>
  )
}
