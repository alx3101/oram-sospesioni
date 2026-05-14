import { useState, useEffect, useRef } from 'react'
import { MapPin, Phone, Mail, Clock, AtSign, Share2, Send, CheckCircle } from 'lucide-react'

function useReveal() {
  const ref = useRef(null)
  useEffect(() => {
    const obs = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) { e.target.classList.add('visible'); obs.unobserve(e.target) } },
      { threshold: 0.08 }
    )
    if (ref.current) obs.observe(ref.current)
    return () => obs.disconnect()
  }, [])
  return ref
}

const sedi = [
  {
    code: 'SEDE.01',
    type: 'Auto / 4×4',
    name: 'ORAM snc',
    addr: ['Via Primo Maggio 11', '22073 Fino Mornasco (CO)'],
    tel: '031.3542268',
    telHref: '0313542268',
    email: 'auto@oramsospensioni.it',
    hours: ['Lun–Ven', '8:00–12:00 / 13:00–17:00'],
  },
  {
    code: 'SEDE.02',
    type: 'Moto',
    name: 'ORAM snc',
    addr: ['Via Giovanni Rasori 2', '20145 Milano'],
    tel: '02.498.9884',
    telHref: '024989884',
    email: 'info@oramitalia.com',
    hours: ['Lun–Gio', '7:30–12:00 / 13:00–16:30', 'Ven–Sab', 'Chiuso'],
  },
]

function SedeCard({ code, type, name, addr, tel, telHref, email, hours }) {
  const ref = useReveal()
  return (
    <div ref={ref} className="reveal tech-card">
      <div style={{ marginBottom: 20 }}>
        <div className="tech-code" style={{ marginBottom: 8 }}>{code}</div>
        <div style={{ fontFamily: 'var(--font-heading)', fontSize: '1.2rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.06em', color: 'var(--oram-white)', marginBottom: 4 }}>
          {type}
        </div>
        <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.7rem', color: 'var(--oram-silver)', letterSpacing: '0.08em' }}>
          {name}
        </div>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
        <div style={{ display: 'flex', gap: 12, alignItems: 'flex-start' }}>
          <MapPin size={14} color="var(--oram-metal)" strokeWidth={1.5} style={{ marginTop: 2, flexShrink: 0 }} />
          <div style={{ fontSize: '0.875rem', color: 'var(--oram-silver)', lineHeight: 1.65 }}>
            {addr.map((l, i) => <span key={i}>{l}{i < addr.length - 1 && <br />}</span>)}
          </div>
        </div>

        <div style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
          <Phone size={14} color="var(--oram-metal)" strokeWidth={1.5} style={{ flexShrink: 0 }} />
          <a href={`tel:${telHref}`} style={{ fontFamily: 'var(--font-mono)', fontSize: '0.8rem', color: 'var(--oram-white)', letterSpacing: '0.06em', transition: 'color var(--t-fast)' }}>
            {tel}
          </a>
        </div>

        <div style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
          <Mail size={14} color="var(--oram-metal)" strokeWidth={1.5} style={{ flexShrink: 0 }} />
          <a href={`mailto:${email}`} style={{ fontSize: '0.82rem', color: 'var(--oram-silver)', transition: 'color var(--t-fast)' }}>
            {email}
          </a>
        </div>

        <div style={{ display: 'flex', gap: 12, alignItems: 'flex-start' }}>
          <Clock size={14} color="var(--oram-metal)" strokeWidth={1.5} style={{ marginTop: 2, flexShrink: 0 }} />
          <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.7rem', color: 'var(--oram-silver)', lineHeight: 1.85, letterSpacing: '0.04em' }}>
            {hours.map((l, i) => <span key={i}>{l}{i < hours.length - 1 && <br />}</span>)}
          </div>
        </div>
      </div>
    </div>
  )
}

