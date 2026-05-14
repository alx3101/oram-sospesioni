import { useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, Cpu, TestTube, Wrench, LayoutGrid } from 'lucide-react'
import Img from '../components/Img'

function useReveal() {
  const ref = useRef(null)
  useEffect(() => {
    const obs = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) { e.target.classList.add('visible'); obs.unobserve(e.target) } },
      { threshold: 0.1 }
    )
    if (ref.current) obs.observe(ref.current)
    return () => obs.disconnect()
  }, [])
  return ref
}

const timelineData = [
  {
    year: '1951',
    title: 'La Fondazione',
    text: 'Lino Pezzotta fonda ORAM a Milano. Revisione e costruzione ammortizzatori e freni per auto e moto. L\'officina nasce nel cuore di Milano come centro di eccellenza tecnica.',
  },
  {
    year: 'Anni \'60',
    title: 'Collaborazione Fontana',
    text: 'Collaborazione con Daniele Fontana, costruttore freni per MV Agusta, Benelli e Paton nei campionati mondiali. ORAM si afferma nel motorsport d\'alta competizione.',
  },
  {
    year: '1984',
    title: 'Paolo Pezzotta in azienda',
    text: 'Paolo Pezzotta, figlio del fondatore, entra in ORAM. Centro assistenza per marchio svedese di sospensioni. Partnership con il reparto corse CAGIVA per i campionati mondiali motocross.',
  },
  {
    year: '1989',
    title: 'Andrea Pezzotta — Rally & Titolo 125',
    text: 'Andrea Pezzotta entra in azienda. Primo titolo italiano classe 125 con Aprilia e Davide Bulega. Avvio della produzione di ammortizzatori regolabili a gas per rally.',
  },
  {
    year: '1991–93',
    title: '2 Coupe FIA Gruppo N',
    text: 'Due Coupe FIA Gruppo N consecutive: Gregoire de Mevius (1991) e Alessandro Fassina (1993). ORAM si impone come fornitore tecnico di riferimento nel rally europeo.',
  },
  {
    year: 'Anni \'90',
    title: 'Paris-Dakar e DTM',
    text: 'Partecipazione alla Paris-Dakar con Yamaha Belgarda. Fornitura Alfa Romeo nel DTM (Nannini, Larini) e BTCC (Tarquini). Assistenza a Simoncelli, Baldolini, Talmácsi, Kallio, Vincent.',
  },
  {
    year: '2004',
    title: 'Sede di Fino Mornasco',
    text: 'Apertura della sede produttiva di Fino Mornasco (CO). Installazione di 2 torni multitasking a 5 assi CNC. Produzione 100% interna: dall\'acciaio grezzo al prodotto finito.',
  },
  {
    year: 'Oggi',
    title: '3.500 Ammortizzatori / Anno',
    text: '3.500 unità prodotte ogni anno. Due sedi. Campione europeo velocità in salita 2025 con Christian Merli. Presenza attiva in enduro vintage, rally e velocità in salita a livello europeo.',
  },
]

const capabilities = [
  { icon: Cpu,        code: 'CAP.01', label: '2 Torni CNC 5 Assi',     text: 'Torni multitasking a 5 assi dal 2004. Lavorazioni di precisione su acciaio, ergal (alluminio aeronautico), titanio.' },
  { icon: TestTube,   code: 'CAP.02', label: '2 Banchi Prova Dinamica', text: 'Ogni ammortizzatore testato su banco prima della consegna. Verifica curve di smorzamento, regolazioni, tenuta.' },
  { icon: LayoutGrid, code: 'CAP.03', label: 'CAD Workstation',         text: 'Progettazione CAD interna per ogni nuovo componente. Ottimizzazione geometrica prima della lavorazione.' },
  { icon: Wrench,     code: 'CAP.04', label: 'Produzione 100% Interna', text: 'Dal pieno al prodotto finito. Nessun componente strutturale di terzi. Controllo totale su qualità e tempi.' },
]

function TimelineRow({ year, title, text }) {
  const ref = useReveal()
  return (
    <div
      ref={ref}
      className="reveal"
      style={{
        display: 'grid',
        gridTemplateColumns: '120px 1fr',
        gap: '0 40px',
        padding: '28px 0',
        borderBottom: '1px solid var(--oram-steel)',
        alignItems: 'start',
      }}
    >
      <div style={{ paddingTop: 4 }}>
        <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.85rem', fontWeight: 600, color: 'var(--oram-red)', letterSpacing: '0.05em' }}>
          {year}
        </div>
      </div>
      <div>
        <div style={{ fontFamily: 'var(--font-heading)', fontSize: '1.15rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.06em', color: 'var(--oram-white)', marginBottom: 8 }}>
          {title}
        </div>
        <p style={{ fontSize: '0.9rem', color: 'var(--oram-silver)', lineHeight: 1.72 }}>{text}</p>
      </div>
    </div>
  )
}

