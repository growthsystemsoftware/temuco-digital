import { Link } from 'react-router-dom'
import { useApp } from '../context/AppContext'

export default function Noticia() {
  const { showToast } = useApp()
  function sharePage(platform) {
    const url = window.location.href
    if (platform === 'copy') { navigator.clipboard.writeText(url).then(() => showToast('Enlace copiado!')).catch(() => showToast('Error al copiar')) }
    else if (platform === 'twitter') window.open('https://twitter.com/intent/tweet?text=' + encodeURIComponent('Temuco Digital - ') + encodeURIComponent(url), '_blank')
    else if (platform === 'linkedin') window.open('https://www.linkedin.com/sharing/share-offsite/?url=' + encodeURIComponent(url), '_blank')
  }

  function subscribeNewsletter(e) {
    const email = document.getElementById('newsletter-email').value
    if (email && email.includes('@')) { showToast('Suscripcion exitosa! Bienvenido a Morning Digest.') }
    else { showToast('Por favor ingresa un email valido.') }
  }

  return (
    <div className="pt-24">
      <main className="pt-8 pb-section-padding">
        <div className="max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop mb-stack-md">
          <div className="flex items-center gap-2 text-on-surface-variant font-label-md text-label-md">
            <Link to="/" className="hover:text-primary cursor-pointer transition-colors">Home</Link>
            <span className="material-symbols-outlined text-[14px]">chevron_right</span>
            <span className="hover:text-primary cursor-pointer transition-colors">News</span>
            <span className="material-symbols-outlined text-[14px]">chevron_right</span>
            <span className="text-primary font-bold">Local Development</span>
          </div>
        </div>
        <div className="max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop grid grid-cols-1 lg:grid-cols-12 gap-12">
          <article className="lg:col-span-8">
            <header className="mb-stack-lg">
              <h1 className="font-display text-headline-lg-mobile md:text-display text-primary leading-tight mb-stack-md">La Transformacion Tecnologica de la Region de la Araucania</h1>
              <div className="flex flex-wrap items-center gap-stack-md py-stack-sm border-y border-outline-variant/20">
                <div className="flex items-center gap-2"><div className="w-10 h-10 rounded-full bg-surface-container overflow-hidden"><img className="w-full h-full object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBH2MblH7rj-lMFqBmQ3EF4GuSk330reO86WUEfwpLCjQP38_v_FnbvOZgSnQaobyDLb5_aZ6HO9UHaBTL2qRtRaJ6nUNccoEWOmGl3MqklhshUQrWZ1e5v1vRJAF8_qHo90gQAHNkrSBjF9y3E2NABQMMnStnSskulJVH8YqzCkbCPH-VEJo5jd0IyzR5buJsXzPhB3qkfmdOuYzynv_Z10nMyAg73FGAHZUOqEQekQo513Qn2O0nuFYlTL6WUk3B1nK11wzZXIQ"/></div><div><p className="font-label-md text-label-md text-on-surface font-bold">Sofia Henriquez</p><p className="text-body-sm text-on-surface-variant">Editorial Lead</p></div></div>
                <div className="h-6 w-px bg-outline-variant/30 hidden md:block"></div>
                <div className="flex items-center gap-2 text-on-surface-variant font-label-md text-label-md"><span className="material-symbols-outlined text-[18px]">calendar_today</span><span>Octubre 24, 2024</span></div>
                <div className="h-6 w-px bg-outline-variant/30 hidden md:block"></div>
                <div className="flex items-center gap-2 text-on-surface-variant font-label-md text-label-md"><span className="material-symbols-outlined text-[18px]">schedule</span><span>6 min lectura</span></div>
              </div>
            </header>
            <figure className="mb-stack-lg">
              <div className="rounded-xl overflow-hidden shadow-md"><img className="w-full aspect-video object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAAWS3sS5y7UVhm2wjPEBjq71idmkGWdGcDTIUa7iHE1ZNWZMG7gdDF8d8bDpKwx-ow1Jm1viRevw3S0aKooT1ahp5DxidZ6qModth6eKsIgMW7w99wT1n1CIWoauuyDQXpZkmmAROr6UZXva1vn9EVKheOPmWQW07OLFb-mf5CVtaPt-gN0AoQUArsihcCZ3DWZ1giGimMY6XImBsXOc2ayWtR18_fNki5xxbMMTCN_ZW-lGDIvt0izMp7CZowlu_vTsGK9ic0mQ"/></div>
              <figcaption className="mt-4 text-center text-body-sm text-on-surface-variant italic">La modernizacion urbana de Temuco marca un hito en el desarrollo digital del sur de Chile.</figcaption>
            </figure>
            <div className="reading-column">
              <div className="space-y-stack-md text-body-lg font-body-lg text-on-background leading-relaxed">
                <p>En el corazon de la Region de la Araucania, una revolucion silenciosa esta tomando forma. Lo que antes era exclusivamente un polo agricola y forestal, se esta transformando rapidamente en un ecosistema digital vibrante que atrae talento de todo el pais.</p>
                <p>Los ultimos indicadores del Ministerio de Ciencia y Tecnologia muestran un incremento del 45% en la creacion de startups de base tecnologica en Temuco durante el ultimo bienio.</p>
                <blockquote className="my-stack-lg px-gutter py-stack-md border-l-4 border-secondary bg-surface-container-low rounded-r-xl"><p className="font-display text-headline-md italic text-primary leading-snug">"La Araucania ya no es solo tierra y tradicion; hoy es un codigo fuente que se escribe desde el sur para el mundo entero."</p><cite className="block mt-stack-sm font-label-md text-label-md text-secondary-fixed-variant not-italic font-bold">— Roberto Smith, Director de Innovacion Regional</cite></blockquote>
                <h2 className="font-display text-headline-md text-primary mt-stack-lg mb-stack-sm">El auge del Marketplace Digital</h2>
                <p>Uno de los pilares de esta transformacion ha sido la digitalizacion del comercio local. Plataformas como Temuco Digital han permitido que artesanos y productores locales accedan a mercados globales.</p>
                <div className="grid grid-cols-2 gap-gutter my-stack-lg">
                  <div className="rounded-xl overflow-hidden shadow-sm aspect-square bg-surface-container"><img className="w-full h-full object-cover hover:scale-105 transition-transform duration-500" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBYCki5vO5WjJFA2PCkPRIvM2sUGdTbuuhFX_oZbe1ddrAfuv3g_5QFCRRalN0gM-cevtFcNAniUqdieOCk7Q-hClkvou5IDNjuaB4ss2xwlNyf2SUmm07puc_wBb7ckyX0RrX0sloesxTZfSTNFwjJoaYw1cxM2ZkJvqV57QegPhscesbw-pn4ebrn6ehijZ8TGuSNhchTBcoy9kuNusk_az6spRuhRlUigV6794czsiK_U-YAZiHAFOtdvHRUEQ7gaJJL3Z9sEQ"/></div>
                  <div className="rounded-xl overflow-hidden shadow-sm aspect-square bg-surface-container"><img className="w-full h-full object-cover hover:scale-105 transition-transform duration-500" src="https://lh3.googleusercontent.com/aida-public/AB6AXuALdFeXwz6HKOkRRBZM2dqmTnpTP0xZTCx7FTGlsZ8Qya7Griiwb-BAbUVwnd1vFXrl6jml-DuLTickZvA3Lv0eY5YMMgzVegNNgM8OUfikdviebCi67K_gMaZZ_QTWWINBHeO4ALHun7TFZJqUQ-_PStt7bitVN9ohQNbDZDcEf5ve3YBZvEmha7QMcJ6B_56gcO_xzLjbiFlthgwB35XNhpHWAUJZuYj97EVZyIHr315tbISsB9EeTk-QJeuBv7b4b0h95KIF1Q"/></div>
                </div>
                <p>Sin embargo, los desafios persisten. La brecha de conectividad en zonas rurales sigue siendo la principal barrera.</p>
                <div className="p-gutter bg-secondary-fixed/30 rounded-xl mt-stack-lg flex items-start gap-stack-md border border-secondary-fixed"><span className="material-symbols-outlined text-secondary scale-125 pt-1" style={{fontVariationSettings:"'FILL' 1"}}>info</span><div><h4 className="font-display text-label-md font-bold text-on-secondary-fixed-variant mb-1">Nota del Editor</h4><p className="text-body-sm text-on-secondary-fixed-variant opacity-80">Esta es la primera parte de nuestra serie especial "Futuro Araucania", donde exploramos los cambios sociodemograficos impulsados por la tecnologia.</p></div></div>
              </div>
              <div className="mt-stack-lg pt-stack-md border-t border-outline-variant/30 flex flex-wrap gap-2">
                {['Tecnologia','Desarrollo Regional','Temuco','Startups'].map(tag => (
                  <Link key={tag} to="/" className="px-4 py-1.5 bg-surface-variant text-on-surface-variant rounded-full text-body-sm font-medium hover:bg-secondary-fixed hover:text-secondary transition-colors cursor-pointer">{tag}</Link>
                ))}
              </div>
              <div className="mt-stack-lg flex items-center justify-between p-stack-md bg-surface-container-highest/30 rounded-xl">
                <span className="font-label-md text-label-md font-bold text-on-surface">Te gusto este articulo?</span>
                <div className="flex gap-stack-sm">
                  <button onClick={() => sharePage('twitter')} className="w-10 h-10 rounded-full flex items-center justify-center bg-white shadow-sm hover:text-secondary transition-all"><svg className="w-5 h-5 fill-current" viewBox="0 0 24 24"><path d="M24 4.557c-.883.392-1.832.656-2.828.775 1.017-.609 1.798-1.574 2.165-2.724-.951.564-2.005.974-3.127 1.195-.897-.957-2.178-1.555-3.594-1.555-3.179 0-5.515 2.966-4.797 6.045-4.091-.205-7.719-2.165-10.148-5.144-1.29 2.213-.669 5.108 1.523 6.574-.806-.026-1.566-.247-2.229-.616-.054 2.281 1.581 4.415 3.949 4.89-.693.188-1.452.232-2.224.084.626 1.956 2.444 3.379 4.6 3.419-2.07 1.623-4.678 2.348-7.29 2.04 2.179 1.397 4.768 2.212 7.548 2.212 9.142 0 14.307-7.721 13.995-14.646.962-.695 1.797-1.562 2.457-2.549z"/></svg></button>
                  <button onClick={() => sharePage('linkedin')} className="w-10 h-10 rounded-full flex items-center justify-center bg-white shadow-sm hover:text-secondary transition-all"><svg className="w-5 h-5 fill-current" viewBox="0 0 24 24"><path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.761 0 5-2.239 5-5v-14c0-2.761-2.239-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/></svg></button>
                  <button onClick={() => sharePage('copy')} className="w-10 h-10 rounded-full flex items-center justify-center bg-white shadow-sm hover:text-secondary transition-all"><span className="material-symbols-outlined text-[20px]">link</span></button>
                </div>
              </div>
            </div>
          </article>
          <aside className="lg:col-span-4 space-y-stack-lg">
            <div className="p-gutter bg-surface-container-lowest rounded-xl shadow-sm border border-outline-variant/10"><h3 className="font-display text-label-md font-bold text-primary mb-stack-sm">Buscar Noticias</h3><div className="relative"><input className="w-full bg-surface-container-low border-none rounded-xl py-3 pl-10 pr-4 focus:ring-2 focus:ring-secondary/20 transition-all" placeholder="Topics, keywords..." type="text"/><span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-on-surface-variant">search</span></div></div>
            <div className="space-y-stack-md">
              <div className="flex items-center justify-between"><h3 className="font-display text-headline-md text-primary">Ultimas Noticias</h3><Link to="/" className="text-body-sm font-bold text-secondary hover:underline">Ver todas</Link></div>
              {[{title:'Electromovilidad llega a los barrios perifericos de Temuco', time:'Hace 2 horas', img:'https://lh3.googleusercontent.com/aida-public/AB6AXuDpaG16NWf8AyqjZVb8fDzY6gp4lDEJHGmuhuzWCeCW6pMkm6qdfhijiV_3cbiSF-jd0sMDbtuDA8_3Moy3Fij9k_MkuFY36U7fHB3X3m8jkpVbj5XdrYcrtn9jH0fT8pQfhJP5pFmjKtBGYgd0m_hQUz0h_mX0WauNWoZAJTBkIr13wM_D3uwLhSbd5KVebgisozcaV4u2_7LX8lImWMHStthI0RROGjut7fHsFKXlUGjZca97SwNAPF0-CGu3omtAw9M2WTCDNw'},{title:'Feria Pinto se digitaliza: Nuevos pagos con QR', time:'Hace 5 horas', img:'https://lh3.googleusercontent.com/aida-public/AB6AXuDodinGvCLLlt3duUBkISJo5qUlevav95EUO4CmE8b6q85M7mvxsp6oRpj7Dff2aWZvZeVeh37mcxmMLBWEF_0sbQZ9mWGXRnQtOb8QyAmaC0hcHaxbwlNDeQEWXal8XDNkiGQdc5XXWa51RBJoG0NueBm0soy7kGf1D3yFrlM8H_gjaOeconpnslMaAr520zWq2nT9CjlCvnvEW4g1uFAPKKsRm09SJLEr9tqILudy6v_ejJlLJecnSB2xQ5NA1IeEZvK-b5J3Hg'},{title:'Nuevo Centro de Innovacion abrira sus puertas en Labranza', time:'Ayer', img:'https://lh3.googleusercontent.com/aida-public/AB6AXuA-Skag_e4_UrpWgcw13sL_8362AySFu0FSX894TWT_Xi3w7k3OjazQ5XaJ1519E98yupjrjk-RPN8besGo36tEsfqQd05Oe4cTzNBZxqdY24v1NRY9Qhnx2cxDwSEpcsegFQke0Hheh2ob5og7GwQZKVNpkQbBieoBL0XcQ3HgWwl57MAyUYleQoj_UeUNtEAIlT8qr5woxo7vPMAu0Uv170KnWp1tbqjvLzwsZyUU2ppUQUJoSe8C9p9qPJ6OyHrryiFD2MbHsQ'}].map((item,i) => (
                <Link key={i} to="/noticia" className="group block p-stack-sm hover:bg-surface-container-low rounded-xl transition-all"><div className="flex gap-4"><div className="w-20 h-20 rounded-lg overflow-hidden flex-shrink-0 bg-surface-container"><img className="w-full h-full object-cover group-hover:scale-110 transition-transform" src={item.img}/></div><div><h4 className="font-display text-body-md font-bold text-on-surface group-hover:text-secondary leading-tight line-clamp-2">{item.title}</h4><p className="text-body-sm text-on-surface-variant mt-1">{item.time}</p></div></div></Link>
              ))}
            </div>
            <div className="p-gutter bg-secondary-fixed/20 rounded-xl border border-secondary-fixed shadow-sm">
              <span className="material-symbols-outlined text-secondary mb-2" style={{fontVariationSettings:"'FILL' 1"}}>mail</span>
              <h3 className="font-display text-headline-md text-primary mb-2">Morning Digest</h3>
              <p className="text-body-sm text-on-surface-variant mb-stack-md">Recibe las noticias mas importantes de la manana directamente en tu correo.</p>
              <div className="space-y-stack-sm"><input id="newsletter-email" className="w-full bg-white border-outline-variant/30 rounded-xl py-2.5 px-4 text-body-sm focus:ring-2 focus:ring-secondary/20 transition-all" placeholder="tu@email.com" type="email"/><button onClick={subscribeNewsletter} className="w-full bg-secondary text-on-secondary py-2.5 rounded-xl font-button text-button hover:bg-primary transition-colors">Suscribirme</button></div>
            </div>
          </aside>
        </div>
      </main>
    </div>
  )
}
