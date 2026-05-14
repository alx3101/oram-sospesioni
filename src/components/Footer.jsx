import { Link } from 'react-router-dom'

const navLinks = [
  { to: '/',         label: 'Home' },
  { to: '/azienda',  label: "L'Azienda" },
  { to: '/catalogo', label: 'Catalogo Tecnico' },
  { to: '/news',     label: 'Attività & Risultati' },
  { to: '/contatti', label: 'Contatti' },
]

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-body">
        <div className="container">
          <div className="footer-grid">

            <div>
              <div className="footer-logo-wrap">
                <div className="footer-logo-main">ORAM</div>
                <div className="footer-logo-sub">Sospensioni</div>
              </div>
              <p className="footer-tagline">
                Officina Revisione Ammortizzatori Milano.<br />
                Costruzione e revisione dal 1951.
              </p>
              <p className="footer-est">// EST.1951 — FINO MORNASCO (CO) + MILANO</p>
            </div>

            <div>
              <p className="footer-col-title">Sede Auto / 4×4</p>
              <p className="footer-addr">
                ORAM snc<br />
                Via Primo Maggio 11<br />
                22073 Fino Mornasco (CO)<br />
                Tel. <a href="tel:0313542268">031.3542268</a><br />
                <a href="mailto:auto@oramsospensioni.it">auto@oramsospensioni.it</a>
              </p>
              <p className="footer-hours">
                Lun–Ven 8:00–12:00 / 13:00–17:00
              </p>
            </div>

            <div>
              <p className="footer-col-title">Sede Moto</p>
              <p className="footer-addr">
                ORAM snc<br />
                Via Giovanni Rasori 2<br />
                20145 Milano<br />
                Tel. <a href="tel:024989884">02.498.9884</a><br />
                <a href="mailto:info@oramitalia.com">info@oramitalia.com</a>
              </p>
              <p className="footer-hours">
                Lun–Gio 7:30–12:00 / 13:00–16:30<br />
                Ven–Sab: Chiuso
              </p>
            </div>

            <div>
              <p className="footer-col-title">Navigazione</p>
              <ul className="footer-nav-list">
                {navLinks.map(l => (
                  <li key={l.to}>
                    <Link to={l.to} className="footer-nav-link">{l.label}</Link>
                  </li>
                ))}
              </ul>
              <div style={{ marginTop: 28 }}>
                <p className="footer-col-title">Social</p>
                <ul className="footer-nav-list">
                  <li><a href="#" className="footer-nav-link">Instagram @andrea.pezzottaoram</a></li>
                  <li><a href="#" className="footer-nav-link">FB /oramsuspension</a></li>
                  <li><a href="#" className="footer-nav-link">FB /orammoto</a></li>
                </ul>
              </div>
            </div>

          </div>

          <div className="footer-bottom">
            <span className="footer-copy">© {new Date().getFullYear()} ORAM snc — Officina Revisione Ammortizzatori Milano</span>
            <span className="footer-copy">SYS.WEB.v2 // {new Date().getFullYear()}</span>
          </div>
        </div>
      </div>
    </footer>
  )
}
