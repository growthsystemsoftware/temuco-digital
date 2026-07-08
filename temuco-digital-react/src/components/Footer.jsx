import { Link } from 'react-router-dom'
import { useApp } from '../context/AppContext'

export default function Footer() {
  const { showToast } = useApp()

  function sharePage(platform) {
    const url = window.location.href
    if (platform === 'copy') { navigator.clipboard.writeText(url).then(() => showToast('Enlace copiado!')).catch(() => showToast('Error al copiar')) }
    else if (platform === 'twitter') window.open('https://twitter.com/intent/tweet?text=' + encodeURIComponent('Temuco Digital - ') + encodeURIComponent(url), '_blank')
  }

  return (
    <footer className="bg-surface-container-lowest border-t border-outline-variant/30">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-stack-lg px-margin-mobile md:px-margin-desktop py-section-padding max-w-container-max mx-auto">
        <div className="md:col-span-1 space-y-stack-sm">
          <span className="font-display text-headline-md font-bold text-primary">Temuco Digital</span>
          <p className="text-on-surface-variant text-body-sm pr-4">La nueva era de la informacion ciudadana para la Region de la Araucania.</p>
        </div>
        <div className="flex flex-col gap-stack-sm">
          <span className="text-primary font-bold text-label-md uppercase tracking-widest">Navegacion</span>
          <Link to="/" className="text-on-surface-variant hover:text-secondary transition-colors text-body-sm">Home</Link>
          <Link to="/noticia" className="text-on-surface-variant hover:text-secondary transition-colors text-body-sm">Noticias</Link>
          <Link to="/vitrina" className="text-on-surface-variant hover:text-secondary transition-colors text-body-sm">Vitrina</Link>
          <Link to="/causas" className="text-on-surface-variant hover:text-secondary transition-colors text-body-sm">Causas</Link>
          <Link to="/chat" className="text-on-surface-variant hover:text-secondary transition-colors text-body-sm">AI Chat</Link>
        </div>
        <div className="flex flex-col gap-stack-sm">
          <span className="text-primary font-bold text-label-md uppercase tracking-widest">Legal</span>
          <a href="#" onClick={() => showToast('Politica de Privacidad')} className="text-on-surface-variant hover:text-secondary transition-colors text-body-sm">Privacy Policy</a>
          <a href="#" onClick={() => showToast('Terminos de Servicio')} className="text-on-surface-variant hover:text-secondary transition-colors text-body-sm">Terms of Service</a>
        </div>
        <div className="flex flex-col gap-stack-sm">
          <span className="text-primary font-bold text-label-md uppercase tracking-widest">Siguenos</span>
          <div className="flex gap-4">
            <a href="#" onClick={() => sharePage('twitter')} className="w-10 h-10 rounded-full bg-surface-container flex items-center justify-center hover:bg-secondary-fixed transition-colors"><span className="material-symbols-outlined text-primary">share</span></a>
            <a href="#" onClick={() => sharePage('copy')} className="w-10 h-10 rounded-full bg-surface-container flex items-center justify-center hover:bg-secondary-fixed transition-colors"><span className="material-symbols-outlined text-primary">link</span></a>
          </div>
        </div>
      </div>
      <div className="max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop py-unit border-t border-outline-variant/10 text-center">
        <p className="text-on-surface-variant text-body-sm">&copy; 2024 Temuco Digital. All rights reserved.</p>
      </div>
    </footer>
  )
}
