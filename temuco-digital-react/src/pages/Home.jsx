import { Link, useNavigate } from 'react-router-dom'
import { useApp } from '../context/AppContext'

export default function Home() {
  const navigate = useNavigate()
  const { openModal } = useApp()

  return (
    <div className="pt-24">
      {/* Hero */}
      <div className="relative w-full h-[600px] overflow-hidden rounded-b-[3rem]">
        <div className="absolute inset-0 bg-cover bg-center" style={{ backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuCVfGw4BiGqc0f743Ah24NeuJ5YoVAE93gu1L_xPlIqcA7gmbQum3CkQnj393cEXR4jRBQsHuxl4i6RnsJnIa83iCtk0E4dwxEn_Wg_WbShG_9jVsgM_KkWurPrupTfUAjyiZvk-wxatuHUlcCF3pm5TI6ifE0CBpnLxaE8fEya7NQRCnIqnj68ch5RXYN5gC0JzpiwHa4KvM4k14-6Ha60Y7ui0o4XmzVfsjGs5IJPgGWN8xAEd2UZncF6dJjQVdTYqHPg7bEf3Q')" }}></div>
        <div className="absolute inset-0 bg-gradient-to-r from-primary/90 via-primary/40 to-transparent"></div>
        <div className="relative h-full max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop flex flex-col justify-center items-start">
          <div className="max-w-2xl space-y-stack-md">
            <div className="inline-flex items-center px-3 py-1 rounded-full bg-secondary-fixed text-on-secondary-fixed text-label-md font-bold uppercase tracking-wider">Actualidad Local</div>
            <h1 className="font-display text-headline-lg-mobile md:text-display text-on-primary leading-none text-balance">Conectando a la Region de la Araucania con el Futuro</h1>
            <p className="font-body-lg text-on-primary/80 max-w-lg">La plataforma lider de noticias, marketplace regional y asistencia con IA disenada exclusivamente para los ciudadanos de Temuco.</p>
            <div className="flex flex-wrap gap-4 pt-4">
              <button onClick={() => navigate('/vitrina')} className="px-8 py-4 bg-secondary text-on-secondary rounded-xl font-button shadow-high hover:translate-y-[-2px] transition-all">Explorar Vitrina</button>
              <button onClick={() => navigate('/noticia')} className="px-8 py-4 bg-surface/10 backdrop-blur-md text-on-primary border border-on-primary/20 rounded-xl font-button hover:bg-surface/20 transition-all">Ultimas Noticias</button>
            </div>
          </div>
        </div>
      </div>

      {/* News Grid */}
      <section className="py-section-padding px-margin-mobile md:px-margin-desktop max-w-container-max mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-end mb-stack-lg gap-4">
          <div className="space-y-2"><h2 className="font-display text-headline-lg text-primary">Noticias Destacadas</h2><p className="text-on-surface-variant font-body-md">Lo que esta pasando hoy en Temuco y sus alrededores.</p></div>
          <Link to="/noticia" className="flex items-center gap-2 text-secondary font-bold hover:gap-4 transition-all">Ver todo <span className="material-symbols-outlined">arrow_forward</span></Link>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-12 gap-gutter">
          <Link to="/noticia" className="md:col-span-8 group cursor-pointer block">
            <div className="relative h-[500px] rounded-xl overflow-hidden shadow-low bg-surface-container">
              <div className="absolute inset-0 bg-cover bg-center group-hover:scale-105 transition-transform duration-700" style={{ backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuAaemmFgTsRCh7DZK7smJMaOLNqbk1c2eYT-Bm49NJf2TYqEwTlDLf5VtLL6PCm_xWLyxJLna-Xr_XHLfm6_2nKJebxExPNdzJe0WG1K3f6r4wU_ZYooT2T2kejHy5KXTksfuS5VTO298abmP3_Hgt-dLrnhqCWx5xOzDfL7xk5MVoXkImSC80e3pMJe5qe0--rHMhwS1XhuicIogyO5Q3PHa6qHYq9v3-4JMdsi4X2BboHZfPpSEaDG2HQCZayg14Q9rmdZOI_hw')" }}></div>
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent"></div>
              <div className="absolute bottom-0 left-0 p-stack-lg"><span className="bg-tertiary-fixed text-on-tertiary-fixed px-3 py-1 rounded-full text-label-md font-bold mb-4 inline-block">Sustentabilidad</span><h3 className="font-display text-headline-md md:text-headline-lg text-white mb-stack-sm leading-tight">Inauguracion de Parque Isla Cautin: Un pulmon verde para la ciudad</h3><p className="text-white/80 line-clamp-2 max-w-xl font-body-md">El nuevo espacio publico cuenta con mas de 20 hectareas destinadas al deporte, la recreacion y la conservacion de la biodiversidad local.</p></div>
            </div>
          </Link>
          <div className="md:col-span-4 flex flex-col gap-gutter">
            {[
              { cat:'Tecnologia', title:'Temuco implementa nuevos sensores de aire', img:'https://lh3.googleusercontent.com/aida-public/AB6AXuDxpF0p-4Lq2NAtqXRAsp2jhOPJnBsKEUvNwn-UzziKBHoUmpeRHx9CpG50eRRHu3a4LlObIqvOuS-skBYNvpxLGL64OITrKSxU8S1mPSF42UcjOc_ky_5Y4nhe87GRcWP5K6-flL2N8SischtZ_X2TBKn0a_7HH5JGBgISqo3vpn-E5htYzQskXbnVMxwuDhW7_YFMQ-XD46v0ADBdBRVM3mB18-Ju-E_j7EmxKQpV6MYc22ldiEbBfeiytlKCFuyTci7uLTpwtw' },
              { cat:'Emprendimiento', title:'Vitrina Digital impulsa a 50 nuevas artesanas', img:'https://lh3.googleusercontent.com/aida-public/AB6AXuBKB6bvFK81QW4hkxdjQLGB28wEKkgvixZpSmMlH9XTnVwho5as4GGf-UiH9Tsu0C7i5QRteORlxUXRLraYDHGmxKAa0yNMwZLKJYIPoNeogh6cY6H_vz6s46OjyGSZpmGdzsZneKpGiRwLZeWNCRtAcd1gCYTr7TwEKKUgv_DbGPhjoD7ADZTozMKxrPCHJHXafTaCzpSQqr3qxm9ZmOoKookQ5mEnzJAXnia7i4CDcg9KDTKsM2FW6Jc_ug73jTINX3Psc83fxA' },
              { cat:'Deportes', title:'Deportes Temuco busca el liderato este fin de semana', img:'https://lh3.googleusercontent.com/aida-public/AB6AXuD15wFF04cPQ44bZYHW7cNKZIMiwA7XkT3jje0K6l6iSamxtBziQr15LU6_B65c2yiu58ug4AxBGnDIkuSKLyXuu5VJLXUb-PVifBjKYQU4-kqQ2xnIWh5TJT9VP1l6kVKxspm4gw_KEREhdpQfjudfPpUv1-kCVHZBIwsMOM92aKMezx-CowvqDd8nZv6vzi6m_JFZurazbI4oryo9MbFjJuJYNdqPUN-OvVw6F3KicwqAZx-CSCjuVWhsX2gTVyO1W0lWzqsCGQ' }
            ].map((item, i) => (
              <Link key={i} to="/noticia" className="group cursor-pointer bg-surface-container-lowest rounded-xl p-4 shadow-low flex gap-4 items-center hover:bg-surface-container-low transition-colors border border-outline-variant/10">
                <div className="w-24 h-24 flex-shrink-0 rounded-lg overflow-hidden"><div className="w-full h-full bg-cover bg-center" style={{ backgroundImage: `url('${item.img}')` }}></div></div>
                <div className="flex-1"><span className="text-secondary text-label-md font-bold uppercase block mb-1">{item.cat}</span><h4 className="font-headline-md text-body-md font-bold text-on-surface line-clamp-2 group-hover:text-secondary transition-colors">{item.title}</h4></div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Community */}
      <section className="bg-surface-container-low py-section-padding">
        <div className="px-margin-mobile md:px-margin-desktop max-w-container-max mx-auto grid grid-cols-1 md:grid-cols-2 gap-stack-lg">
          <div className="bg-surface-container-lowest p-stack-lg rounded-xl shadow-low border border-outline-variant/20 flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-3 mb-stack-md text-primary"><span className="material-symbols-outlined text-4xl">record_voice_over</span><h2 className="font-display text-headline-md">Voz Ciudadana</h2></div>
              <p className="text-on-surface-variant mb-stack-md font-body-md leading-relaxed">Tienes algo que reportar? Envia tus denuncias, comentarios o sugerencias directamente a nuestra redaccion.</p>
              <div className="bg-surface-container p-4 rounded-xl mb-stack-md italic text-on-surface/70 border-l-4 border-secondary">"Excelente iniciativa para mantenernos informados sobre los cortes de agua programados." - Vecino de Sector Poniente.</div>
            </div>
            <button onClick={() => openModal('report')} className="w-full py-4 border-2 border-secondary text-secondary rounded-xl font-button hover:bg-secondary hover:text-on-secondary transition-all flex items-center justify-center gap-2"><span className="material-symbols-outlined">send</span>Enviar Reporte</button>
          </div>
          <div className="bg-surface-container-lowest p-stack-lg rounded-xl shadow-low border border-outline-variant/20 flex flex-col justify-between overflow-hidden relative">
            <div className="absolute -right-8 -top-8 text-primary/5 select-none pointer-events-none"><span className="material-symbols-outlined text-[160px]">forum</span></div>
            <div>
              <div className="flex items-center gap-3 mb-stack-md text-[#25D366]"><span className="material-symbols-outlined text-4xl" style={{ fontVariationSettings: "'FILL' 1" }}>chat</span><h2 className="font-display text-headline-md text-primary">Comunidad WhatsApp</h2></div>
              <p className="text-on-surface-variant mb-stack-md font-body-md leading-relaxed">Unete a nuestros canales oficiales por sector y recibe alertas de trafico, clima y noticias de ultimo minuto en tu celular.</p>
              <div className="space-y-3">
                <div className="flex items-center justify-between p-3 bg-background rounded-lg border border-outline-variant/10"><span className="font-bold">Sector Centro - Labranza</span><span className="px-2 py-1 bg-tertiary-fixed text-[10px] rounded uppercase font-black">Activo</span></div>
                <div className="flex items-center justify-between p-3 bg-background rounded-lg border border-outline-variant/10"><span className="font-bold">Avenida Alemania - Poniente</span><span className="px-2 py-1 bg-tertiary-fixed text-[10px] rounded uppercase font-black">Activo</span></div>
              </div>
            </div>
            <button onClick={() => window.open('https://wa.me/56912345678?text=Hola! Quiero unirme a la comunidad de Temuco Digital', '_blank')} className="w-full mt-stack-md py-4 bg-[#25D366] text-white rounded-xl font-button hover:scale-95 transition-all flex items-center justify-center gap-2 shadow-md"><span className="material-symbols-outlined">groups</span>Unirse a la Comunidad</button>
          </div>
        </div>
      </section>

      {/* AI Chat CTA */}
      <section className="py-section-padding px-margin-mobile md:px-margin-desktop max-w-container-max mx-auto text-center">
        <div className="bg-primary p-stack-lg md:p-24 rounded-xl shadow-high text-on-primary relative overflow-hidden">
          <div className="relative z-10 space-y-stack-md">
            <div className="mx-auto w-16 h-16 bg-on-primary-container text-primary rounded-full flex items-center justify-center mb-stack-md"><span className="material-symbols-outlined text-3xl">smart_toy</span></div>
            <h2 className="font-display text-headline-lg">Buscas algo especifico?</h2>
            <p className="font-body-lg text-on-primary/70 max-w-2xl mx-auto">Nuestro asistente virtual inteligente conoce todo sobre Temuco: desde tramites municipales hasta el mejor restaurante de comida tipica.</p>
            <div className="pt-4"><button onClick={() => navigate('/chat')} className="px-10 py-4 bg-on-primary text-primary rounded-xl font-button shadow-low hover:bg-secondary-fixed transition-colors">Chatear con AI Temuco</button></div>
          </div>
        </div>
      </section>
    </div>
  )
}
