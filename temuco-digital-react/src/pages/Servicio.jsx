import { useState } from 'react'
import { Link, useParams, useNavigate } from 'react-router-dom'
import { useApp } from '../context/AppContext'
import { negocios } from '../data/negocios'

export default function Servicio() {
  const { id } = useParams()
  const navigate = useNavigate()
  const negocio = negocios.find(n => n.id === parseInt(id))
  const [isSaved, setIsSaved] = useState(false)
  const { showToast, openModal } = useApp()

  if (!negocio) {
    return (
      <div className="pt-24 min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h2 className="font-display text-headline-lg text-primary mb-4">Servicio no encontrado</h2>
          <button onClick={() => navigate('/vitrina')} className="px-6 py-3 bg-secondary text-on-secondary rounded-xl font-button">Volver a la Vitrina</button>
        </div>
      </div>
    )
  }

  function sharePage() {
    navigator.clipboard.writeText(window.location.href).then(() => showToast('Enlace copiado!'))
  }

  function toggleSave() {
    setIsSaved(!isSaved)
    showToast(isSaved ? 'Eliminado de favoritos' : 'Guardado en favoritos!')
  }

  function openWhatsApp(num, msg) {
    window.open('https://wa.me/' + num + '?text=' + encodeURIComponent(msg), '_blank')
  }

  return (
    <div className="pt-24">
      <main className="pt-8 pb-section-padding px-margin-mobile md:px-margin-desktop max-w-container-max mx-auto">
        {/* Breadcrumb */}
        <div className="mb-stack-lg">
          <div className="flex items-center gap-2 text-on-surface-variant font-body-sm mb-4">
            <Link to="/" className="cursor-pointer hover:text-primary"><span className="material-symbols-outlined text-[16px]">home</span></Link><span>Home</span>
            <span className="material-symbols-outlined text-[16px]">chevron_right</span><Link to="/vitrina" className="cursor-pointer hover:text-primary">Vitrina</Link>
            <span className="material-symbols-outlined text-[16px]">chevron_right</span><span className="text-secondary font-medium">{negocio.nombre}</span>
          </div>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-gutter">
            <div>
              <h1 className="font-headline-lg text-headline-lg mb-2">{negocio.nombre}</h1>
              <div className="flex items-center gap-4 text-on-surface-variant">
                <div className="flex items-center gap-1"><span className="material-symbols-outlined text-secondary" style={{fontVariationSettings:"'FILL' 1"}}>star</span><span className="font-bold text-on-surface">{negocio.estrellas}</span><span>(128 Reviews)</span></div>
                <span className="text-outline-variant">&bull;</span>
                <div className="flex items-center gap-1"><span className="material-symbols-outlined text-secondary">location_on</span><span>{negocio.ubicacion}</span></div>
              </div>
            </div>
            <div className="flex gap-stack-sm">
              <button onClick={sharePage} className="flex items-center gap-2 px-4 py-2 bg-surface-container-low rounded-full hover:bg-surface-container-high transition-colors text-label-md"><span className="material-symbols-outlined text-on-surface">share</span>Share</button>
              <button onClick={toggleSave} className="flex items-center gap-2 px-4 py-2 bg-surface-container-low rounded-full hover:bg-surface-container-high transition-colors text-label-md"><span className="material-symbols-outlined text-on-surface" style={{fontVariationSettings: isSaved ? "'FILL' 1" : "'FILL' 0", color: isSaved ? '#ba1a1a' : ''}}>favorite</span>{isSaved ? ' Saved' : ' Save'}</button>
            </div>
          </div>
        </div>

        {/* Gallery */}
        {negocio.galeria && negocio.galeria.length >= 2 && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 h-[400px] mb-stack-lg rounded-2xl overflow-hidden">
            <div className="relative group cursor-pointer overflow-hidden"><div className="w-full h-full bg-cover bg-center transition-transform duration-700 group-hover:scale-105" style={{backgroundImage:`url('${negocio.galeria[0]}')`}}></div></div>
            <div className="relative group cursor-pointer overflow-hidden"><div className="w-full h-full bg-cover bg-center transition-transform duration-700 group-hover:scale-105" style={{backgroundImage:`url('${negocio.galeria[1]}')`}}></div><button onClick={() => openModal('gallery')} className="absolute bottom-4 right-4 z-20 bg-white/90 backdrop-blur-md px-4 py-2 rounded-lg text-label-md flex items-center gap-2 border border-black/5 shadow-sm"><span className="material-symbols-outlined text-[20px]">grid_view</span>Ver fotos</button></div>
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-stack-lg">
          <div className="lg:col-span-8">
            {/* About */}
            <section className="mb-stack-lg">
              <h2 className="font-headline-md text-headline-md mb-stack-md">Sobre el Servicio</h2>
              <p className="font-body-lg text-body-lg text-on-surface-variant leading-relaxed mb-6">{negocio.about}</p>
              {negocio.stats && (
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  {negocio.stats.map((s,i) => (
                    <div key={i} className="p-4 rounded-xl bg-surface-container-lowest border border-outline-variant/30 text-center"><span className="material-symbols-outlined text-secondary text-[32px] mb-2">{s.icon}</span><div className="font-bold text-headline-md">{s.val}</div><div className="text-body-sm text-on-surface-variant">{s.label}</div></div>
                  ))}
                </div>
              )}
            </section>

            {/* Specialties */}
            {negocio.especialidades && (
              <section className="mb-stack-lg pt-stack-lg border-t border-outline-variant/20">
                <h2 className="font-headline-md text-headline-md mb-stack-md">Especialidades</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-stack-md">
                  {negocio.especialidades.map((s,i) => (
                    <div key={i} className="flex gap-4 p-4 rounded-2xl hover:bg-surface-low transition-colors group"><div className="w-12 h-12 rounded-xl bg-secondary/10 flex items-center justify-center text-secondary group-hover:bg-secondary group-hover:text-on-primary transition-all"><span className="material-symbols-outlined">{s.icon}</span></div><div><h3 className="font-bold text-body-lg mb-1">{s.title}</h3><p className="text-body-sm text-on-surface-variant">{s.desc}</p></div></div>
                  ))}
                </div>
              </section>
            )}

            {/* Location */}
            <section className="mb-stack-lg">
              <h2 className="font-headline-md text-headline-md mb-stack-md">Ubicacion</h2>
              <div className="rounded-2xl overflow-hidden h-72 w-full relative border border-outline-variant/30 bg-surface-container">
                <div className="absolute bottom-4 left-4 glass-effect bg-white/70 p-4 rounded-xl border border-white/20 shadow-lg"><p className="font-bold text-on-surface">{negocio.ubicacion}</p><p className="text-body-sm text-on-surface-variant">Temuco, IX Region, Chile</p></div>
              </div>
            </section>
          </div>

          {/* Sidebar */}
          <aside className="lg:col-span-4"><div className="sticky top-28 flex flex-col gap-gutter">
            {/* Booking / Prices */}
            <div className="bg-surface-container-lowest rounded-2xl p-6 shadow-high border border-outline-variant/20">
              <h3 className="font-headline-md text-headline-md mb-6">Precios</h3>
              <div className="space-y-4 mb-6">
                {negocio.precios.map((p,i) => (
                  <div key={i} className="flex justify-between items-center pb-4 border-b border-outline-variant/10"><span className="text-on-surface-variant">{p.servicio}</span><span className="font-bold text-secondary">{p.precio}</span></div>
                ))}
              </div>
              <button onClick={() => openWhatsApp(negocio.whatsapp, `Hola ${negocio.nombre}! Me interesa saber mas sobre sus servicios.`)} className="w-full py-4 bg-secondary text-on-secondary rounded-xl font-button hover:bg-secondary/90 transition-all mb-3 flex items-center justify-center gap-2">Consultar Ahora</button>
              <p className="text-center text-body-sm text-on-surface-variant">Sin compromiso</p>
            </div>

            {/* Contact & Hours */}
            <div className="bg-surface-container-lowest rounded-2xl p-6 shadow-low border border-outline-variant/20">
              <h3 className="font-bold text-body-lg mb-4">Contacto y Horarios</h3>
              <div className="space-y-4">
                <div className="flex items-start gap-3"><span className="material-symbols-outlined text-secondary">phone</span><div><p className="font-medium">{negocio.telefono}</p><p className="text-body-sm text-on-surface-variant">Recepcion</p></div></div>
                <div className="flex items-start gap-3"><span className="material-symbols-outlined text-secondary">schedule</span><div className="w-full">
                  <div className="flex justify-between text-body-sm mb-1"><span className="text-on-surface-variant">Lun - Vie</span><span className="font-medium">{negocio.horario.lv}</span></div>
                  <div className="flex justify-between text-body-sm mb-1"><span className="text-on-surface-variant">Sabado</span><span className="font-medium">{negocio.horario.s}</span></div>
                  <div className="flex justify-between text-body-sm"><span className="text-on-surface-variant">Domingo</span><span className="text-error font-medium">{negocio.horario.d}</span></div>
                </div></div>
              </div>
              <div className="mt-6 flex gap-3">
                <button onClick={() => openWhatsApp(negocio.whatsapp, `Hola ${negocio.nombre}! Quiero mas informacion.`)} className="flex-1 flex items-center justify-center gap-2 py-2 rounded-lg bg-surface-container-high hover:bg-surface-variant transition-colors text-label-md"><span className="material-symbols-outlined text-[20px]">chat</span>WhatsApp</button>
                <button onClick={() => showToast(`Email: contacto@${negocio.nombre.toLowerCase().replace(/\s+/g,'')}.cl`)} className="flex-1 flex items-center justify-center gap-2 py-2 rounded-lg bg-surface-container-high hover:bg-surface-variant transition-colors text-label-md"><span className="material-symbols-outlined text-[20px]">mail</span>Email</button>
              </div>
            </div>
          </div></aside>
        </div>
      </main>
    </div>
  )
}
