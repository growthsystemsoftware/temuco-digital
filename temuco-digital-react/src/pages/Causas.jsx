import { useApp } from '../context/AppContext'

const causasData = [
  { nombre:"Refugio Patitas Temuco", pct:82, meta:"$1.000.000", recaudado:"$820.000 CLP", badge:"Activa", badgeCls:"bg-[#25D366]/90 text-white", desc:"Necesitamos alimentos, frazadas y voluntarios para cuidar a mas de 40 perros y gatos rescatados.", img:"https://lh3.googleusercontent.com/aida-public/AB6AXuAaemmFgTsRCh7DZK7smJMaOLNqbk1c2eYT-Bm49NJf2TYqEwTlDLf5VtLL6PCm_xWLyxJLna-Xr_XHLfm6_2nKJebxExPNdzJe0WG1K3f6r4wU_ZYooT2T2kejHy5KXTksfuS5VTO298abmP3_Hgt-dLrnhqCWx5xOzDfL7xk5MVoXkImSC80e3pMJe5qe0--rHMhwS1XhuicIogyO5Q3PHa6qHYq9v3-4JMdsi4X2BboHZfPpSEaDG2HQCZayg14Q9rmdZOI_hw", wa:"56912345678" },
  { nombre:"Tratamiento para Martina", pct:45, meta:"$5.000.000", recaudado:"$2.250.000 CLP", badge:"Urgente", badgeCls:"bg-[#25D366]/90 text-white", desc:"Martina (7 anos) necesita un tratamiento de quimioterapia no cubierto por el sistema publico.", img:"https://lh3.googleusercontent.com/aida-public/AB6AXuD15wFF04cPQ44bZYHW7cNKZIMiwA7XkT3jje0K6l6iSamxtBziQr15LU6_B65c2yiu58ug4AxBGnDIkuSKLyXuu5VJLXUb-PVifBjKYQU4-kqQ2xnIWh5TJT9VP1l6kVKxspm4gw_KEREhdpQfjudfPpUv1-kCVHZBIwsMOM92aKMezx-CowvqDd8nZv6vzi6m_JFZurazbI4oryo9MbFjJuJYNdqPUN-OvVw6F3KicwqAZx-CSCjuVWhsX2gTVyO1W0lWzqsCGQ", wa:"56912345679" },
  { nombre:"Comedor Solidario Labranza", pct:60, meta:"$500.000", recaudado:"$300.000 CLP", badge:"Activa", badgeCls:"bg-[#25D366]/90 text-white", desc:"Entregamos almuerzo a 80 personas en situacion de calle cada sabado.", img:"https://lh3.googleusercontent.com/aida-public/AB6AXuBKB6bvFK81QW4hkxdjQLGB28wEKkgvixZpSmMlH9XTnVwho5as4GGf-UiH9Tsu0C7i5QRteORlxUXRLraYDHGmxKAa0yNMwZLKJYIPoNeogh6cY6H_vz6s46OjyGSZpmGdzsZneKpGiRwLZeWNCRtAcd1gCYTr7TwEKKUgv_DbGPhjoD7ADZTozMKxrPCHJHXafTaCzpSQqr3qxm9ZmOoKookQ5mEnzJAXnia7i4CDcg9KDTKsM2FW6Jc_ug73jTINX3Psc83fxA", wa:"56912345680" },
  { nombre:"Hogar Nueva Esperanza", pct:15, meta:"$1.000.000", recaudado:"$150.000 CLP", badge:"Nueva", badgeCls:"bg-tertiary/80 text-white", desc:"Refugio para mujeres victimas de violencia. Necesitamos ropa de cama y articulos de aseo.", img:"https://lh3.googleusercontent.com/aida-public/AB6AXuDodinGvCLLlt3duUBkISJo5qUlevav95EUO4CmE8b6q85M7mvxsp6oRpj7Dff2aWZvZeVeh37mcxmMLBWEF_0sbQZ9mWGXRnQtOb8QyAmaC0hcHaxbwlNDeQEWXal8XDNkiGQdc5XXWa51RBJoG0NueBm0soy7kGf1D3yFrlM8H_gjaOeconpnslMaAr520zWq2nT9CjlCvnvEW4g1uFAPKKsRm09SJLEr9tqILudy6v_ejJlLJecnSB2xQ5NA1IeEZvK-b5J3Hg", wa:"56912345681" },
  { nombre:"Operacion de Don Jose", pct:35, meta:"$4.000.000", recaudado:"$1.400.000 CLP", badge:"Urgente", badgeCls:"bg-[#25D366]/90 text-white", desc:"Don Jose (72) necesita una cirugia de cadera urgente. La lista de espera es de 2 anos.", img:"https://lh3.googleusercontent.com/aida-public/AB6AXuA-Skag_e4_UrpWgcw13sL_8362AySFu0FSX894TWT_Xi3w7k3OjazQ5XaJ1519E98yupjrjk-RPN8besGo36tEsfqQd05Oe4cTzNBZxqdY24v1NRY9Qhnx2cxDwSEpcsegFQke0Hheh2ob5og7GwQZKVNpkQbBieoBL0XcQ3HgWwl57MAyUYleQoj_UeUNtEAIlT8qr5woxo7vPMAu0Uv170KnWp1tbqjvLzwsZyUU2ppUQUJoSe8C9p9qPJ6OyHrryiFD2MbHsQ", wa:"56912345682" },
  { nombre:"Brigada de Salud Rural", pct:70, meta:"$1.000.000", recaudado:"$700.000 CLP", badge:"Activa", badgeCls:"bg-[#25D366]/90 text-white", desc:"Llevamos atencion medica a comunidades rurales. Necesitamos insumos para 3 operativos mensuales.", img:"https://lh3.googleusercontent.com/aida-public/AB6AXuC50i1hU8ehB6KpmfqaZ4lupQ4itGN0r7Ub1tyn6Fj0LBjWxSTCAlujxms-ZIShOg1pMvDCMu3fwLu1tsJruyzP633oOz9JxmuqdHlgnDqLHy9MMw-cwpda90m4v4GDcQAcHq-eY1cTKJ5pgOu_LPpLEje8kl6mgIGtjOFJ3LbMAWaYmoyKO8G7l7HDJfMweqILkC4mrGMs1sOPGS2T-rVRmYnIZZhPMt_lYkWgDrNU0CRI6FTqFoyAc_OwaZnVqbY_iM1XSo8QDg", wa:"56912345683" }
]

