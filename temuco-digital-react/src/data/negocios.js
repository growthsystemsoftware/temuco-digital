export const negocios = [
  {
    id:1, nombre:"Cafe Central Temuco", estrellas:4.9, cat:"gastronomia", badge:"Novedad",
    desc:"Especialistas en granos de origen y reposteria artesanal. El mejor ambiente para trabajar o compartir en el centro.",
    ubicacion:"Prat 450, Temuco", icono:"location_on",
    img:"https://lh3.googleusercontent.com/aida-public/AB6AXuDFcmsM5JQ1MhhqfzW0B67FRsuwie79HYR-7axrasjrzOgHCApsrBFqnFL9Uasc8L_syNYrcLmtx-LIhBkSoY8WhUNmevdnCgtRPd0PpVkaSYjvVY_mVbcxVvz7lm2iwXHjCP_EqD_GPI9idnEVMVuiIbndNq8azMzF-RllUlsapmZu4NyvXI7n-H7sp2iu79lqgJMnxIruElKR8DjDVC7r_Yp5zkSakfRnzsWifI83TiD4P-v4p6WTExMULvmvXsUV88RzEQ1Wsg",
    whatsapp:"56912345678", badgeCls:"bg-white/90 text-primary",
    about:"Cafe Central Temuco es el punto de encuentro favorito de los temucanos. Con mas de 10 anos de trayectoria, nos especializamos en cafe de especialidad tostado en casa y reposteria artesanal elaborada diariamente con ingredientes locales.",
    especialidades:[
      {icon:"coffee",title:"Cafe de Especialidad",desc:"Granos seleccionados de origen, tostado artesanal en casa."},
      {icon:"bakery_dining",title:"Pasteleria Artesanal",desc:"Postres y pasteles frescos elaborados diariamente."},
      {icon:"wifi",title:"Coworking Space",desc:"Internet de alta velocidad, ideal para trabajar o estudiar."},
      {icon:"celebration",title:"Eventos Privados",desc:"Reserva nuestro espacio para reuniones y celebraciones."}
    ],
    precios:[
      {servicio:"Cafe + Pastel",precio:"$5.500 CLP"},
      {servicio:"Desayuno Completo",precio:"$8.900 CLP"},
      {servicio:"Almuerzo Ejecutivo",precio:"$12.000 CLP"}
    ],
    horario:{lv:"08:00 - 21:00", s:"09:00 - 20:00", d:"Cerrado"},
    telefono:"+56 45 234 5601",
    galeria:[
      "https://lh3.googleusercontent.com/aida-public/AB6AXuDFcmsM5JQ1MhhqfzW0B67FRsuwie79HYR-7axrasjrzOgHCApsrBFqnFL9Uasc8L_syNYrcLmtx-LIhBkSoY8WhUNmevdnCgtRPd0PpVkaSYjvVY_mVbcxVvz7lm2iwXHjCP_EqD_GPI9idnEVMVuiIbndNq8azMzF-RllUlsapmZu4NyvXI7n-H7sp2iu79lqgJMnxIruElKR8DjDVC7r_Yp5zkSakfRnzsWifI83TiD4P-v4p6WTExMULvmvXsUV88RzEQ1Wsg",
      "https://lh3.googleusercontent.com/aida-public/AB6AXuCmPE285ifMK67NohMQfu9UFePDcFvxpAuvrsJ0NQ_ET2S5cU7PD7Qq2Pelq0hyOA4iqBzv0_HNU9IPOUKKNm7ZM0Jw5HtHZ7UPp-RjuYlQ944UVO1kq1Nu7O7s9-pOXGcKkNFqmjKJDesRgbIzxJISn1vabRppYsmgNisvmjDr1xBefflSEVYkorMVcAH7ZqFJqaTrSjI6L2pBWCVGLQabpDfxKBGv3DJRqxuohs_HhVVyaIDuCtCXjVo2v3Jxn3L5u2D5mOsd5Q"
    ],
    stats:[{icon:"coffee",val:"10+",label:"Anos"},{icon:"star",val:"4.9",label:"Rating"},{icon:"groups",val:"5k+",label:"Clientes/mes"},{icon:"verified",val:"100%",label:"Calidad"}]
  },
  {
    id:2, nombre:"Tejidos del Sur", estrellas:4.8, cat:"artesania", badge:"",
    desc:"Artesania textil con identidad local. Ponchos, mantas y accesorios hechos 100% a mano con lana natural.",
    ubicacion:"Mercado Municipal, Local 12", icono:"storefront",
    img:"https://lh3.googleusercontent.com/aida-public/AB6AXuAHohdScm5VcUGfMiMQBzMxXpCg-LqLYRIjURxHOotBRebKfM6X4ZgSxPgwf82udu0BuyPFvumBjyfZ49n1d9L_EiM51i-bpl0VNtiiWF2u16OXPT0EmjTUuaIbpgde7VclzcyEmJB2JOV5gsSHzHWXupCp-Yk8gNy-kSBqi_2PwHArTjNMeloMUh6EC5o1QDEn7V2KoS1liq8CIgkQyXv_KopAxZ-DVFbuIWhn8auW2Gs8tLLTh3TW4mvc3p6K97wuTyjj2mNVQA",
    whatsapp:"56912345679", badgeCls:"",
    about:"Tejidos del Sur es un taller familiar que preserva las tecnicas ancestrales del telar mapuche. Cada pieza es unica, tejida a mano con lana natural de oveja, alpaca y llama, utilizando tintes naturales extraidos de plantas de la region.",
    especialidades:[
      {icon:"checkroom",title:"Textil Tradicional",desc:"Ponchos, mantas y frazadas con disenos mapuches autenticos."},
      {icon:"spa",title:"Lana Natural",desc:"Lana 100% pura de oveja y alpaca, tintes naturales."},
      {icon:"volunteer_activism",title:"Comercio Justo",desc:"Trabajamos directamente con comunidades artesanas locales."},
      {icon:"local_shipping",title:"Envios",desc:"Despachamos a todo Chile y el extranjero."}
    ],
    precios:[
      {servicio:"Poncho Artesanal",precio:"$45.000 CLP"},
      {servicio:"Manta de Lana",precio:"$35.000 CLP"},
      {servicio:"Accesorios (bufandas, gorros)",precio:"$15.000 CLP"}
    ],
    horario:{lv:"09:00 - 18:00", s:"10:00 - 16:00", d:"Cerrado"},
    telefono:"+56 45 234 5602",
    galeria:[
      "https://lh3.googleusercontent.com/aida-public/AB6AXuAHohdScm5VcUGfMiMQBzMxXpCg-LqLYRIjURxHOotBRebKfM6X4ZgSxPgwf82udu0BuyPFvumBjyfZ49n1d9L_EiM51i-bpl0VNtiiWF2u16OXPT0EmjTUuaIbpgde7VclzcyEmJB2JOV5gsSHzHWXupCp-Yk8gNy-kSBqi_2PwHArTjNMeloMUh6EC5o1QDEn7V2KoS1liq8CIgkQyXv_KopAxZ-DVFbuIWhn8auW2Gs8tLLTh3TW4mvc3p6K97wuTyjj2mNVQA",
      "https://lh3.googleusercontent.com/aida-public/AB6AXuALdFeXwz6HKOkRRBZM2dqmTnpTP0xZTCx7FTGlsZ8Qya7Griiwb-BAbUVwnd1vFXrl6jml-DuLTickZvA3Lv0eY5YMMgzVegNNgM8OUfikdviebCi67K_gMaZZ_QTWWINBHeO4ALHun7TFZJqUQ-_PStt7bitVN9ohQNbDZDcEf5ve3YBZvEmha7QMcJ6B_56gcO_xzLjbiFlthgwB35XNhpHWAUJZuYj97EVZyIHr315tbISsB9EeTk-QJeuBv7b4b0h95KIF1Q"
    ],
    stats:[{icon:"handshake",val:"50+",label:"Artesanas"},{icon:"star",val:"4.8",label:"Rating"},{icon:"public",val:"20+",label:"Paises"},{icon:"verified",val:"100%",label:"Hecho a mano"}]
  },
  {
    id:3, nombre:"Taller Muebles Nativos", estrellas:5.0, cat:"decoracion", badge:"Premium",
    desc:"Muebles de autor fabricados con maderas nativas certificadas. Diseno contemporaneo para hogares modernos.",
    ubicacion:"Envios a todo Chile", icono:"local_shipping",
    img:"https://lh3.googleusercontent.com/aida-public/AB6AXuDVSLkgLHLwCymEJsSjiQBdX2okQbZgFJjoMYwPX3uakvoDOPor5MbKVmLmQFkxf33WE14kqX0kVJBJuV11LbCC5JA4RE8kS6VlMb9gSjmkP1Apozfliob-OhGDvVSAtKrf8295YzfbnwzLjY7Oi2kSI1MpQoDCvb7cAfsd0F-nhPSE9S_SCo8Dt97-60lFoSc2QimvEz0S1x74z3SYRVbsPHS0oHTyV39liei05dhC68eC8o-sGh5zPau0649GLzdMfbSaegppcw",
    whatsapp:"56912345680", badgeCls:"bg-tertiary text-on-tertiary",
    about:"Taller Muebles Nativos crea piezas unicas de mobiliario utilizando exclusivamente maderas nativas chilenas certificadas por CONAF. Cada mueble es disenado y fabricado a mano por nuestro equipo de carpinteros y disenadores, combinando tecnicas tradicionales con un estilo contemporaneo.",
    especialidades:[
      {icon:"chair",title:"Mobiliario de Autor",desc:"Mesas, sillas y muebles disenados a medida para tu hogar."},
      {icon:"park",title:"Madera Nativa Certificada",desc:"Roble, rauli, lingue y otras maderas chilenas sustentables."},
      {icon:"design_services",title:"Diseno Personalizado",desc:"Trabajamos contigo para crear la pieza perfecta."},
      {icon:"local_shipping",title:"Envio Nacional",desc:"Entregamos en todo Chile con seguro incluido."}
    ],
    precios:[
      {servicio:"Mesa de Centro",precio:"$180.000 CLP"},
      {servicio:"Comedor Completo (6 puestos)",precio:"$850.000 CLP"},
      {servicio:"Diseno a Medida",precio:"Desde $100.000 CLP"}
    ],
    horario:{lv:"10:00 - 19:00", s:"10:00 - 14:00", d:"Cerrado"},
    telefono:"+56 45 234 5603",
    galeria:[
      "https://lh3.googleusercontent.com/aida-public/AB6AXuDVSLkgLHLwCymEJsSjiQBdX2okQbZgFJjoMYwPX3uakvoDOPor5MbKVmLmQFkxf33WE14kqX0kVJBJuV11LbCC5JA4RE8kS6VlMb9gSjmkP1Apozfliob-OhGDvVSAtKrf8295YzfbnwzLjY7Oi2kSI1MpQoDCvb7cAfsd0F-nhPSE9S_SCo8Dt97-60lFoSc2QimvEz0S1x74z3SYRVbsPHS0oHTyV39liei05dhC68eC8o-sGh5zPau0649GLzdMfbSaegppcw",
      "https://lh3.googleusercontent.com/aida-public/AB6AXuCmPE285ifMK67NohMQfu9UFePDcFvxpAuvrsJ0NQ_ET2S5cU7PD7Qq2Pelq0hyOA4iqBzv0_HNU9IPOUKKNm7ZM0Jw5HtHZ7UPp-RjuYlQ944UVO1kq1Nu7O7s9-pOXGcKkNFqmjKJDesRgbIzxJISn1vabRppYsmgNisvmjDr1xBefflSEVYkorMVcAH7ZqFJqaTrSjI6L2pBWCVGLQabpDfxKBGv3DJRqxuohs_HhVVyaIDuCtCXjVo2v3Jxn3L5u2D5mOsd5Q"
    ],
    stats:[{icon:"handyman",val:"15+",label:"Expertos"},{icon:"emoji_events",val:"5",label:"Premios"},{icon:"forest",val:"100%",label:"Sustentable"},{icon:"verified",val:"5.0",label:"Rating"}]
  },
  {
    id:4, nombre:"Restobar Raices", estrellas:4.7, cat:"gastronomia", badge:"",
    desc:"Fusion de sabores locales y tecnicas internacionales. Cocteleria de autor y la mejor vista de la ciudad.",
    ubicacion:"Av. Alemania 01120", icono:"restaurant_menu",
    img:"https://lh3.googleusercontent.com/aida-public/AB6AXuC50i1hU8ehB6KpmfqaZ4lupQ4itGN0r7Ub1tyn6Fj0LBjWxSTCAlujxms-ZIShOg1pMvDCMu3fwLu1tsJruyzP633oOz9JxmuqdHlgnDqLHy9MMw-cwpda90m4v4GDcQAcHq-eY1cTKJ5pgOu_LPpLEje8kl6mgIGtjOFJ3LbMAWaYmoyKO8G7l7HDJfMweqILkC4mrGMs1sOPGS2T-rVRmYnIZZhPMt_lYkWgDrNU0CRI6FTqFoyAc_OwaZnVqbY_iM1XSo8QDg",
    whatsapp:"56912345681", badgeCls:"",
    about:"Restobar Raices nace de la pasion por los sabores del sur de Chile, fusionados con tecnicas culinarias internacionales. Nuestro chef, formado en Europa y con raices mapuches, crea platos que cuentan historias. Disfruta de nuestra cocteleria de autor con la mejor vista panoramica de Temuco.",
    especialidades:[
      {icon:"restaurant",title:"Cocina de Autor",desc:"Fusion de ingredientes locales con tecnicas internacionales."},
      {icon:"local_bar",title:"Cocteleria Premium",desc:"Cocteles de autor con destilados y hierbas del sur."},
      {icon:"panorama",title:"Vista Panoramica",desc:"Terraza con la mejor vista de la ciudad."},
      {icon:"music_note",title:"Musica en Vivo",desc:"Jazz y folclor en vivo los fines de semana."}
    ],
    precios:[
      {servicio:"Menu Ejecutivo",precio:"$15.000 CLP"},
      {servicio:"Cena Completa (por persona)",precio:"$28.000 CLP"},
      {servicio:"Coctel de Autor",precio:"$7.500 CLP"}
    ],
    horario:{lv:"12:00 - 00:00", s:"12:00 - 02:00", d:"12:00 - 22:00"},
    telefono:"+56 45 234 5604",
    galeria:[
      "https://lh3.googleusercontent.com/aida-public/AB6AXuC50i1hU8ehB6KpmfqaZ4lupQ4itGN0r7Ub1tyn6Fj0LBjWxSTCAlujxms-ZIShOg1pMvDCMu3fwLu1tsJruyzP633oOz9JxmuqdHlgnDqLHy9MMw-cwpda90m4v4GDcQAcHq-eY1cTKJ5pgOu_LPpLEje8kl6mgIGtjOFJ3LbMAWaYmoyKO8G7l7HDJfMweqILkC4mrGMs1sOPGS2T-rVRmYnIZZhPMt_lYkWgDrNU0CRI6FTqFoyAc_OwaZnVqbY_iM1XSo8QDg",
      "https://lh3.googleusercontent.com/aida-public/AB6AXuCmPE285ifMK67NohMQfu9UFePDcFvxpAuvrsJ0NQ_ET2S5cU7PD7Qq2Pelq0hyOA4iqBzv0_HNU9IPOUKKNm7ZM0Jw5HtHZ7UPp-RjuYlQ944UVO1kq1Nu7O7s9-pOXGcKkNFqmjKJDesRgbIzxJISn1vabRppYsmgNisvmjDr1xBefflSEVYkorMVcAH7ZqFJqaTrSjI6L2pBWCVGLQabpDfxKBGv3DJRqxuohs_HhVVyaIDuCtCXjVo2v3Jxn3L5u2D5mOsd5Q"
    ],
    stats:[{icon:"star",val:"4.7",label:"Rating"},{icon:"menu_book",val:"40+",label:"Platos"},{icon:"wine_bar",val:"25+",label:"Cocteles"},{icon:"groups",val:"200+",label:"Capacidad"}]
  },
  {
    id:5, nombre:"Boutique Araucania", estrellas:4.9, cat:"moda", badge:"",
    desc:"Seleccion exclusiva de disenadores regionales. Moda etica y sostenible con un toque sureno unico.",
    ubicacion:"Abierto hoy hasta 20:00", icono:"check_circle",
    img:"https://lh3.googleusercontent.com/aida-public/AB6AXuDOrzMZcXw_Y50RpcjilsUOX88AmoleYzUoY7OncJ94qia2DHMeHSZ3Xwec0CgJiXj6574Lq1hD6J5m2LIJUZ3gJAhd48HDpf9VIb912eP1xx8NbR0mc1n6YtxlwEGHUTqo7F3wjIboQfGMaEZIKOQH0eHwa2_qTiCiyzJd1Q_3iTFXgPrbiL4gumhqONcwhKtdEikUp5CtUNYGivYpZeHKRSJnK2JknZ6p1GvvFQ-lvXh0zynktZK91UnAFfNTI-W1QtTJTzEJWw",
    whatsapp:"56912345682", badgeCls:"",
    about:"Boutique Araucania es el espacio donde el diseno regional cobra vida. Curamos una seleccion exclusiva de disenadores emergentes y consagrados de La Araucania, ofreciendo moda etica, sostenible y con un fuerte sentido de identidad cultural.",
    especialidades:[
      {icon:"checkroom",title:"Diseno Regional",desc:"Colecciones exclusivas de disenadores de La Araucania."},
      {icon:"eco",title:"Moda Sostenible",desc:"Materiales organicos y procesos de bajo impacto ambiental."},
      {icon:"style",title:"Asesoria de Imagen",desc:"Te ayudamos a encontrar tu estilo personal."},
      {icon:"language",title:"Envios Internacionales",desc:"Despachamos nuestras colecciones a todo el mundo."}
    ],
    precios:[
      {servicio:"Prendas Disenador",precio:"Desde $25.000 CLP"},
      {servicio:"Accesorios",precio:"Desde $8.000 CLP"},
      {servicio:"Coleccion Cápsula",precio:"Desde $50.000 CLP"}
    ],
    horario:{lv:"10:00 - 20:00", s:"10:00 - 18:00", d:"11:00 - 15:00"},
    telefono:"+56 45 234 5605",
    galeria:[
      "https://lh3.googleusercontent.com/aida-public/AB6AXuDOrzMZcXw_Y50RpcjilsUOX88AmoleYzUoY7OncJ94qia2DHMeHSZ3Xwec0CgJiXj6574Lq1hD6J5m2LIJUZ3gJAhd48HDpf9VIb912eP1xx8NbR0mc1n6YtxlwEGHUTqo7F3wjIboQfGMaEZIKOQH0eHwa2_qTiCiyzJd1Q_3iTFXgPrbiL4gumhqONcwhKtdEikUp5CtUNYGivYpZeHKRSJnK2JknZ6p1GvvFQ-lvXh0zynktZK91UnAFfNTI-W1QtTJTzEJWw",
      "https://lh3.googleusercontent.com/aida-public/AB6AXuCmPE285ifMK67NohMQfu9UFePDcFvxpAuvrsJ0NQ_ET2S5cU7PD7Qq2Pelq0hyOA4iqBzv0_HNU9IPOUKKNm7ZM0Jw5HtHZ7UPp-RjuYlQ944UVO1kq1Nu7O7s9-pOXGcKkNFqmjKJDesRgbIzxJISn1vabRppYsmgNisvmjDr1xBefflSEVYkorMVcAH7ZqFJqaTrSjI6L2pBWCVGLQabpDfxKBGv3DJRqxuohs_HhVVyaIDuCtCXjVo2v3Jxn3L5u2D5mOsd5Q"
    ],
    stats:[{icon:"favorite",val:"20+",label:"Disenadores"},{icon:"star",val:"4.9",label:"Rating"},{icon:"earth",val:"10+",label:"Paises"},{icon:"spa",val:"100%",label:"Etico"}]
  },
  {
    id:6, nombre:"Hub Digital Temuco", estrellas:4.6, cat:"servicios", badge:"",
    desc:"Servicios de marketing digital, desarrollo web y consultoria tecnologica para potenciar tu negocio local.",
    ubicacion:"Servicios 100% Online", icono:"devices",
    img:"https://lh3.googleusercontent.com/aida-public/AB6AXuDy5FQqzCMja8exCr6YYVOp5dGWewVPuzo0qA39S4tDLQB_dLGNLfMKBtgsdxuXV2wKR2iaXYLvLUWd4l8T3vhY6EOr3ce5poV-_vBDGt4FjOhzZLcC7C47ObRyZpW6nGW5gYGhXRI9khahFLLfkUuyTHi203FfGMI3J1xCF3dzYPkVQ15RlgeNapo75HHo5ARAP-kNt7qG6D939SwCkv8G-lxBTOWxZokEIJWZwWoT-l6HdUU6BLTwCsiyKQhNeKPBsD5ydOajpA",
    whatsapp:"56912345683", badgeCls:"",
    about:"Hub Digital Temuco es la agencia lider en transformacion digital para negocios de La Araucania. Ayudamos a emprendedores y empresas a construir su presencia online, aumentar sus ventas y profesionalizar su marketing digital con estrategias a medida.",
    especialidades:[
      {icon:"code",title:"Desarrollo Web",desc:"Sitios web profesionales, e-commerce y aplicaciones a medida."},
      {icon:"campaign",title:"Marketing Digital",desc:"SEO, Google Ads, redes sociales y estrategia de contenidos."},
      {icon:"palette",title:"Diseno Grafico",desc:"Identidad de marca, logos y material corporativo."},
      {icon:"support_agent",title:"Soporte Tecnico",desc:"Mantenimiento, hosting y soporte continuo para tu negocio."}
    ],
    precios:[
      {servicio:"Pagina Web Basica",precio:"Desde $350.000 CLP"},
      {servicio:"Gestion de Redes Sociales",precio:"Desde $200.000/mes"},
      {servicio:"E-commerce Completo",precio:"Desde $1.200.000 CLP"}
    ],
    horario:{lv:"09:00 - 18:00", s:"10:00 - 13:00", d:"Cerrado"},
    telefono:"+56 45 234 5606",
    galeria:[
      "https://lh3.googleusercontent.com/aida-public/AB6AXuDy5FQqzCMja8exCr6YYVOp5dGWewVPuzo0qA39S4tDLQB_dLGNLfMKBtgsdxuXV2wKR2iaXYLvLUWd4l8T3vhY6EOr3ce5poV-_vBDGt4FjOhzZLcC7C47ObRyZpW6nGW5gYGhXRI9khahFLLfkUuyTHi203FfGMI3J1xCF3dzYPkVQ15RlgeNapo75HHo5ARAP-kNt7qG6D939SwCkv8G-lxBTOWxZokEIJWZwWoT-l6HdUU6BLTwCsiyKQhNeKPBsD5ydOajpA",
      "https://lh3.googleusercontent.com/aida-public/AB6AXuCmPE285ifMK67NohMQfu9UFePDcFvxpAuvrsJ0NQ_ET2S5cU7PD7Qq2Pelq0hyOA4iqBzv0_HNU9IPOUKKNm7ZM0Jw5HtHZ7UPp-RjuYlQ944UVO1kq1Nu7O7s9-pOXGcKkNFqmjKJDesRgbIzxJISn1vabRppYsmgNisvmjDr1xBefflSEVYkorMVcAH7ZqFJqaTrSjI6L2pBWCVGLQabpDfxKBGv3DJRqxuohs_HhVVyaIDuCtCXjVo2v3Jxn3L5u2D5mOsd5Q"
    ],
    stats:[{icon:"devices",val:"200+",label:"Proyectos"},{icon:"star",val:"4.6",label:"Rating"},{icon:"trending_up",val:"300%",label:"Crecimiento"},{icon:"public",val:"100%",label:"Online"}]
  }
];

export const categorias = ["todos","gastronomia","artesania","decoracion","moda","servicios"];
