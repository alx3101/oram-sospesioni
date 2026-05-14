import { useState, useEffect } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { Menu, X } from 'lucide-react'

const links = [
  { to: '/',         label: 'Home',            code: '00' },
  { to: '/azienda',  label: "L'Azienda",        code: '01' },
  { to: '/catalogo', label: 'Catalogo',         code: '02' },
  { to: '/news',     label: 'News Motorsport',  code: '03' },
  { to: '/contatti', label: 'Contatti',         code: '04' },
]

export default function Navbar() {
  const [open, setOpen] = useState(false)

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [open])

  const close = () => setOpen(false)

  return (
    <>
      <nav className="navbar">
        <div className="navbar-inner">
          <Link to="/" className="navbar-logo" onClick={close}>
            <span className="navbar-logo-main">ORAM</span>
            <span className="navbar-logo-sub">Sospensioni</span>
          </Link>

          <div className="navbar-links">
            {links.map(l => (
              <NavLink
                key={l.to}
                to={l.to}
                end={l.to === '/'}
                className={({ isActive }) => `nav-link${isActive ? ' active' : ''}`}
              >
                <span className="nav-link-code">{l.code}</span>
                <span className="nav-link-label">{l.label}</span>
              </NavLink>
            ))}
          </div>

          <button className="navbar-hamburger" onClick={() => setOpen(v => !v)} aria-label="Menu">
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </nav>

      <div className={`mob-overlay${open ? ' open' : ''}`} onClick={close} />

      <div className={`mob-drawer${open ? ' open' : ''}`}>
        <div className="mob-drawer-inner">
          {links.map(l => (
            <NavLink
              key={l.to}
              to={l.to}
              end={l.to === '/'}
              className={({ isActive }) => `mob-nav-link${isActive ? ' active' : ''}`}
              onClick={close}
            >
              <span className="mob-nav-code">{l.code}</span>
              <span className="mob-nav-label">{l.label}</span>
            </NavLink>
          ))}
          <div className="mob-footer">
            <p className="mob-footer-text">
              AUTO: Via Primo Maggio 11<br />
              22073 Fino Mornasco (CO)<br />
              Tel. 031.3542268
            </p>
            <p className="mob-footer-text" style={{ marginTop: 12 }}>
              MOTO: Via Giovanni Rasori 2<br />
              20145 Milano<br />
              Tel. 02.498.9884
            </p>
          </div>
        </div>
      </div>
    </>
  )
}
