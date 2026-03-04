'use client'
import { useState } from 'react'
import { Send } from 'lucide-react'

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', message: '' })
  const [sent, setSent] = useState(false)
  const [sending, setSending] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setSending(true)
    await new Promise((r) => setTimeout(r, 1500))
    setSent(true)
    setSending(false)
  }

  return (
    <section id="contacto" className="py-20" style={{ background: '#0d0d2b' }}>
      <div className="max-w-2xl mx-auto px-6">

        <div className="text-center mb-12 reveal">
          <h2 className="text-4xl md:text-5xl font-extrabold text-purple-400 mb-4">
            ¿Tienes un Proyecto en Mente?
          </h2>
          <p className="text-gray-400">Envíame un mensaje y hablemos sobre tu próximo proyecto</p>
        </div>

        {sent ? (
          <div className="text-center py-16 reveal">
            <div className="text-6xl mb-4">🚀</div>
            <h3 className="text-xl font-bold text-white mb-2">¡Mensaje enviado!</h3>
            <p className="text-gray-400 text-sm">Te respondo en menos de 24 horas.</p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-5 reveal reveal-delay-1">
            <div>
              <label className="block text-white font-semibold text-sm mb-2">
                Nombre Completo <span className="text-purple-400">*</span>
              </label>
              <input required type="text" value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                placeholder="Juan Pérez"
                className="dark-input" />
            </div>
            <div>
              <label className="block text-white font-semibold text-sm mb-2">
                Correo Electrónico <span className="text-purple-400">*</span>
              </label>
              <input required type="email" value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                placeholder="juan@ejemplo.com"
                className="dark-input" />
            </div>
            <div>
              <label className="block text-white font-semibold text-sm mb-2">
                Mensaje <span className="text-purple-400">*</span>
              </label>
              <textarea required rows={5} value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
                placeholder="Cuéntame sobre tu proyecto..."
                className="dark-input resize-none" />
            </div>
            <button type="submit" disabled={sending}
              className="w-full btn-primary justify-center py-4 text-base disabled:opacity-50">
              {sending
                ? <><span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" /> Enviando...</>
                : <><Send size={16} /> Enviar Mensaje</>
              }
            </button>
          </form>
        )}
      </div>
    </section>
  )
}