export default function Causas() {
  const { showToast, openModal } = useApp()

  function openWhatsApp(num, msg) {
    window.open('https://wa.me/' + num + '?text=' + encodeURIComponent(msg), '_blank')
  }

  return (
    <div className="pt-24">
      <main className="pt-8 pb-section-padding px-margin-mobile md:px-margin-desktop max-w-container-max mx-auto w-full">
        <section className="mb-stack-lg">
          <div className="flex items-center gap-3 mb-4">
            <span className="material-symbols-outlined text-secondary text-4xl" style={{fontVariationSettings:"'FILL' 1"}}>volunteer_activism</span>
            <h1 className="font-display text-display text-primary">Causas Beneficas</h1>
          </div>
          <p className="font-body-lg text-on-surface-variant max-w-2xl">Apoya las causas que transforman vidas en Temuco. Refugios, tratamientos medicos, emergencias familiares y mas.</p>
        </section>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-gutter mb-stack-lg">
          {[{icon:'pets',val:'12',label:'Refugios Activos'},{icon:'local_hospital',val:'8',label:'Tratamientos en Curso'},{icon:'groups',val:'3.2k',label:'Donantes'},{icon:'payments',val:'$18.5M',label:'Recaudado (CLP)'}].map((s,i) => (
            <div key={i} className="p-6 rounded-2xl bg-surface-container-lowest border border-outline-variant/20 text-center shadow-low"><span className="material-symbols-outlined text-secondary text-[32px] mb-2">{s.icon}</span><div className="font-bold text-headline-md text-primary">{s.val}</div><div className="text-body-sm text-on-surface-variant">{s.label}</div></div>
          ))}
        </div>
        <div className="p-stack-lg rounded-[32px] bg-primary text-on-primary flex flex-col md:flex-row items-center gap-stack-lg mb-stack-lg relative overflow-hidden">
          <div className="absolute inset-0 opacity-10"></div>
          <div className="relative z-10 flex-1"><h2 className="font-display text-headline-lg mb-stack-sm">Tienes una causa que compartir?</h2><p className="font-body-lg text-primary-fixed-dim">Publica tu causa benefica y conecta con personas dispuestas a ayudar.</p></div>
          <div className="relative z-10"><button onClick={() => openModal('causa')} className="bg-secondary-container text-on-secondary-container px-stack-lg py-stack-sm rounded-xl font-button shadow-lg hover:scale-105 transition-all flex items-center gap-2"><span className="material-symbols-outlined">add_circle</span>Publicar Causa</button></div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-gutter">
          {causasData.map((c, i) => (
            <div key={i} className="group bg-surface-container-lowest rounded-[24px] overflow-hidden shadow-low premium-shadow-hover transition-all duration-300 flex flex-col">
              <div className="relative aspect-[16/9] overflow-hidden">
                <img className="object-cover w-full h-full group-hover:scale-105 transition-transform duration-500" src={c.img} alt={c.nombre}/>
                <span className={`absolute top-4 left-4 ${c.badgeCls} backdrop-blur-md px-3 py-1 rounded-full text-label-md font-bold`}>{c.badge}</span>
              </div>
              <div className="p-stack-md flex flex-col flex-grow">
                <div className="flex justify-between items-start mb-2"><h3 className="font-display text-headline-md text-on-surface">{c.nombre}</h3><span className="text-body-sm font-bold text-secondary">{c.pct}%</span></div>
                <p className="text-body-sm text-on-surface-variant mb-3 line-clamp-2">{c.desc}</p>
                <div className="w-full bg-surface-container rounded-full h-2 mb-3"><div className="bg-secondary h-2 rounded-full" style={{width:c.pct+'%'}}></div></div>
                <div className="flex justify-between text-body-sm text-on-surface-variant mb-stack-sm"><span>{c.recaudado}</span><span>Meta: {c.meta}</span></div>
                <div className="mt-auto flex gap-2">
                  <button onClick={() => showToast('Gracias por donar!')} className="flex-1 py-stack-sm bg-secondary text-on-secondary rounded-xl font-button hover:bg-primary transition-all">Donar</button>
                  <button onClick={() => openWhatsApp(c.wa, 'Hola, quiero ayudar con esta causa')} className="w-12 h-12 flex items-center justify-center rounded-xl bg-[#25D366] text-white hover:opacity-90 transition-opacity"><span className="material-symbols-outlined" style={{fontVariationSettings:"'FILL' 1"}}>chat</span></button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </main>
    </div>
  )
}
