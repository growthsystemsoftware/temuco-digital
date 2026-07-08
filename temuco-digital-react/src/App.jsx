import { Routes, Route, useLocation } from 'react-router-dom'
import { useEffect } from 'react'
import NavBar from './components/NavBar'
import Footer from './components/Footer'
import Toast from './components/Toast'
import Modals from './components/Modals'
import BackToTop from './components/BackToTop'
import Home from './pages/Home'
import Noticia from './pages/Noticia'
import Vitrina from './pages/Vitrina'
import Causas from './pages/Causas'
import Servicio from './pages/Servicio'
import Chat from './pages/Chat'

function ScrollToTop() {
  const { pathname } = useLocation()
  useEffect(() => { window.scrollTo(0, 0) }, [pathname])
  return null
}

export default function App() {
  const location = useLocation()
  const isChat = location.pathname === '/chat'
  return (
    <div className={`min-h-screen bg-background text-on-surface font-body-md antialiased ${isChat ? 'h-screen overflow-hidden' : ''}`}>
      <ScrollToTop />
      {!isChat && <NavBar />}
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/noticia" element={<Noticia />} />
        <Route path="/vitrina" element={<Vitrina />} />
        <Route path="/causas" element={<Causas />} />
        <Route path="/servicio/:id" element={<Servicio />} />
        <Route path="/chat" element={<Chat />} />
      </Routes>
      {!isChat && <Footer />}
      <Modals />
      <Toast />
      {!isChat && <BackToTop />}
    </div>
  )
}
