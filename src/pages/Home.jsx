import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, ChevronDown, Gauge, Mountain, Bike, Trophy } from 'lucide-react'
import Img from '../components/Img'

/* ── Scroll counter hook ─────────────────────────── */
function useCounter(target, duration = 1800) {
  const [val, setVal] = useState(0)
  const [started, setStarted] = useState(false)
  const ref = useRef(null)
  useEffect(() => {
    const obs = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting && !started) setStarted(true) },
      { threshold: 0.5 }
    )
    if (ref.current) obs.observe(ref.current)
    return () => obs.disconnect()
  }, [started])
  useEffect(() => {
    if (!started) return
    let frame = 0
    const total = duration / 16
    const id = setInterval(() => {
      frame++
      const p = Math.min(frame / total, 1)
      setVal(Math.floor((1 - Math.pow(1 - p, 3)) * target))
      if (p >= 1) { setVal(target); clearInterval(id) }
    }, 16)
    return () => clearInterval(id)
  }, [started, target, duration])
  return { val, ref }
}

/* ── Reveal hook ─────────────────────────────────── */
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

/* ── Stat item ───────────────────────────────────── */
function StatItem({ target, suffix = '', label, code }) {
  const { val, ref } = useCounter(target)
  return (
    <div ref={ref} className="stat-item">
      <div className="stat-num">{val.toLocaleString('it-IT')}{suffix}</div>
      <div className="stat-code">// {code}</div>
      <div className="stat-label">{label}</div>
    </div>
  )
}

/* ── App category card ───────────────────────────── */
function AppCard({ code, title, sub, desc, icon: Icon, to, delay, imgLabel, imgSrc }) {
  const ref = useReveal()
  return (
    <Link to={to} style={{ display: 'flex' }}>
      <div ref={ref} className="reveal tech-card app-card" style={{ animationDelay: `${delay}ms`, width: '100%', display: 'flex', flexDirection: 'column' }}>
        <Img src={imgSrc} label={imgLabel} aspect="16/9" style={{ borderRadius: 2, marginBottom: 20 }} />
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 14 }}>
          <span className="tech-code">{code}</span>
          <Icon size={18} color="var(--oram-metal)" strokeWidth={1.5} />
        </div>
        <div style={{ fontFamily: 'var(--font-heading)', fontSize: '1.5rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.04em', color: 'var(--oram-white)', lineHeight: 1.1, marginBottom: 4 }}>
          {title}
        </div>
        <div style={{ fontFamily: 'var(--font-heading)', fontSize: '0.82rem', fontWeight: 600, color: 'var(--oram-red)', letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: 14 }}>
          {sub}
        </div>
        <p style={{ fontSize: '0.875rem', color: 'var(--oram-silver)', lineHeight: 1.7, marginBottom: 20, flexGrow: 1 }}>
          {desc}
        </p>
        <div className="btn-ghost">
          Esplora categoria <ArrowRight size={13} />
        </div>
      </div>
    </Link>
  )
}

/* ── Proof item ──────────────────────────────────── */
function ProofItem({ year, text, highlight }) {
  return (
    <div style={{ display: 'flex', gap: 16, padding: '14px 0', borderBottom: '1px solid var(--oram-steel)', alignItems: 'flex-start' }}>
      <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.65rem', color: highlight ? 'var(--oram-green)' : 'var(--oram-red)', letterSpacing: '0.1em', minWidth: 36, paddingTop: 2 }}>
        {year}
      </span>
      <span style={{ fontSize: '0.875rem', color: 'var(--oram-silver)', lineHeight: 1.65 }}>{text}</span>
    </div>
  )
}

