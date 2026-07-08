import { Link, NavLink, useLocation } from 'react-router-dom'
import { useState } from 'react'
import { useApp } from '../context/AppContext'

const links = [
  { to: '/noticia', label: 'News' },
  { to: '/vitrina', label: 'Vitrina' },
  { to: '/causas', label: 'Causas' },
  { to: '/chat', label: 'AI Chat' },
]

export default function NavBar() {
  const [mobileOpen, setMobileOpen] = useState(false)
  const { openModal } = useApp()
  const location = useLocation()
  const isScrolled = false // simplified

  return (
    <nav className="fixed top-unit left-unit right-unit z-50 rounded-xl mt-unit mx-margin-mobile md:mx-margin-desktop glass-nav border border-on-primary/40 shadow-md transition-all duration-300">
      <div className="flex justify-between items-center w-full px-gutter py-unit max-w-container-max mx-auto h-16">
        <Link to="/" className="flex items-center gap-2">
          <span className="font-display text-headline-md font-black text-primary">Temuco Digital</span>
        </Link>
        <div className="hidden md:flex items-center gap-stack-lg">
          {links.map(l => (
            <NavLink
              key={l.to}
              to={l.to}
              className={({ isActive }) =>
                `font-display text-body-md pb-1 border-b-2 transition-colors ${
                  isActive ? 'text-secondary font-bold border-secondary' : 'text-on-surface-variant hover:text-secondary border-transparent'
                }`
              }
            >
              {l.label}
            </NavLink>
          ))}
        </div>
        <div className="flex items-center gap-4">
          <button onClick={() => openModal('search')} className="hidden md:flex material-symbols-outlined text-on-surface-variant hover:text-primary transition-colors">search</button>
          <button onClick={() => openModal('connect')} className="px-6 py-2 bg-primary text-on-primary rounded-xl font-button hover:scale-95 active:scale-90 transition-all shadow-low">Connect</button>
          <button onClick={() => setMobileOpen(!mobileOpen)} className="md:hidden material-symbols-outlined text-primary">menu</button>
        </div>
      </div>
      {mobileOpen && (
        <div className="md:hidden px-gutter pb-4 flex flex-col gap-3">
          {links.map(l => (
            <Link key={l.to} to={l.to} onClick={() => setMobileOpen(false)} className="block py-2 px-4 rounded-xl hover:bg-surface-container transition-colors font-button text-on-surface-variant">
              {l.label}
            </Link>
          ))}
        </div>
      )}
    </nav>
  )
}
