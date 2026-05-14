import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, Calendar } from 'lucide-react'
import Img from '../components/Img'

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

const allTags = ['Tutti', 'GARA', 'EVENTO', 'RISULTATI', 'OFFICINA']

const news = [
  {
    date: 'Mag 2026',
    tag: 'GARA',
    imgLabel: 'Campionato Italiano Gr.5 — mezzo assistenza ORAM a Terrasini',
    imgSrc: 'https://static.wixstatic.com/media/cad8bc_88e67052b6f34ef7954e362886f6b9b4~mv2.jpg',
    title: 'Campionato Italiano Gr.5 — Apertura Stagione 2026',
    text: 'Inizia la stagione 2026 del campionato italiano di regolarità d\'epoca Gr.5. Prime prove il 2–3 maggio a Terrasini (PA). Il mezzo di assistenza ORAM sarà in loco da giovedì 30 aprile. Dopo i 18+ successi di classe nella stagione precedente, la squadra si presenta con un setup affinato sui risultati 2025.',
  },
  {
    date: 'Gen 2026',
    tag: 'EVENTO',
    imgLabel: 'Motor Bike Expo 2026 — stand ORAM, Verona Fiere Padiglione 6',
    imgSrc: 'https://static.wixstatic.com/media/cad8bc_205e6955e48c4c40827c9563a78a3414~mv2.png',
    title: 'Motor Bike Expo 2026 — Padiglione 6, Stand 7M',
    text: 'Presenti al Motor Bike Expo 2026, Verona Fiere. Padiglione 6, Stand 7M. 23–25 gennaio. Esposizione prodotti per moto da competizione, enduro e regolarità d\'epoca. Possibilità di incontrare il reparto tecnico per consulenze dirette.',
  },
  {
    date: 'Dic 2025',
    tag: 'RISULTATI',
    imgLabel: 'Campionato Italiano Gr.5 2025 — podio e vittorie di classe',
    imgSrc: 'https://static.wixstatic.com/media/cad8bc_e28dd60bc3804e5792ca4991b6185b87~mv2.jpg',
    title: 'Stagione 2025 Gruppo 5 — Riepilogo',
    text: '18+ vittorie di classe nel Campionato Italiano di Regolarità d\'Epoca Gr.5. FIM Enduro Vintage Trophy in Polonia: 2° Silver Vase, 2° Trofeo. Campionato Europeo Enduro Vintage: vittorie nelle categorie Expert e Classic.',
  },
  {
    date: 'Ott 2025',
    tag: 'RISULTATI',
    imgLabel: 'Christian Merli — Norma M20 FC, Campione Europeo Velocità in Salita 2025',
    imgSrc: 'https://static.wixstatic.com/media/cad8bc_80974a72512c4c5886956d697a22f00e~mv2.jpg',
    title: 'Christian Merli — Campione Europeo Velocità in Salita 2025',
    text: 'Christian Merli conquista il titolo europeo nella velocità in salita, campionato 2025. Merli gareggia sulla Norma M20 FC con sospensioni ORAM. Il titolo consolida la partnership tecnica tra Merli e l\'officina di Fino Mornasco.',
  },
  {
    date: 'Set 2025',
    tag: 'EVENTO',
    imgLabel: 'Offroad Expo 2025 — Malpensa Fiere, stand prodotti ORAM fuoristrada',
    imgSrc: 'https://static.wixstatic.com/media/cad8bc_4e937568f88547708ae9416c22263551~mv2.jpg',
    title: 'Offroad Expo 2025 — Malpensa Fiere',
    text: 'Presenza all\'Offroad Expo 2025, Malpensa Fiere. Presentazione gamma prodotti fuoristrada: camper, 4×4, auto e moto. Esposizione del kit elettrico Step 3/4/5. Staff tecnico disponibile per consulenza.',
  },
  {
    date: 'Ago 2025',
    tag: 'GARA',
    imgLabel: 'FIM Enduro Vintage Trophy — Camerino, campo gara e assistenza ORAM',
    imgSrc: 'https://static.wixstatic.com/media/cad8bc_ae1a2d4d1ab746ca877e252f0b00a60f~mv2.jpeg',
    title: 'FIM Enduro Vintage Trophy — Camerino',
    text: 'Assistenza tecnica alla competizione internazionale FIM Enduro Vintage Trophy a Camerino. Vittoria nella Silver Vase. Multiple vittorie di classe nelle categorie Expert e Classic.',
  },
  {
    date: 'Mag 2024',
    tag: 'RISULTATI',
    imgLabel: 'Stéphane Peterhansel — Valli Bergamasche 2024, Puch 175 F3',
    imgSrc: 'https://static.wixstatic.com/media/cad8bc_a330341c1941406cb2361e1ffab8146b~mv2.jpg',
    title: 'Valli Bergamasche 2024 — 1° Assoluto Peterhansel',
    text: 'Stéphane Peterhansel conquista il 1° assoluto alla Valli Bergamasche 2024 su Puch 175 F3 con sospensioni ORAM. Il risultato testimonia la versatilità tecnica dell\'officina, capace di preparare soluzioni competitive per mezzi di ogni era.',
  },
  {
    date: 'Gen 2022',
    tag: 'OFFICINA',
    imgLabel: 'BMW R18 custom by LOWRIDE — Motor Bike Expo 2022, sospensioni ORAM',
    imgSrc: 'https://static.wixstatic.com/media/cad8bc_c56286377c334b52aa4111d59b4a300d~mv2.jpeg',
    title: 'BMW R18 by LOWRIDE — Motor Bike Expo 2022',
    text: 'Collaborazione con LOWRIDE Magazine per la custom BMW R18 al Motor Bike Expo 2022. ORAM ha curato la messa a punto delle sospensioni della moto custom, protagonista dello stand LOWRIDE a MBE.',
  },
]