/* ── Home page ───────────────────────────────────── */
export default function Home() {
  const proofRef = useReveal()
  const ctaRef   = useReveal()

  return (
    <>
      {/* ── HERO ──────────────────────────────────── */}
      <section className="blueprint-bg hero-section section-dark">
        <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: 2, background: 'var(--oram-red)' }} />
        <div style={{
          position: 'absolute', inset: 0, zIndex: 0,
          backgroundImage: `linear-gradient(var(--oram-steel) 1px, transparent 1px), linear-gradient(90deg, var(--oram-steel) 1px, transparent 1px)`,
          backgroundSize: '120px 120px', opacity: 0.04,
        }} />

        <div className="container hero-inner">
          {/* Left: text */}
          <div className="hero-text">
            <div className="section-eyebrow" style={{ marginBottom: 24 }}>
              AMMORTIZZATORI PER COMPETIZIONE — EST.1951 — PRODOTTI IN ITALIA
            </div>
            <h1 className="hero-headline">
              Ammortizzatori<br />
              da competizione.<br />
              <span style={{ color: 'var(--oram-silver)' }}>Progettati e costruiti</span><br />
              <span style={{ color: 'var(--oram-green)' }}>in Italia dal 1951.</span>
            </h1>
            <p style={{ fontSize: 'clamp(0.9rem, 1.5vw, 1.05rem)', color: 'var(--oram-silver)', lineHeight: 1.75, maxWidth: '50ch', marginBottom: 40 }}>
              Sistemi di sospensione per rally, off-road, moto da corsa e impiego stradale.
              Ogni componente è prodotto internamente nelle nostre officine.
            </p>
            <div style={{ display: 'flex', gap: 14, flexWrap: 'wrap' }}>
              <Link to="/contatti" className="btn btn-primary">
                Richiedi un Preventivo Tecnico <ArrowRight size={15} />
              </Link>
              <Link to="/catalogo" className="btn btn-secondary">
                Sfoglia il Catalogo
              </Link>
            </div>
          </div>

          {/* Right: hero image */}
          <div className="hero-img-panel">
            <div style={{ position: 'relative', height: '100%', minHeight: 400 }}>
              <Img
                src="https://static.wixstatic.com/media/cad8bc_8af6d52ae699b69c242741328e668880.jpg"
                label="Ammortizzatore rally ORAM — produzione officina Fino Mornasco"
                aspect="auto"
                style={{ height: '100%', border: '1px solid var(--oram-steel)' }}
                overlay
              />
              {/* Technical overlay corner */}
              <div style={{ position: 'absolute', top: 16, left: 16, zIndex: 2 }}>
                <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.55rem', color: 'var(--oram-green)', letterSpacing: '0.18em', background: 'rgba(10,10,10,0.85)', padding: '4px 8px', border: '1px solid var(--oram-green-deep)' }}>
                  // PRODOTTO ORAM — REF.RALLY
                </div>
              </div>
              <div style={{ position: 'absolute', bottom: 16, right: 16, zIndex: 2, textAlign: 'right' }}>
                <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.55rem', color: '#CCCCCC', letterSpacing: '0.12em' }}>
                  FINO MORNASCO (CO)
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Scroll hint */}
        <div className="hero-scroll">
          <ChevronDown size={18} />
          <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.55rem', letterSpacing: '0.2em' }}>SCROLL</span>
        </div>
      </section>

      <style>{`
        .hero-section {
          min-height: 100vh;
          padding-top: var(--nav-height);
          position: relative;
          overflow: hidden;
          background: #000000;
          display: flex;
          flex-direction: column;
          justify-content: center;
        }
        .hero-inner {
          display: grid;
          grid-template-columns: 1.1fr 0.9fr;
          gap: 48px;
          align-items: center;
          padding-top: 64px;
          padding-bottom: 80px;
          position: relative;
          z-index: 1;
        }
        .hero-headline {
          font-family: var(--font-display);
          font-size: clamp(3rem, 7.5vw, 7rem);
          line-height: 0.95;
          letter-spacing: 0.01em;
          text-transform: uppercase;
          color: var(--oram-white);
          margin-bottom: 28px;
        }
        .hero-img-panel { height: 100%; min-height: 460px; }
        .hero-scroll {
          position: absolute; bottom: 28px; left: 50%;
          transform: translateX(-50%);
          display: flex; flex-direction: column; align-items: center; gap: 6px;
          animation: heroScrollBounce 2s infinite;
          color: var(--oram-metal);
        }
        @keyframes heroScrollBounce {
          0%,100% { transform: translateX(-50%) translateY(0); }
          50% { transform: translateX(-50%) translateY(6px); }
        }
        @media (max-width: 900px) {
          .hero-inner { grid-template-columns: 1fr !important; }
          .hero-img-panel { min-height: 260px; }
        }
        @media (max-width: 600px) {
          .hero-headline { font-size: clamp(2.5rem, 12vw, 4rem); }
        }
      `}</style>

      {/* ── STATS ─────────────────────────────────── */}
      <section className="section-dark" style={{ background: '#000000', borderBottom: '1px solid #222222' }}>
        <div className="stats-row">
          <StatItem target={1951} label="Anno di Fondazione"    code="FONDAZIONE" />
          <StatItem target={3500} label="Ammortizzatori / Anno" code="PRODUZIONE.ANNUA" />
          <StatItem target={70}  suffix="+" label="Anni di Esperienza" code="ANNI.ATTIVITÀ" />
          <StatItem target={2}   label="Sedi Operative"         code="SEDI.IT" />
        </div>
      </section>

      <style>{`
        .stat-item {
          text-align: center;
          padding: 36px 20px;
          border-right: 1px solid var(--oram-steel);
        }
        .stat-item:last-child { border-right: none; }
        .stat-num {
          font-family: var(--font-display);
          font-size: clamp(2.8rem, 5vw, 4.5rem);
          color: var(--oram-white);
          line-height: 1;
          letter-spacing: 0.02em;
        }
        .stat-code {
          font-family: var(--font-mono);
          font-size: 0.6rem;
          color: var(--oram-metal);
          letter-spacing: 0.15em;
          text-transform: uppercase;
          margin-top: 8px;
        }
        .stat-label {
          font-family: var(--font-heading);
          font-size: 0.8rem;
          font-weight: 600;
          color: var(--oram-silver);
          letter-spacing: 0.1em;
          text-transform: uppercase;
          margin-top: 4px;
        }
      `}</style>

      {/* ── WORKSHOP STRIP ────────────────────────── */}
      <div style={{ position: 'relative', height: 260, overflow: 'hidden' }}>
        <Img
          src="https://static.wixstatic.com/media/cad8bc_d2f3aa3d3ede472d8162b0760fd7cf6d~mv2.jpg"
          label="Officina ORAM — Fino Mornasco (CO) — lavorazione CNC, banco prova"
          aspect="auto"
          style={{ height: '100%', borderRadius: 0 }}
          overlay
        />
        {/* Overlay label */}
        <div style={{ position: 'absolute', bottom: 20, left: 'var(--gutter)', zIndex: 2, display: 'flex', alignItems: 'center', gap: 12 }}>
          <div style={{ width: 2, height: 28, background: 'var(--oram-green)' }} />
          <div>
            <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.58rem', color: 'var(--oram-green)', letterSpacing: '0.16em', textTransform: 'uppercase' }}>
              // OFFICINA — FINO MORNASCO (CO)
            </div>
            <div style={{ fontFamily: 'var(--font-heading)', fontSize: '0.9rem', fontWeight: 600, color: '#FFFFFF', letterSpacing: '0.06em', textTransform: 'uppercase', marginTop: 2 }}>
              Produzione 100% Interna — 3.500 Unità / Anno
            </div>
          </div>
        </div>
        {/* Right: tech data */}
        <div style={{ position: 'absolute', bottom: 20, right: 'var(--gutter)', zIndex: 2, textAlign: 'right' }}>
          <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.55rem', color: '#CCCCCC', letterSpacing: '0.12em', lineHeight: 1.9 }}>
            2× TORNI CNC 5 ASSI<br />
            2× BANCHI PROVA DINAMICA<br />
            CAD WORKSTATION
          </div>
        </div>
      </div>

      {/* ── APPLICATIONS ──────────────────────────── */}
      <section className="section-dark" style={{ padding: 'var(--section-gap) 0', background: '#000000' }}>
        <div className="container">
          <div style={{ marginBottom: 48 }}>
            <div className="section-eyebrow--green">// SYS.02 — APPLICAZIONI</div>
            <h2 className="section-title">Sistemi per ogni disciplina</h2>
            <div className="section-rule" />
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 16 }} className="apps-grid">
            <AppCard
              code="SYS.01 // AUTO"
              title="Auto"
              sub="Rally & Competizione"
              imgLabel="Auto rally — ammortizzatore ORAM Gruppo N in azione"
              imgSrc="https://static.wixstatic.com/media/cad8bc_f3b01d8d81da4e759bbbc641469b3ece.jpg"
              desc="Ammortizzatori regolabili a gas per rally, velocità in salita, Gruppo N, turismo veloce. Progettati e costruiti internamente, tarati su specifiche del pilota."
              icon={Gauge}
              to="/catalogo"
              delay={0}
            />
            <AppCard
              code="SYS.02 // 4×4"
              title="4×4"
              sub="Off-road & Raid"
              imgLabel="4×4 fuoristrada — kit Step 4 con serbatoio separato"
              imgSrc="https://static.wixstatic.com/media/cad8bc_4e937568f88547708ae9416c22263551~mv2.jpg"
              desc="Monotubo pressurizzati con serbatoio separato. Versioni Step 3/4/5 con regolazione in abitacolo. Derivazione militare. Componenti CNC in acciaio e ergal."
              icon={Mountain}
              to="/catalogo"
              delay={80}
            />
            <AppCard
              code="SYS.03 // MOTO"
              title="Moto"
              sub="Racing & Enduro"
              imgLabel="Moto enduro racing — ammortizzatori ORAM in competizione"
              imgSrc="https://static.wixstatic.com/media/cad8bc_6bcb71405e7f4fc2a12883d1327ca545.png"
              desc="Ammortizzatori twin, mono e cartucce forcella. Tarature personalizzate per peso e stile di guida. Compatibili Showa, Kayaba, WP, Sachs, Marzocchi."
              icon={Bike}
              to="/catalogo"
              delay={160}
            />
          </div>
        </div>
        <style>{`
          @media (max-width: 900px) { .apps-grid { grid-template-columns: 1fr !important; } }
        `}</style>
      </section>

      {/* ── RACE GALLERY STRIP ────────────────────── */}
      <section className="section-dark" style={{ background: '#000000', borderTop: '1px solid #222222', padding: '4px 0' }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 4 }} className="race-gallery">
          {[
            { label: 'Christian Merli — Campione Europeo Velocità in Salita 2025', src: 'https://static.wixstatic.com/media/cad8bc_80974a72512c4c5886956d697a22f00e~mv2.jpg' },
            { label: 'Stéphane Peterhansel — Valli Bergamasche 2024, 1° assoluto', src: 'https://static.wixstatic.com/media/cad8bc_a330341c1941406cb2361e1ffab8146b~mv2.jpg' },
            { label: 'FIM Enduro Vintage Trophy — campo gara, assistenza ORAM', src: 'https://static.wixstatic.com/media/cad8bc_ae1a2d4d1ab746ca877e252f0b00a60f~mv2.jpeg' },
            { label: 'Campionato Italiano Gr.5 — moto d\'epoca con sospensioni ORAM', src: 'https://static.wixstatic.com/media/cad8bc_374a5cd0dfed475f8a82f4a752d11af2~mv2.jpeg' },
          ].map(({ label, src }, i) => (
            <Img key={i} src={src} label={label} aspect="4/3" style={{ borderRadius: 0 }} overlay />
          ))}
        </div>
        <style>{`
          @media (max-width: 768px) { .race-gallery { grid-template-columns: repeat(2, 1fr) !important; } }
          @media (max-width: 480px) { .race-gallery { grid-template-columns: 1fr !important; } }
        `}</style>
      </section>

      {/* ── MOTORSPORT PROOF ──────────────────────── */}
      <section className="blueprint-bg" style={{ background: 'var(--oram-graphite)', padding: 'var(--section-gap) 0', borderTop: '2px solid var(--oram-green)' }}>
        <div className="container">
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1.4fr', gap: 64, alignItems: 'start' }} className="proof-grid">

            <div ref={proofRef} className="reveal">
              <div className="section-eyebrow--green">// SYS.03 — PALMARÈS</div>
              <h2 className="section-title">Validati<br />in gara</h2>
              <div className="section-rule" />
              <p className="section-sub">
                Ogni ammortizzatore ORAM è testato nelle condizioni più estreme.
                I risultati in competizione sono la nostra unica comunicazione.
              </p>
              {/* Featured competition image */}
              <div style={{ marginTop: 28, position: 'relative' }}>
                <Img
                  src="https://static.wixstatic.com/media/cad8bc_c861106c894c4630bc53b05f21ab1a4a~mv2.jpg"
                  label="Christian Merli — vittoria Bergrennen Esthofen Austria 2021"
                  aspect="4/3"
                  overlay
                  style={{ border: '1px solid var(--oram-steel)' }}
                />
                <div style={{ position: 'absolute', bottom: 10, left: 10, zIndex: 2 }}>
                  <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.55rem', color: 'var(--oram-green)', letterSpacing: '0.14em', background: 'rgba(10,10,10,0.85)', padding: '3px 7px', border: '1px solid var(--oram-green-deep)' }}>
                    // REPARTO CORSE
                  </div>
                </div>
              </div>
              <div style={{ marginTop: 24 }}>
                <Link to="/news" className="btn btn-secondary" style={{ display: 'inline-flex' }}>
                  Vedi tutte le news <ArrowRight size={14} />
                </Link>
              </div>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 8, paddingBottom: 12, borderBottom: '1px solid var(--oram-steel)' }}>
                <Trophy size={14} color="var(--oram-green)" />
                <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.6rem', letterSpacing: '0.15em', textTransform: 'uppercase', color: 'var(--oram-silver)' }}>
                  RISULTATI — SELEZIONE
                </span>
              </div>
              <ProofItem highlight year="2025" text="Christian Merli — Campione Europeo Velocità in Salita (Norma M20 FC)" />
              <ProofItem highlight year="2024" text="Stéphane Peterhansel — 1° assoluto Valli Bergamasche su Puch 175 F3" />
              <ProofItem highlight year="2025" text="Campionato Italiano Gr.5 — 18+ vittorie di classe nella stagione" />
              <ProofItem         year="2025" text="FIM Enduro Vintage Trophy — 2° Silver Vase, vittorie 4 cat. Expert/Classic" />
              <ProofItem         year="1993" text="2ª Coupe FIA Gruppo N — Fassina (1993) + De Mevius (1991)" />
              <ProofItem         year="――" text="Paris-Dakar, Alfa Romeo DTM/BTCC, Team Ajo Moto3/Moto2" />

              {/* Mini proof images */}
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8, marginTop: 20 }}>
                <Img src="https://static.wixstatic.com/media/cad8bc_40c60051c30e4c2295e59329f2f2a383~mv2.jpg" label="Christian Merli — vittoria Buzetski Dani Croazia 2021" aspect="16/9" overlay />
                <Img src="https://static.wixstatic.com/media/cad8bc_900d5b21f1cb42b4b657aa3c620bda86~mv2.jpeg" label="Graziani & Lanci — vittoria Maggiora Campionato Gr.5 2022" aspect="16/9" overlay />
              </div>
            </div>

          </div>
        </div>
        <style>{`
          @media (max-width: 900px) { .proof-grid { grid-template-columns: 1fr !important; gap: 40px !important; } }
        `}</style>
      </section>

      {/* ── QUICK CONTACT CTA ─────────────────────── */}
      <section ref={ctaRef} className="reveal section-dark" style={{ background: '#000000', borderTop: '2px solid #C41E1E', padding: 'var(--section-gap) 0' }}>
        <div className="container">
          <div style={{ display: 'grid', gridTemplateColumns: '1fr auto', gap: 40, alignItems: 'center' }} className="cta-row">
            <div>
              <div className="section-eyebrow">// CONTATTI DIRETTI</div>
              <h2 style={{ fontFamily: 'var(--font-heading)', fontSize: 'clamp(1.8rem, 3.5vw, 2.8rem)', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.03em', color: 'var(--oram-white)', lineHeight: 1.1, marginTop: 12 }}>
                Hai bisogno di un<br />ammortizzatore su misura?
              </h2>
              <p style={{ fontSize: '0.9rem', color: 'var(--oram-silver)', marginTop: 14, maxWidth: '44ch', lineHeight: 1.7 }}>
                Descrivi il veicolo e la disciplina. Un tecnico ORAM risponde direttamente.
              </p>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 12, minWidth: 200 }}>
              <Link to="/contatti" className="btn btn-primary" style={{ justifyContent: 'center' }}>
                Richiedi Preventivo <ArrowRight size={14} />
              </Link>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
                <a href="tel:0313542268" style={{ fontFamily: 'var(--font-mono)', fontSize: '0.65rem', color: 'var(--oram-silver)', letterSpacing: '0.08em' }}>AUTO: 031.3542268</a>
                <a href="tel:024989884"  style={{ fontFamily: 'var(--font-mono)', fontSize: '0.65rem', color: 'var(--oram-silver)', letterSpacing: '0.08em' }}>MOTO: 02.498.9884</a>
              </div>
            </div>
          </div>
        </div>
        <style>{`
          @media (max-width: 768px) { .cta-row { grid-template-columns: 1fr !important; } }
        `}</style>
      </section>
    </>
  )
}