function CapCard({ icon: Icon, code, label, text }) {
  const ref = useReveal()
  return (
    <div ref={ref} className="reveal tech-card">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 18 }}>
        <Icon size={22} color="var(--oram-silver)" strokeWidth={1.5} />
        <span className="tech-code">{code}</span>
      </div>
      <div style={{ fontFamily: 'var(--font-heading)', fontSize: '1.1rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.06em', color: 'var(--oram-white)', marginBottom: 10 }}>
        {label}
      </div>
      <p style={{ fontSize: '0.875rem', color: 'var(--oram-silver)', lineHeight: 1.7 }}>{text}</p>
    </div>
  )
}

export default function Azienda() {
  const headerRef = useReveal()
  const capRef    = useReveal()
  const philoRef  = useReveal()

  return (
    <>
      {/* ── PAGE HEADER ─────────────────────────── */}
      <header className="page-header blueprint-bg">
        <div className="page-header-inner">
          <div className="page-header-tag">L'AZIENDA // REF: STORIA.ORAM</div>
          <h1 className="page-header-title">
            ORAM snc<br />
            <span style={{ color: 'var(--oram-silver)' }}>Officina Revisione</span><br />
            Ammortizzatori Milano
          </h1>
          <p className="page-header-sub">
            Sospensioni eccezionali da oltre 70 anni. Due generazioni, un'unica ossessione: la precisione meccanica.
          </p>
        </div>
      </header>

      {/* ── TIMELINE ────────────────────────────── */}
      <section className="section-dark" style={{ padding: 'var(--section-gap) 0', background: '#000000' }}>
        <div className="container">
          <div ref={headerRef} className="reveal" style={{ marginBottom: 48 }}>
            <div className="section-eyebrow--green">// SYS.01 — STORIA</div>
            <h2 className="section-title">Cronologia</h2>
            <div className="section-rule" />
          </div>
          {timelineData.map((item) => (
            <TimelineRow key={item.year} {...item} />
          ))}
        </div>
        <style>{`
          @media (max-width: 600px) {
            .timeline-row-grid { grid-template-columns: 1fr !important; }
          }
        `}</style>
      </section>

      {/* ── CAPABILITIES ────────────────────────── */}
      <section style={{ padding: 'var(--section-gap) 0', background: 'var(--oram-graphite)', borderTop: '2px solid var(--oram-green)' }}>
        <div className="container">
          <div ref={capRef} className="reveal" style={{ marginBottom: 48 }}>
            <div className="section-eyebrow--green">// SYS.02 — CAPACITÀ PRODUTTIVE</div>
            <h2 className="section-title">Officina & Strumentazione</h2>
            <div className="section-rule" />
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 14 }} className="cap-grid">
            {capabilities.map((c) => <CapCard key={c.code} {...c} />)}
          </div>
          <div style={{ marginTop: 28, padding: '18px 22px', background: 'var(--oram-steel)', borderLeft: '2px solid var(--oram-red)', borderRadius: 2 }}>
            <p style={{ fontFamily: 'var(--font-mono)', fontSize: '0.68rem', letterSpacing: '0.1em', color: 'var(--oram-silver)', lineHeight: 1.85 }}>
              PRODUZIONE.ANNUA: 3.500 unità&nbsp;&nbsp;//&nbsp;&nbsp;SEDI: 2 — Fino Mornasco (CO) + Milano&nbsp;&nbsp;//&nbsp;&nbsp;
              GESTIONE: seconda generazione Pezzotta&nbsp;&nbsp;//&nbsp;&nbsp;FONDAZIONE: 1951
            </p>
          </div>
        </div>
        <style>{`
          @media (max-width: 1024px) { .cap-grid { grid-template-columns: repeat(2, 1fr) !important; } }
          @media (max-width: 600px)  { .cap-grid { grid-template-columns: 1fr !important; } }
        `}</style>
      </section>

      {/* ── GALLERY ─────────────────────────────── */}
      <section className="section-dark" style={{ background: '#000000', borderTop: '2px solid #C41E1E', padding: '40px 0' }}>
        <div className="container">
          <div style={{ display: 'grid', gridTemplateColumns: '1.4fr 1fr', gridTemplateRows: 'auto auto', gap: 4 }} className="az-gallery">
            {/* Large left image spans 2 rows */}
            <div style={{ gridRow: '1 / 3' }}>
              <Img src="https://static.wixstatic.com/media/cad8bc_25e243c0f2e3451aab04cf11f52604e5.jpg" label="Tornio CNC 5 assi — sede Fino Mornasco" aspect="auto" style={{ height: '100%', minHeight: 360 }} overlay />
            </div>
            {/* Top right */}
            <Img src="https://static.wixstatic.com/media/cad8bc_dbe8ff5d36c14fefa6ca65bbda4d8127~mv2.jpg" label="Officina ORAM — ammortizzatori FOX in revisione" aspect="4/3" overlay />
            {/* Bottom right */}
            <Img src="https://static.wixstatic.com/media/cad8bc_f37eee77e5f046e5a86ee4c3c641b0bc~mv2_d_2592_1728_s_2.jpg" label="Ammortizzatori KONI Formula 1 anni 70 — revisione ORAM" aspect="4/3" overlay />
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 4, marginTop: 4 }}>
            <Img src="https://static.wixstatic.com/media/cad8bc_5bb7c174640b4c84b95e90ce086b38fc~mv2.jpg" label="Ammortizzatori anni 60 — archivio ORAM" aspect="4/3" overlay />
            <Img src="https://static.wixstatic.com/media/cad8bc_d48baff0692f4b79b5be06b97979d99c~mv2.jpg" label="Ammortizzatori Bilstein anni 80 — revisione ORAM" aspect="4/3" overlay />
            <Img src="https://static.wixstatic.com/media/cad8bc_363b1c80062941c69e193f03bad6a774~mv2.jpg" label="Ammortizzatori CZ Cross anni 80 — revisione ORAM" aspect="4/3" overlay />
          </div>
        </div>
        <style>{`
          @media(max-width:768px){
            .az-gallery { grid-template-columns: 1fr !important; grid-template-rows: auto !important; }
            .az-gallery > div:first-child { grid-row: auto !important; }
          }
        `}</style>
      </section>

      {/* ── FILOSOFIA ───────────────────────────── */}
      <section ref={philoRef} className="reveal blueprint-bg" style={{
        padding: 'var(--section-gap) 0',
        background: 'var(--oram-graphite)',
        borderTop: '2px solid var(--oram-green)',
      }}>
        <div className="container">
          <div style={{ maxWidth: 800, margin: '0 auto', textAlign: 'center' }}>
            <div className="section-eyebrow" style={{ justifyContent: 'center', marginBottom: 36 }}>
              // SYS.03 — FILOSOFIA DI PRODUZIONE
            </div>
            <div style={{ width: 40, height: 2, background: 'var(--oram-red)', margin: '0 auto 36px' }} />
            <blockquote style={{
              fontFamily: 'var(--font-heading)',
              fontSize: 'clamp(1.25rem, 2.2vw, 1.8rem)',
              fontWeight: 400,
              color: 'var(--oram-white)',
              lineHeight: 1.55,
              fontStyle: 'normal',
              letterSpacing: '0.01em',
            }}>
              "In ORAM ogni componente è progettato, costruito e testato nelle nostre officine. Non assembliamo parti di terzi: costruiamo ammortizzatori partendo dal pieno. Questo ci permette di soddisfare richieste specifiche in tempi brevi e con qualità costante."
            </blockquote>
            <div style={{ display: 'flex', alignItems: 'center', gap: 16, justifyContent: 'center', marginTop: 32 }}>
              <div style={{ width: 28, height: 1, background: 'var(--oram-metal)' }} />
              <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.62rem', color: 'var(--oram-silver)', letterSpacing: '0.14em' }}>
                PAOLO E ANDREA PEZZOTTA — ORAM snc, FONDATORI
              </span>
              <div style={{ width: 28, height: 1, background: 'var(--oram-metal)' }} />
            </div>
          </div>
        </div>
      </section>

      {/* ── CTA ─────────────────────────────────── */}
      <section className="section-dark" style={{ padding: '52px 0', background: '#000000', borderTop: '2px solid #C41E1E' }}>
        <div className="container" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 24, flexWrap: 'wrap' }}>
          <div>
            <p style={{ fontFamily: 'var(--font-heading)', fontSize: '1.4rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.04em', color: 'var(--oram-white)' }}>
              Vuoi parlare con un tecnico ORAM?
            </p>
            <p style={{ fontSize: '0.88rem', color: 'var(--oram-silver)', marginTop: 6 }}>Risposta diretta, senza intermediari.</p>
          </div>
          <Link to="/contatti" className="btn btn-primary">
            Contattaci <ArrowRight size={14} />
          </Link>
        </div>
      </section>
    </>
  )
}