export default function Contatti() {
  const formRef = useReveal()
  const infoRef = useReveal()

  const [form, setForm] = useState({
    nome: '', email: '', telefono: '', veicolo: '', disciplina: '', messaggio: '',
  })
  const [sent, setSent] = useState(false)

  const handleChange = e => setForm(f => ({ ...f, [e.target.name]: e.target.value }))

  const handleSubmit = e => {
    e.preventDefault()
    setSent(true)
  }

  return (
    <>
      {/* ── PAGE HEADER ─────────────────────────── */}
      <header className="page-header blueprint-bg">
        <div className="page-header-inner">
          <div className="page-header-tag">CONTATTI // REF: PREVENTIVO.ORAM</div>
          <h1 className="page-header-title">Richiedi il Tuo<br />Setup Personalizzato</h1>
          <p className="page-header-sub">
            Compila il form o contattaci direttamente in officina. Un tecnico ORAM risponde personalmente.
          </p>
        </div>
      </header>

      <section style={{ padding: 'var(--section-gap) 0', background: 'var(--oram-black)' }}>
        <div className="container">
          <div style={{ display: 'grid', gridTemplateColumns: '1.2fr 1fr', gap: 56, alignItems: 'start' }} className="contact-grid">

            {/* ── FORM ──────────────────────────── */}
            <div ref={formRef} className="reveal">
              <div style={{ marginBottom: 32 }}>
                <div className="section-eyebrow">// FORM — RICHIESTA PREVENTIVO</div>
                <h2 className="section-title" style={{ fontSize: 'clamp(1.6rem, 3vw, 2.2rem)' }}>Richiesta Tecnica</h2>
                <div className="section-rule" />
              </div>

              {sent ? (
                <div style={{ padding: '40px 32px', background: 'var(--oram-graphite)', border: '1px solid var(--oram-steel)', borderLeft: '2px solid var(--oram-red)', borderRadius: 2 }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 14, marginBottom: 16 }}>
                    <CheckCircle size={24} color="var(--oram-red)" />
                    <span style={{ fontFamily: 'var(--font-heading)', fontSize: '1.2rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.06em', color: 'var(--oram-white)' }}>
                      Richiesta Inviata
                    </span>
                  </div>
                  <p style={{ fontSize: '0.9rem', color: 'var(--oram-silver)', lineHeight: 1.7 }}>
                    La tua richiesta è stata ricevuta. Un tecnico ORAM ti contatterà al più presto — preferibilmente per telefono.
                  </p>
                  <button
                    onClick={() => { setSent(false); setForm({ nome: '', email: '', telefono: '', veicolo: '', disciplina: '', messaggio: '' }) }}
                    className="btn btn-secondary"
                    style={{ marginTop: 24 }}
                  >
                    Nuova Richiesta
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column' }}>
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }} className="form-row">
                    <div className="field">
                      <label className="field-label">Nome *</label>
                      <input className="field-input" name="nome" value={form.nome} onChange={handleChange} placeholder="Il tuo nome" required />
                    </div>
                    <div className="field">
                      <label className="field-label">Email *</label>
                      <input className="field-input" type="email" name="email" value={form.email} onChange={handleChange} placeholder="email@esempio.com" required />
                    </div>
                  </div>

                  <div className="field">
                    <label className="field-label">
                      Telefono
                      <span style={{ color: 'var(--oram-metal)', marginLeft: 8, fontStyle: 'normal', fontSize: '0.58rem' }}>— preferito per risposta rapida</span>
                    </label>
                    <input className="field-input" type="tel" name="telefono" value={form.telefono} onChange={handleChange} placeholder="+39 000 0000000" />
                  </div>

                  <div className="field">
                    <label className="field-label">Tipo Veicolo *</label>
                    <input className="field-input" name="veicolo" value={form.veicolo} onChange={handleChange} placeholder="es. Subaru Impreza WRX 2003" required />
                  </div>

                  <div className="field">
                    <label className="field-label">Disciplina *</label>
                    <select className="field-select" name="disciplina" value={form.disciplina} onChange={handleChange} required>
                      <option value="" disabled>Seleziona disciplina</option>
                      <option>Rally</option>
                      <option>Off-road / 4×4</option>
                      <option>Velocità in salita</option>
                      <option>Moto Racing</option>
                      <option>Moto Enduro</option>
                      <option>Moto Stradale</option>
                      <option>Regolarità d'epoca</option>
                      <option>Uso stradale sportivo</option>
                      <option>Altro</option>
                    </select>
                  </div>

                  <div className="field">
                    <label className="field-label">Messaggio</label>
                    <textarea
                      className="field-textarea"
                      name="messaggio"
                      value={form.messaggio}
                      onChange={handleChange}
                      placeholder="Descrivi il progetto, il setup attuale, o la problematica da risolvere..."
                    />
                  </div>

                  <button type="submit" className="btn btn-primary" style={{ width: '100%', justifyContent: 'center' }}>
                    Invia Richiesta <Send size={14} />
                  </button>

                  <p style={{ fontFamily: 'var(--font-mono)', fontSize: '0.6rem', color: 'var(--oram-metal)', marginTop: 14, lineHeight: 1.7, letterSpacing: '0.06em' }}>
                    // Dati trattati per risposta alla richiesta tecnica. Non cediamo dati a terzi.
                  </p>
                </form>
              )}
            </div>

            {/* ── INFO ──────────────────────────── */}
            <div ref={infoRef} className="reveal" style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
              <div style={{ marginBottom: 12 }}>
                <div className="section-eyebrow">// SEDI OPERATIVE</div>
                <h2 className="section-title" style={{ fontSize: 'clamp(1.6rem, 3vw, 2.2rem)' }}>Dove siamo</h2>
                <div className="section-rule" />
              </div>

              {sedi.map(s => <SedeCard key={s.code} {...s} />)}

              {/* Social */}
              <div style={{ padding: 24, background: 'var(--oram-graphite)', border: '1px solid var(--oram-steel)', borderRadius: 2 }}>
                <div className="tech-code" style={{ marginBottom: 16 }}>// SOCIAL MEDIA</div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                  <a href="#" style={{ display: 'flex', alignItems: 'center', gap: 12, color: 'var(--oram-silver)', transition: 'color var(--t-fast)', fontSize: '0.875rem' }}>
                    <AtSign size={16} strokeWidth={1.5} color="var(--oram-metal)" />
                    Instagram: @andrea.pezzottaoram
                  </a>
                  <a href="#" style={{ display: 'flex', alignItems: 'center', gap: 12, color: 'var(--oram-silver)', transition: 'color var(--t-fast)', fontSize: '0.875rem' }}>
                    <Share2 size={16} strokeWidth={1.5} color="var(--oram-metal)" />
                    Facebook: /oramsuspension (auto)
                  </a>
                  <a href="#" style={{ display: 'flex', alignItems: 'center', gap: 12, color: 'var(--oram-silver)', transition: 'color var(--t-fast)', fontSize: '0.875rem' }}>
                    <Share2 size={16} strokeWidth={1.5} color="var(--oram-metal)" />
                    Facebook: /orammoto (moto)
                  </a>
                </div>
              </div>
            </div>

          </div>
        </div>
        <style>{`
          @media (max-width: 900px) {
            .contact-grid { grid-template-columns: 1fr !important; gap: 48px !important; }
          }
          @media (max-width: 520px) {
            .form-row { grid-template-columns: 1fr !important; }
          }
        `}</style>
      </section>
    </>
  )
}
