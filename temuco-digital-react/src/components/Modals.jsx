import { useApp } from '../context/AppContext'
import { Link } from 'react-router-dom'

export default function Modals() {
  const { activeModal, closeModal, showToast, openModal } = useApp()

  function submitForm(e, modal, msg) {
    e.preventDefault()
    closeModal()
    showToast(msg)
    e.target.reset()
  }

  function sharePage(platform) {
    const url = window.location.href
    if (platform === 'copy') { navigator.clipboard.writeText(url).then(() => showToast('Enlace copiado!')).catch(() => showToast('Error al copiar')) }
    else if (platform === 'twitter') window.open('https://twitter.com/intent/tweet?text=' + encodeURIComponent('Temuco Digital - ') + encodeURIComponent(url), '_blank')
    else if (platform === 'facebook') window.open('https://www.facebook.com/sharer/sharer.php?u=' + encodeURIComponent(url), '_blank')
    else if (platform === 'linkedin') window.open('https://www.linkedin.com/sharing/share-offsite/?url=' + encodeURIComponent(url), '_blank')
  }

  return (
    <>
      {/* Search Modal */}
      <div className={`modal-overlay fixed inset-0 z-[100] items-center justify-center bg-black/30 backdrop-blur-sm ${activeModal === 'search' ? 'active' : ''}`} onClick={() => closeModal()}>
        <div className="bg-surface-container-lowest rounded-2xl p-8 max-w-lg w-full mx-4 shadow-high animate-slide-in" onClick={e => e.stopPropagation()}>
          <div className="flex items-center justify-between mb-6"><h3 className="font-display text-headline-md text-primary">Buscar</h3><button onClick={closeModal} className="material-symbols-outlined text-on-surface-variant hover:text-primary">close</button></div>
          <div className="relative"><input type="text" placeholder="Buscar noticias, servicios, lugares..." className="w-full bg-surface-container-low border-none rounded-xl py-4 pl-12 pr-4 focus:ring-2 focus:ring-secondary/20 transition-all text-body-lg"/><span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-on-surface-variant">search</span></div>
          <div className="mt-4 flex flex-wrap gap-2">
            <Link to="/" onClick={closeModal} className="px-4 py-2 bg-surface-container rounded-full text-body-sm cursor-pointer hover:bg-secondary hover:text-on-secondary transition-all">Noticias</Link>
            <Link to="/vitrina" onClick={closeModal} className="px-4 py-2 bg-surface-container rounded-full text-body-sm cursor-pointer hover:bg-secondary hover:text-on-secondary transition-all">Vitrina</Link>
            <Link to="/causas" onClick={closeModal} className="px-4 py-2 bg-surface-container rounded-full text-body-sm cursor-pointer hover:bg-secondary hover:text-on-secondary transition-all">Causas</Link>
            <Link to="/chat" onClick={closeModal} className="px-4 py-2 bg-surface-container rounded-full text-body-sm cursor-pointer hover:bg-secondary hover:text-on-secondary transition-all">AI Chat</Link>
          </div>
        </div>
      </div>

      {/* Report Modal */}
      <div className={`modal-overlay fixed inset-0 z-[100] items-center justify-center bg-black/30 backdrop-blur-sm ${activeModal === 'report' ? 'active' : ''}`} onClick={() => closeModal()}>
        <div className="bg-surface-container-lowest rounded-2xl p-8 max-w-lg w-full mx-4 shadow-high animate-slide-in max-h-[90vh] overflow-y-auto" onClick={e => e.stopPropagation()}>
          <div className="flex items-center justify-between mb-6"><h3 className="font-display text-headline-md text-primary">Enviar Reporte Ciudadano</h3><button onClick={closeModal} className="material-symbols-outlined text-on-surface-variant hover:text-primary">close</button></div>
          <form onSubmit={(e) => submitForm(e, 'report', 'Reporte enviado con exito!')} className="space-y-4">
            <div><label className="block text-label-md font-bold text-primary mb-1">Titulo</label><input type="text" required placeholder="Describe brevemente tu reporte" className="w-full bg-surface-container-low border-none rounded-xl py-3 px-4 focus:ring-2 focus:ring-secondary/20"/></div>
            <div><label className="block text-label-md font-bold text-primary mb-1">Categoria</label><select className="w-full bg-surface-container-low border-none rounded-xl py-3 px-4 focus:ring-2 focus:ring-secondary/20"><option>Infraestructura</option><option>Seguridad</option><option>Medio Ambiente</option><option>Transito</option><option>Otro</option></select></div>
            <div><label className="block text-label-md font-bold text-primary mb-1">Descripcion</label><textarea rows="4" required placeholder="Cuentanos los detalles..." className="w-full bg-surface-container-low border-none rounded-xl py-3 px-4 focus:ring-2 focus:ring-secondary/20 resize-none"></textarea></div>
            <button type="submit" className="w-full py-4 bg-secondary text-on-secondary rounded-xl font-button hover:bg-primary transition-all">Enviar Reporte</button>
          </form>
        </div>
      </div>

      {/* Register Modal */}
      <div className={`modal-overlay fixed inset-0 z-[100] items-center justify-center bg-black/30 backdrop-blur-sm ${activeModal === 'register' ? 'active' : ''}`} onClick={() => closeModal()}>
        <div className="bg-surface-container-lowest rounded-2xl p-8 max-w-lg w-full mx-4 shadow-high animate-slide-in max-h-[90vh] overflow-y-auto" onClick={e => e.stopPropagation()}>
          <div className="flex items-center justify-between mb-6"><h3 className="font-display text-headline-md text-primary">Registrar Negocio</h3><button onClick={closeModal} className="material-symbols-outlined text-on-surface-variant hover:text-primary">close</button></div>
          <form onSubmit={(e) => submitForm(e, 'register', 'Negocio registrado! Revisaremos tu solicitud.')} className="space-y-4">
            <div><label className="block text-label-md font-bold text-primary mb-1">Nombre del Negocio</label><input type="text" required placeholder="Ej: Cafe Central" className="w-full bg-surface-container-low border-none rounded-xl py-3 px-4 focus:ring-2 focus:ring-secondary/20"/></div>
            <div><label className="block text-label-md font-bold text-primary mb-1">Categoria</label><select className="w-full bg-surface-container-low border-none rounded-xl py-3 px-4 focus:ring-2 focus:ring-secondary/20"><option>Gastronomia</option><option>Moda & Textil</option><option>Servicios</option><option>Decoracion</option><option>Artesania</option></select></div>
            <div><label className="block text-label-md font-bold text-primary mb-1">Direccion</label><input type="text" required placeholder="Direccion en Temuco" className="w-full bg-surface-container-low border-none rounded-xl py-3 px-4 focus:ring-2 focus:ring-secondary/20"/></div>
            <div><label className="block text-label-md font-bold text-primary mb-1">Telefono WhatsApp</label><input type="tel" required placeholder="+56 9 XXXX XXXX" className="w-full bg-surface-container-low border-none rounded-xl py-3 px-4 focus:ring-2 focus:ring-secondary/20"/></div>
            <div><label className="block text-label-md font-bold text-primary mb-1">Descripcion</label><textarea rows="3" placeholder="Describe tu negocio..." className="w-full bg-surface-container-low border-none rounded-xl py-3 px-4 focus:ring-2 focus:ring-secondary/20 resize-none"></textarea></div>
            <button type="submit" className="w-full py-4 bg-secondary text-on-secondary rounded-xl font-button hover:bg-primary transition-all">Registrar Negocio</button>
          </form>
        </div>
      </div>

      {/* Booking Modal */}
      <div className={`modal-overlay fixed inset-0 z-[100] items-center justify-center bg-black/30 backdrop-blur-sm ${activeModal === 'booking' ? 'active' : ''}`} onClick={() => closeModal()}>
        <div className="bg-surface-container-lowest rounded-2xl p-8 max-w-lg w-full mx-4 shadow-high animate-slide-in" onClick={e => e.stopPropagation()}>
          <div className="flex items-center justify-between mb-6"><h3 className="font-display text-headline-md text-primary">Reservar Consulta</h3><button onClick={closeModal} className="material-symbols-outlined text-on-surface-variant hover:text-primary">close</button></div>
          <form onSubmit={(e) => submitForm(e, 'booking', 'Reserva confirmada! Te enviaremos un recordatorio.')} className="space-y-4">
            <div><label className="block text-label-md font-bold text-primary mb-1">Servicio</label><select className="w-full bg-surface-container-low border-none rounded-xl py-3 px-4 focus:ring-2 focus:ring-secondary/20"><option>Consulta Inicial ($25.000 CLP)</option><option>Limpieza y Profilaxis ($45.000 CLP)</option></select></div>
            <div><label className="block text-label-md font-bold text-primary mb-1">Fecha</label><input type="date" required className="w-full bg-surface-container-low border-none rounded-xl py-3 px-4 focus:ring-2 focus:ring-secondary/20"/></div>
            <div><label className="block text-label-md font-bold text-primary mb-1">Nombre Completo</label><input type="text" required placeholder="Tu nombre" className="w-full bg-surface-container-low border-none rounded-xl py-3 px-4 focus:ring-2 focus:ring-secondary/20"/></div>
            <div><label className="block text-label-md font-bold text-primary mb-1">Telefono</label><input type="tel" required placeholder="+56 9 XXXX XXXX" className="w-full bg-surface-container-low border-none rounded-xl py-3 px-4 focus:ring-2 focus:ring-secondary/20"/></div>
            <button type="submit" className="w-full py-4 bg-secondary text-on-secondary rounded-xl font-button hover:bg-primary transition-all">Confirmar Reserva</button>
            <p className="text-center text-body-sm text-on-surface-variant">Aun no se te cobrara nada</p>
          </form>
        </div>
      </div>

      {/* Causa Modal */}
      <div className={`modal-overlay fixed inset-0 z-[100] items-center justify-center bg-black/30 backdrop-blur-sm ${activeModal === 'causa' ? 'active' : ''}`} onClick={() => closeModal()}>
        <div className="bg-surface-container-lowest rounded-2xl p-8 max-w-lg w-full mx-4 shadow-high animate-slide-in max-h-[90vh] overflow-y-auto" onClick={e => e.stopPropagation()}>
          <div className="flex items-center justify-between mb-6"><h3 className="font-display text-headline-md text-primary">Publicar Causa Benefica</h3><button onClick={closeModal} className="material-symbols-outlined text-on-surface-variant hover:text-primary">close</button></div>
          <form onSubmit={(e) => submitForm(e, 'causa', 'Causa publicada con exito! La revisaremos pronto.')} className="space-y-4">
            <div><label className="block text-label-md font-bold text-primary mb-1">Titulo de la Causa</label><input type="text" required placeholder="Ej: Operacion urgente para Juan" className="w-full bg-surface-container-low border-none rounded-xl py-3 px-4 focus:ring-2 focus:ring-secondary/20"/></div>
            <div><label className="block text-label-md font-bold text-primary mb-1">Categoria</label><select className="w-full bg-surface-container-low border-none rounded-xl py-3 px-4 focus:ring-2 focus:ring-secondary/20"><option>Refugio Animal</option><option>Tratamiento Medico</option><option>Comedor Solidario</option><option>Emergencia Familiar</option><option>Adulto Mayor</option><option>Medio Ambiente</option><option>Otro</option></select></div>
            <div><label className="block text-label-md font-bold text-primary mb-1">Monto Necesario (CLP)</label><input type="number" required placeholder="Ej: 500000" className="w-full bg-surface-container-low border-none rounded-xl py-3 px-4 focus:ring-2 focus:ring-secondary/20"/></div>
            <div><label className="block text-label-md font-bold text-primary mb-1">WhatsApp de Contacto</label><input type="tel" required placeholder="+56 9 XXXX XXXX" className="w-full bg-surface-container-low border-none rounded-xl py-3 px-4 focus:ring-2 focus:ring-secondary/20"/></div>
            <div><label className="block text-label-md font-bold text-primary mb-1">Descripcion</label><textarea rows="4" required placeholder="Cuentanos sobre tu causa..." className="w-full bg-surface-container-low border-none rounded-xl py-3 px-4 focus:ring-2 focus:ring-secondary/20 resize-none"></textarea></div>
            <button type="submit" className="w-full py-4 bg-secondary text-on-secondary rounded-xl font-button hover:bg-primary transition-all">Publicar Causa</button>
          </form>
        </div>
      </div>

      {/* Connect Modal */}
      <div className={`modal-overlay fixed inset-0 z-[100] items-center justify-center bg-black/30 backdrop-blur-sm ${activeModal === 'connect' ? 'active' : ''}`} onClick={() => closeModal()}>
        <div className="bg-surface-container-lowest rounded-2xl p-8 max-w-sm w-full mx-4 shadow-high animate-slide-in text-center" onClick={e => e.stopPropagation()}>
          <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center mx-auto mb-4"><span className="material-symbols-outlined text-white text-3xl">public</span></div>
          <h3 className="font-display text-headline-md text-primary mb-2">Unete a Temuco Digital</h3>
          <p className="text-on-surface-variant mb-6">Conectate para recibir noticias personalizadas y acceder a beneficios exclusivos.</p>
          <div className="space-y-3">
            <button onClick={() => { closeModal(); showToast('Conectado como invitado'); }} className="w-full py-4 bg-primary text-on-primary rounded-xl font-button hover:opacity-90 transition-all">Continuar como Invitado</button>
            <button onClick={() => { closeModal(); showToast('Registro enviado. Revisa tu correo.'); }} className="w-full py-4 bg-surface-container border-2 border-outline-variant/30 text-on-surface rounded-xl font-button hover:border-secondary transition-all">Registrarme</button>
          </div>
        </div>
      </div>

      {/* Gallery Modal */}
      <div className={`modal-overlay fixed inset-0 z-[100] items-center justify-center bg-black/70 backdrop-blur-sm ${activeModal === 'gallery' ? 'active' : ''}`} onClick={() => closeModal()}>
        <div className="max-w-4xl w-full mx-4 animate-slide-in text-center" onClick={e => e.stopPropagation()}>
          <button onClick={closeModal} className="absolute top-4 right-4 text-white text-4xl hover:scale-110 transition-transform">&times;</button>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-2">
            <img src="https://lh3.googleusercontent.com/aida-public/AB6AXuCmPE285ifMK67NohMQfu9UFePDcFvxpAuvrsJ0NQ_ET2S5cU7PD7Qq2Pelq0hyOA4iqBzv0_HNU9IPOUKKNm7ZM0Jw5HtHZ7UPp-RjuYlQ944UVO1kq1Nu7O7s9-pOXGcKkNFqmjKJDesRgbIzxJISn1vabRppYsmgNisvmjDr1xBefflSEVYkorMVcAH7ZqFJqaTrSjI6L2pBWCVGLQabpDfxKBGv3DJRqxuohs_HhVVyaIDuCtCXjVo2v3Jxn3L5u2D5mOsd5Q" className="w-full h-48 object-cover rounded-xl"/>
            <img src="https://lh3.googleusercontent.com/aida-public/AB6AXuABa4JXuQXcy49VVlGEAGgy5WrzOVdIqiIJ48eoVanG-nFgUNYSfVHiaWPWceVrAUXF305AG0VMf-Vy3h9sLqaSBx3xK1TbpIJHCZ-cakg5onitqok_i2sNg-0ci9WNFmNnrO7dovidVoyYS0LjtW18yRzMtjxoEVSlofHP8eOJdmRkb9GArzURBc-M2Wsl2Dz2R3lUXbCnDu1XGyopMNwnkRbNVXBlS1IE9EZX_CWg7s3ursvk6fx0C6fu-UxsGGDMmGYjd_s5xg" className="w-full h-48 object-cover rounded-xl"/>
            <img src="https://lh3.googleusercontent.com/aida-public/AB6AXuAIPFwqp6vFHLzSz_XmmwcfgeE_l7-7Cfhzd2bDWX6ZcpakaHSo3T3uLoJUH1-NPi2priax8v188FY-g6uc-Gp_xEHpVZ8T60pMDQOHlRaqpXDoTv8lT2CvglGqxC5Qj8G2YPCL5r1kjkL5jOOS0gxkRy4h8NP2kOGdK6UZ6qO1SqVKkNTChfWyKb_lvAY2E-Q5F7m1EjoLtc7AwUViXX1qgb1hK62fwCHCVh_31EIh02Una_ZvD2v35mBYPUGFXvIJZEoTxEFiig" className="w-full h-48 object-cover rounded-xl"/>
          </div>
        </div>
      </div>
    </>
  )
}
