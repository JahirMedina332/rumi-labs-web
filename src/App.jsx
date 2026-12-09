import React from 'react';

export default function App() {

  const whatsappNumber = "593987348083";
  const getWaLink = (text) =>
      `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(text)}`;

  const demos = [
    {
      title: "Clínica & Consultorio Pro",
      category: "Salud y Estética",
      description:
          "Landing page de alta conversión con agendamiento inteligente de citas, reseñas y confirmación directa a WhatsApp.",
      tag: "Demo #1",
      url: "https://demo-clinica-sandy.vercel.app"
    },
    {
      title: "Catálogo Express + Pedidos",
      category: "Comercio y Ferreterías",
      description:
          "Catálogo buscable por categorías con carrito de compras que envía el pedido formateado sin pagar comisiones.",
      tag: "Demo #2",
      url: "https://demo-catalogo-seven.vercel.app",
    },
    {
      title: "Portal Corporativo + Cotizador",
      category: "Servicios y Talleres",
      description:
          "Sitio web institucional con formulario inteligente que calcula presupuestos estimados y captura clientes.",
      tag: "Demo #3",
      url: "https://demo-cotizador-weld.vercel.app",
    },
    {
      title: "Panel de Gestión (Mini-SaaS)",
      category: "Gimnasios y Academias",
      description:
          "Sistema administrativo web para controlar clientes, membresías, vencimientos e historial operativo.",
      tag: "Demo #4",
      url: "https://demo-sistema-saas.vercel.app",
    },
  ];

  const services = [
    {
      name: "Landing Page Comercial",
      subtitle: "Ideal para captar clientes desde Google y redes",
      features: [
        "Diseño optimizado 100% para celulares",
        "Botón de WhatsApp con mensajes estratégicos",
        "Optimización básica para Google Maps y SEO local",
        "Entrega rápida con vista previa antes de lanzar",
      ],
      ctaText: "Hola Rumi Labs, me interesa una Landing Page para mi negocio",
    },
    {
      name: "Web + Catálogo o Agendamiento",
      subtitle: "Automatiza ventas y reservas sin intermediarios",
      features: [
        "Catálogo de productos/servicios autoadministrable",
        "Carrito de pedidos o agenda directa a WhatsApp",
        "Cero comisiones por venta",
        "Capacitación de uso y soporte técnico",
      ],
      ctaText: "Hola Rumi Labs, quiero cotizar una Web con Catálogo / Agenda",
      featured: true,
    },
    {
      name: "Software Web a Medida",
      subtitle: "Sistemas internos para escalar tu operación",
      features: [
        "Panel administrativo con roles y usuarios",
        "Control de inventario, citas o facturación interna",
        "Base de datos segura en la nube",
        "Mantenimiento y evolución continua",
      ],
      ctaText: "Hola Rumi Labs, necesito un sistema web a medida",
    },
  ];

  return (
      <div className="min-h-screen bg-[#02060E] text-white font-sans selection:bg-[#C50337] selection:text-white relative overflow-x-hidden">
        {/* RESPLANDOR AMBIENTAL CRIMSON NOIR */}
        <div className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 w-[700px] h-[380px] bg-[#C50337]/20 blur-[130px] rounded-full" />

        {/* NAVBAR */}
        <header className="sticky top-0 z-50 bg-[#02060E]/85 backdrop-blur-md border-b border-white/10">
          <div className="max-w-6xl mx-auto px-4 py-4 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-[#C50337] to-[#780222] flex items-center justify-center font-extrabold text-lg shadow-lg shadow-[#C50337]/30 border border-[#C50337]/50">
                R
              </div>
              <span className="text-xl font-bold tracking-tight">
                RUMI <span className="text-[#C50337] font-medium tracking-widest">LABS</span>
              </span>
            </div>

            <nav className="hidden md:flex items-center gap-8 text-sm text-zinc-300">
              <a href="#demos" className="hover:text-[#C50337] transition">Demos en vivo</a>
              <a href="#servicios" className="hover:text-[#C50337] transition">Soluciones</a>
              <a href="#proceso" className="hover:text-[#C50337] transition">Cómo trabajamos</a>
            </nav>

            <a
                href={getWaLink("Hola Rumi Labs, quiero cotizar una solución digital para mi negocio")}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-[#C50337] hover:bg-[#a3022d] text-white text-sm font-semibold px-4 py-2.5 rounded-lg transition shadow-lg shadow-[#C50337]/25"
            >
              Cotizar por WhatsApp
            </a>
          </div>
        </header>

        {/* HERO SECTION */}
        <section className="relative max-w-6xl mx-auto px-4 pt-20 pb-24 text-center">
          <div className="inline-block px-3.5 py-1.5 mb-6 text-xs font-semibold tracking-wider text-[#ff4d79] uppercase bg-[#C50337]/15 border border-[#C50337]/35 rounded-full">
            Ingeniería Web & Software a Medida
          </div>
          <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight leading-tight max-w-4xl mx-auto">
            Construimos la infraestructura digital que hace{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#C50337] via-[#ff2e63] to-[#ff7597]">
              crecer tu negocio
            </span>
          </h1>
          <p className="mt-6 text-lg text-zinc-400 max-w-2xl mx-auto leading-relaxed">
            Desarrollamos páginas web de alta conversión, catálogos con pedidos a WhatsApp y sistemas a medida con bases sólidas para empresas y emprendedores.
          </p>
          <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
            <a
                href={getWaLink("Hola Rumi Labs, vengo de su web y me gustaría una asesoría")}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto bg-gradient-to-r from-[#C50337] to-[#99022b] hover:opacity-95 text-white font-semibold px-8 py-4 rounded-xl transition shadow-xl shadow-[#C50337]/30"
            >
              Solicitar vista previa gratis
            </a>
            <a
                href="#demos"
                className="w-full sm:w-auto bg-white/5 hover:bg-white/10 text-zinc-200 font-semibold px-8 py-4 rounded-xl border border-white/15 transition"
            >
              Probar Demos en Vivo
            </a>
          </div>
        </section>

        {/* VITRINA DE DEMOS CON VISTA PREVIA EN VIVO */}
        <section id="demos" className="max-w-6xl mx-auto px-4 py-20 border-t border-white/10">
          <div className="text-center mb-14">
            <span className="text-xs font-bold uppercase tracking-widest text-[#ff4d79]">
              Portafolio Interactivo
            </span>
            <h2 className="text-3xl md:text-4xl font-bold mt-1">Soluciones listas para adaptar</h2>
            <p className="mt-3 text-zinc-400">
              Visualiza nuestros sistemas reales en funcionamiento y haz clic sobre cualquiera para probarlo.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {demos.map((demo, idx) => (
                <div
                    key={idx}
                    className="bg-[#0A0E17] border border-white/10 hover:border-[#C50337]/80 rounded-3xl overflow-hidden flex flex-col justify-between transition duration-300 group shadow-2xl"
                >
                  <div>
                    {/* BARRA SUPERIOR TIPO NAVEGADOR */}
                    <div className="bg-[#121826] px-4 py-2.5 border-b border-white/10 flex items-center justify-between">
                      <div className="flex items-center gap-1.5">
                        <span className="w-2.5 h-2.5 rounded-full bg-rose-500/80"></span>
                        <span className="w-2.5 h-2.5 rounded-full bg-amber-400/80"></span>
                        <span className="w-2.5 h-2.5 rounded-full bg-emerald-500/80"></span>
                      </div>
                      <span className="text-[11px] text-zinc-400 font-mono truncate max-w-[180px] sm:max-w-xs">
                        {demo.url.replace("https://", "")}
                      </span>
                      <span className="text-[10px] font-bold text-[#ff5c87] bg-[#C50337]/15 px-2.5 py-0.5 rounded">
                        {demo.tag}
                      </span>
                    </div>

                    {/* VISTA PREVIA EN VIVO ESCALADA */}
                    <a
                        href={demo.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="block relative w-full h-64 bg-slate-900 overflow-hidden cursor-pointer"
                    >
                      <iframe
                          src={demo.url}
                          title={demo.title}
                          loading="lazy"
                          className="w-[1280px] h-[800px] origin-top-left scale-[0.30] sm:scale-[0.43] pointer-events-none border-0"
                      />

                      {/* EFECTO HOVER PARA ABRIR DEMO */}
                      <div className="absolute inset-0 bg-[#02060E]/45 opacity-0 group-hover:opacity-100 transition duration-300 flex items-center justify-center backdrop-blur-[2px]">
                        <span className="bg-[#C50337] text-white text-xs font-bold px-5 py-2.5 rounded-full shadow-xl transform translate-y-2 group-hover:translate-y-0 transition">
                          Abrir Demo Completa ↗
                        </span>
                      </div>
                    </a>

                    {/* DETALLES DE LA SOLUCIÓN */}
                    <div className="p-6">
                      <span className="text-xs font-semibold text-[#ff5c87] bg-[#C50337]/15 border border-[#C50337]/30 px-3 py-1 rounded-full">
                        {demo.category}
                      </span>
                      <h3 className="text-xl font-bold mt-3 group-hover:text-[#ff4d79] transition">
                        {demo.title}
                      </h3>
                      <p className="mt-2 text-sm text-zinc-400 leading-relaxed">
                        {demo.description}
                      </p>
                    </div>
                  </div>

                  <div className="px-6 pb-6 pt-3 border-t border-white/10 flex items-center justify-between">
                    <a
                        href={demo.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-sm font-bold text-white hover:text-[#ff4d79] flex items-center gap-1.5 transition"
                    >
                      Probar Demo en vivo →
                    </a>
                    <a
                        href={getWaLink(`Hola Rumi Labs, vi la "${demo.title}" y quiero algo similar para mi negocio`)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-xs text-zinc-400 hover:text-white underline"
                    >
                      Quiero una así
                    </a>
                  </div>
                </div>
            ))}
          </div>
        </section>

        {/* SERVICIOS */}
        <section id="servicios" className="max-w-6xl mx-auto px-4 py-20 border-t border-white/10">
          <div className="text-center mb-14">
            <h2 className="text-3xl md:text-4xl font-bold">Nuestras Soluciones</h2>
            <p className="mt-3 text-zinc-400">
              Sin complicaciones técnicas. Enfocadas en ahorrar tiempo y generar ventas.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {services.map((srv, idx) => (
                <div
                    key={idx}
                    className={`rounded-2xl p-7 flex flex-col justify-between border ${
                        srv.featured
                            ? "bg-gradient-to-b from-[#2A0612] via-[#110810] to-[#0A0E17] border-[#C50337] shadow-2xl shadow-[#C50337]/15"
                            : "bg-[#0A0E17] border-white/10"
                    }`}
                >
                  <div>
                    {srv.featured && (
                        <span className="inline-block text-xs font-bold uppercase tracking-wider text-white bg-[#C50337] px-3 py-1 rounded-full mb-4">
                          Más solicitado
                        </span>
                    )}
                    <h3 className="text-xl font-bold">{srv.name}</h3>
                    <p className="text-sm text-zinc-400 mt-1">{srv.subtitle}</p>
                    <ul className="mt-6 space-y-3 text-sm text-zinc-300">
                      {srv.features.map((feat, fIdx) => (
                          <li key={fIdx} className="flex items-start gap-2">
                            <span className="text-[#C50337] font-bold">✓</span>
                            <span>{feat}</span>
                          </li>
                      ))}
                    </ul>
                  </div>

                  <a
                      href={getWaLink(srv.ctaText)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`mt-8 block text-center font-semibold py-3 rounded-xl transition ${
                          srv.featured
                              ? "bg-[#C50337] hover:bg-[#a3022d] text-white shadow-lg shadow-[#C50337]/25"
                              : "bg-white/10 hover:bg-white/15 text-white"
                      }`}
                  >
                    Cotizar esta solución
                  </a>
                </div>
            ))}
          </div>
        </section>

        {/* PROCESO EN 3 PASOS */}
        <section id="proceso" className="max-w-6xl mx-auto px-4 py-20 border-t border-white/10">
          <div className="text-center mb-14">
            <h2 className="text-3xl md:text-4xl font-bold">Cómo trabajamos</h2>
            <p className="mt-3 text-zinc-400">Proceso transparente, rápido y sin riesgos.</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-[#0A0E17] p-6 rounded-2xl border border-white/10">
              <div className="text-2xl font-black text-[#C50337] mb-2">01</div>
              <h3 className="text-lg font-bold">Diagnóstico Rápido</h3>
              <p className="text-sm text-zinc-400 mt-2">
                Analizamos tu negocio y definimos exactamente qué herramienta necesitas para atraer más clientes.
              </p>
            </div>
            <div className="bg-[#0A0E17] p-6 rounded-2xl border border-white/10">
              <div className="text-2xl font-black text-[#C50337] mb-2">02</div>
              <h3 className="text-lg font-bold">Vista Previa Real</h3>
              <p className="text-sm text-zinc-400 mt-2">
                Preparamos un prototipo funcional con tu marca para que valides el diseño antes del lanzamiento final.
              </p>
            </div>
            <div className="bg-[#0A0E17] p-6 rounded-2xl border border-white/10">
              <div className="text-2xl font-black text-[#C50337] mb-2">03</div>
              <h3 className="text-lg font-bold">Despliegue y Soporte</h3>
              <p className="text-sm text-zinc-400 mt-2">
                Publicamos tu web o sistema en internet, conectamos tu WhatsApp y te acompañamos con soporte técnico.
              </p>
            </div>
          </div>
        </section>

        {/* CTA FINAL */}
        <section className="max-w-6xl mx-auto px-4 py-16 text-center">
          <div className="bg-gradient-to-r from-[#2D0511] via-[#14070D] to-[#02060E] border border-[#C50337]/40 rounded-3xl p-10 md:p-14 shadow-2xl">
            <h2 className="text-3xl md:text-4xl font-bold">
              ¿Listo para darle bases sólidas a tu negocio?
            </h2>
            <p className="mt-4 text-zinc-300 max-w-xl mx-auto">
              Escríbenos hoy mismo. Te mostramos cómo se vería tu solución digital sin compromiso.
            </p>
            <a
                href={getWaLink("Hola Rumi Labs, quiero empezar con la web/sistema de mi negocio")}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-8 inline-block bg-[#C50337] hover:bg-[#a3022d] text-white font-bold px-8 py-4 rounded-xl transition shadow-xl shadow-[#C50337]/30"
            >
              Hablar con Rumi Labs por WhatsApp
            </a>
          </div>
        </section>

        {/* FOOTER */}
        <footer className="border-t border-white/10 py-8 text-center text-sm text-zinc-500">
          <p>© {new Date().getFullYear()} Rumi Labs — Desarrollo Web & Software. Quito, Ecuador.</p>
        </footer>
      </div>
  );
}