import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useApp } from '../context/AppContext'
import { negocios, categorias } from '../data/negocios'

export default function Vitrina() {
  const [activeCat, setActiveCat] = useState('todos')
  const { openModal, showToast } = useApp()
  const navigate = useNavigate()
  const filtered = activeCat === 'todos' ? negocios : negocios.filter(n => n.cat === activeCat)

  return (
    <div className="pt-24">
      <main className="flex-grow pt-8 pb-section-padding px-margin-mobile md:px-margin-desktop max-w-container-max mx-auto w-full">
        <section className="mb-stack-lg"><h1 className="font-display text-display mb-stack-sm text-primary">Vitrina Comercial</h1><p className="font-body-lg text-on-surface-variant max-w-2xl">Descubre lo mejor del comercio local en Temuco. Desde artesania tradicional hasta servicios tecnologicos modernos, todo en un solo lugar.</p></section>

        <section className="mb-stack-lg overflow-x-auto custom-scrollbar pb-unit">
          <div className="flex gap-stack-sm min-w-max">
            {[{id:'todos',icon:'grid_view',label:'Todos'},{id:'gastronomia',icon:'restaurant',label:'Gastronomia'},{id:'moda',icon:'shopping_bag',label:'Moda & Textil'},{id:'servicios',icon:'build',label:'Servicios'},{id:'decoracion',icon:'home',label:'Decoracion'},{id:'artesania',icon:'palette',label:'Artesania'}].map(cat => (
              <button key={cat.id} onClick={() => setActiveCat(cat.id)} className={`flex items-center gap-2 px-stack-md py-stack-sm rounded-full font-button transition-all ${activeCat === cat.id ? 'bg-primary text-on-primary' : 'bg-surface-container-low hover:bg-surface-container-high text-on-surface-variant'}`}>
                <span className="material-symbols-outlined text-[20px]">{cat.icon}</span><span>{cat.label}</span>
              </button>
            ))}
          </div>
        </section>

        <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-gutter">
          {filtered.map(n => (
            <div key={n.id} onClick={() => navigate(`/servicio/${n.id}`)} className="group bg-surface-container-lowest rounded-[24px] overflow-hidden premium-shadow premium-shadow-hover transition-all duration-300 flex flex-col cursor-pointer">
              <div className="relative aspect-[4/3] overflow-hidden">
                <img className="object-cover w-full h-full group-hover:scale-105 transition-transform duration-500" src={n.img} alt={n.nombre}/>
                {n.badge && <span className={`absolute top-4 left-4 ${n.badgeCls} backdrop-blur-md px-3 py-1 rounded-full text-label-md font-bold`}>{n.badge}</span>}
              </div>
              <div className="p-stack-md flex flex-col flex-grow">
                <div className="flex justify-between items-start mb-2">
                  <h3 className="font-display text-headline-md text-on-surface">{n.nombre}</h3>
                  <div className="flex items-center text-secondary"><span className="material-symbols-outlined text-[18px]">star</span><span className="text-label-md font-bold ml-1">{n.estrellas}</span></div>
                </div>
                <p className="text-body-sm text-on-surface-variant mb-stack-md line-clamp-2">{n.desc}</p>
                <div className="mt-auto space-y-stack-sm">
                  <div className="flex items-center gap-2 text-body-sm text-outline"><span className="material-symbols-outlined text-[18px]">{n.icono}</span><span>{n.ubicacion}</span></div>
                  <button onClick={(e) => { e.stopPropagation(); window.open(`https://wa.me/${n.whatsapp}?text=Hola ${encodeURIComponent(n.nombre)}! Me interesa saber mas sobre sus servicios.`, '_blank'); }} className="flex items-center justify-center gap-2 w-full py-stack-sm bg-brand-whatsapp text-white rounded-xl font-button hover:opacity-90 transition-opacity">
                    <span className="material-symbols-outlined" style={{fontVariationSettings:"'FILL' 1"}}>chat</span>Consultar WhatsApp
                  </button>
                </div>
              </div>
            </div>
          ))}
        </section>

        <section className="mt-section-padding p-stack-lg rounded-[32px] bg-primary text-on-primary flex flex-col md:flex-row items-center gap-stack-lg overflow-hidden relative">
          <div className="absolute inset-0 opacity-10"></div>
          <div className="relative z-10 flex-1"><h2 className="font-display text-headline-lg mb-stack-sm">Tienes un negocio en Temuco?</h2><p className="font-body-lg text-primary-fixed-dim">Unete a nuestra vitrina y llega a miles de clientes potenciales. Digitalizamos el comercio de nuestra region.</p></div>
          <div className="relative z-10 flex flex-col sm:flex-row gap-stack-sm">
            <button onClick={() => openModal('register')} className="bg-secondary-container text-on-secondary-container px-stack-lg py-stack-sm rounded-xl font-button shadow-lg hover:scale-105 transition-all">Registrar Negocio</button>
            <button onClick={() => showToast('Mas informacion sobre como funciona la vitrina comercial')} className="bg-white/10 backdrop-blur-md text-on-primary border border-white/20 px-stack-lg py-stack-sm rounded-xl font-button hover:bg-white/20 transition-all">Saber mas</button>
          </div>
        </section>
      </main>

      {/* FAB AI Chat */}
      <button onClick={() => navigate('/chat')} className="fixed bottom-margin-desktop right-margin-desktop bg-primary text-on-primary w-14 h-14 rounded-full shadow-lg flex items-center justify-center hover:scale-110 active:scale-95 transition-all z-40">
        <span className="material-symbols-outlined text-[28px]" style={{fontVariationSettings:"'FILL' 1"}}>smart_toy</span>
      </button>
    </div>
  )
}