function NewsCard({ date, tag, title, text, imgLabel, imgSrc }) {
  const ref = useReveal()
  const badgeClass = {
    GARA: 'badge-gara',
    EVENTO: 'badge-evento',
    OFFICINA: 'badge-officina',
    RISULTATI: 'badge-risultati',
  }[tag] || 'badge-evento'

  return (
    <article
      ref={ref}
      className="reveal"
      style={{
        display: 'grid',
        gridTemplateColumns: '180px 1fr',
        gap: '0 32px',
        padding: '32px 0',
        borderBottom: '1px solid var(--oram-steel)',
        alignItems: 'start',
      }}
    >
      {/* Left: date + badge + thumbnail */}
      <div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginBottom: 8 }}>
          <Calendar size={11} color="var(--oram-metal)" />
          <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.65rem', color: 'var(--oram-metal)', letterSpacing: '0.08em' }}>
            {date}
          </span>
        </div>
        <div style={{ marginBottom: 10 }}>
          <span className={`badge ${badgeClass}`}>{tag}</span>
        </div>
        <Img src={imgSrc} label={imgLabel || title} aspect="4/3" overlay />
      </div>
      <div>
        <h3 style={{ fontFamily: 'var(--font-heading)', fontSize: '1.2rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.04em', color: 'var(--oram-white)', lineHeight: 1.15, marginBottom: 14 }}>
          {title}
        </h3>
        <p style={{ fontSize: '0.88rem', color: 'var(--oram-silver)', lineHeight: 1.75 }}>
          {text}
        </p>
      </div>
    </article>
  )
}

export default function News() {
  const [filter, setFilter] = useState('Tutti')
  const headerRef = useReveal()

  const filtered = filter === 'Tutti' ? news : news.filter(n => n.tag === filter)

  return (
    <>
      {/* ── PAGE HEADER ─────────────────────────── */}
      <header className="page-header blueprint-bg">
        <div className="page-header-inner">
          <div className="page-header-tag">NEWS MOTORSPORT // REF: ATTIVITÀ.ORAM</div>
          <h1 className="page-header-title">Attività &amp; Risultati</h1>
          <p className="page-header-sub">
            Report dal campo operativo — assistenza gare, risultati, eventi.
          </p>
        </div>
      </header>

      <section style={{ padding: 'var(--section-gap) 0', background: 'var(--oram-black)' }}>
        <div className="container">

          {/* Filter bar */}
          <div ref={headerRef} className="reveal" style={{ display: 'flex', gap: 8, marginBottom: 48, flexWrap: 'wrap', alignItems: 'center' }}>
            <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.6rem', letterSpacing: '0.16em', color: 'var(--oram-metal)', marginRight: 8, textTransform: 'uppercase' }}>
              FILTRA:
            </span>
            {allTags.map(t => (
              <button
                key={t}
                onClick={() => setFilter(t)}
                style={{
                  fontFamily: 'var(--font-heading)',
                  fontWeight: 600,
                  fontSize: '0.75rem',
                  letterSpacing: '0.1em',
                  textTransform: 'uppercase',
                  padding: '6px 14px',
                  border: `1px solid ${filter === t ? (t === 'RISULTATI' ? 'var(--oram-green)' : 'var(--oram-red)') : 'var(--oram-steel)'}`,
                  background: filter === t ? (t === 'RISULTATI' ? 'var(--oram-green-dim)' : 'var(--oram-red-dim)') : 'transparent',
                  color: filter === t ? 'var(--oram-white)' : 'var(--oram-silver)',
                  borderRadius: 2,
                  cursor: 'pointer',
                  transition: 'all var(--t-fast)',
                }}
              >
                {t}
              </button>
            ))}
          </div>

          {/* News feed */}
          <div key={filter} style={{ animation: 'pageFadeIn 200ms ease-out' }}>
            {filtered.map((item, i) => (
              <NewsCard key={i} {...item} />
            ))}
          </div>

          {filtered.length === 0 && (
            <div style={{ padding: '60px 0', textAlign: 'center', color: 'var(--oram-metal)', fontFamily: 'var(--font-mono)', fontSize: '0.75rem', letterSpacing: '0.1em' }}>
              // NESSUN RISULTATO PER QUESTA CATEGORIA
            </div>
          )}
        </div>
        <style>{`
          @media (max-width: 640px) {
            article.reveal { grid-template-columns: 1fr !important; }
          }
        `}</style>
      </section>

      {/* ── CTA ─────────────────────────────────── */}
      <section className="section-dark" style={{ background: '#000000', borderTop: '2px solid #C41E1E', padding: '56px 0' }}>
        <div className="container" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 24, flexWrap: 'wrap' }}>
          <div>
            <p style={{ fontFamily: 'var(--font-heading)', fontSize: '1.4rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.04em', color: 'var(--oram-white)' }}>
              Vuoi il setup usato in competizione?
            </p>
            <p style={{ fontSize: '0.88rem', color: 'var(--oram-silver)', marginTop: 6 }}>
              Richiedi informazioni al reparto tecnico.
            </p>
          </div>
          <Link to="/contatti" className="btn btn-primary">
            Richiedi Informazioni <ArrowRight size={14} />
          </Link>
        </div>
      </section>
    </>
  )
}
