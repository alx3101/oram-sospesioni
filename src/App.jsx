import { Routes, Route, useLocation } from 'react-router-dom'
import { useEffect } from 'react'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import Home from './pages/Home'
import Azienda from './pages/Azienda'
import Catalogo from './pages/Catalogo'
import News from './pages/News'
import Contatti from './pages/Contatti'

function ScrollToTop() {
  const { pathname } = useLocation()
  useEffect(() => { window.scrollTo(0, 0) }, [pathname])
  return null
}

export default function App() {
  const location = useLocation()
  return (
    <div className="app-shell">
      <ScrollToTop />
      <Navbar />
      <main key={location.pathname} className="page-enter">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/azienda" element={<Azienda />} />
          <Route path="/catalogo" element={<Catalogo />} />
          <Route path="/news" element={<News />} />
          <Route path="/contatti" element={<Contatti />} />
        </Routes>
      </main>
      <Footer />
    </div>
  )
}
