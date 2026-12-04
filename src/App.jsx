import React from 'react';

export default function App() {
  // Reemplaza con tu número real de Ecuador (ej: 593991234567)
  const whatsappNumber = "593987348083";
  const getWaLink = (text) =>
      `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(text)}`;

  const demos = [
    {
      title: "Clínica & Consultorio Pro",
      category: "Salud y Estética",
      description:
          "Landing page de alta conversión con agendamiento inteligente de citas y confirmación directa a WhatsApp.",
      tag: "Demo #1",
      url: "#demo-clinica", // Aquí irá el enlace de Vercel de tu demo 1
    },
    {
      title: "Catálogo Express + Pedidos",
      category: "Comercio y Ferreterías",
      description:
          "Catálogo buscable por categorías con carrito de compras que envía el pedido formateado sin pagar comisiones.",
      tag: "Demo #2",
      url: "#demo-catalogo", // Aquí irá el enlace de Vercel de tu demo 2
    },
    {
      title: "Portal Corporativo + Cotizador",
      category: "Servicios y Talleres",
      description:
          "Sitio web institucional con formulario inteligente que calcula presupuestos estimados y captura clientes.",
      tag: "Demo #3",
      url: "#demo-cotizador", // Aquí irá el enlace de Vercel de tu demo 3
    },
    {
      title: "Panel de Gestión (Mini-SaaS)",
      category: "Gimnasios y Academias",
      description:
          "Sistema administrativo web para controlar clientes, membresías, vencimientos e historial operativo.",
      tag: "Demo #4",
      url: "#demo-sistema", // Aquí irá el enlace de Vercel de tu demo 4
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
      <div className="min-h-screen bg-[#0B0F19] text-white font-sans selection:bg-[#2563EB] selection:text-white">
        {/* NAVBAR */}
        <header className="sticky top-0 z-50 bg-[#0B0F19]/90 backdrop-blur-md border-b border-slate-800">
          <div className="max-w-6xl mx-auto px-4 py-4 flex items-center justify-between">
            <div className="flex items-center gap-3">
              {/* Aquí puedes colocar tu imagen recortada del cubo */}
              <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-[#2563EB] to-[#0EA5E9] flex items-center justify-center font-bold text-lg shadow-lg shadow-blue-500/20">
                R
              </div>
              <span className="text-xl font-bold tracking-tight">
              RUMI <span className="text-[#0EA5E9] font-normal tracking-widest">LABS</span>
            </span>
            </div>

            <nav className="hidden md:flex items-center gap-8 text-sm text-slate-300">
              <a href="#demos" className="hover:text-[#0EA5E9] transition">Demos en vivo</a>
              <a href="#servicios" className="hover:text-[#0EA5E9] transition">Soluciones</a>
              <a href="#proceso" className="hover:text-[#0EA5E9] transition">Cómo trabajamos</a>
            </nav>

            <a
                href={getWaLink("Hola Rumi Labs, quiero cotizar una solución digital para mi negocio")}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-[#2563EB] hover:bg-blue-600 text-white text-sm font-semibold px-4 py-2.5 rounded-lg transition shadow-lg shadow-blue-600/25"
            >
              Cotizar por WhatsApp
            </a>
          </div>
        </header>

        {/* HERO SECTION */}
        <section className="max-w-6xl mx-auto px-4 pt-20 pb-24 text-center">
          <div className="inline-block px-3.5 py-1.5 mb-6 text-xs font-semibold tracking-wider text-[#0EA5E9] uppercase bg-sky-500/10 border border-sky-500/20 rounded-full">
            Ingeniería Web & Software a Medida
          </div>
          <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight leading-tight max-w-4xl mx-auto">
            Construimos la infraestructura digital que hace{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#2563EB] to-[#0EA5E9]">
            crecer tu negocio
          </span>
          </h1>
          <p className="mt-6 text-lg text-slate-400 max-w-2xl mx-auto leading-relaxed">
            Desarrollamos páginas web de alta conversión, catálogos con pedidos a WhatsApp y sistemas a medida con bases sólidas para empresas y emprendedores.
          </p>
          <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
            <a
                href={getWaLink("Hola Rumi Labs, vengo de su web y me gustaría una asesoría")}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto bg-[#2563EB] hover:bg-blue-600 text-white font-semibold px-8 py-4 rounded-xl transition shadow-xl shadow-blue-600/25"
            >
              Solicitar vista previa gratis
            </a>
            <a
                href="#demos"
                className="w-full sm:w-auto bg-slate-800/80 hover:bg-slate-800 text-slate-200 font-semibold px-8 py-4 rounded-xl border border-slate-700 transition"
            >
              Probar Demos en Vivo
            </a>
          </div>
        </section>

        {/* VITRINA DE DEMOS */}
        <section id="demos" className="max-w-6xl mx-auto px-4 py-20 border-t border-slate-800/80">
          <div className="text-center mb-14">
            <h2 className="text-3xl md:text-4xl font-bold">Soluciones listas para adaptar</h2>
            <p className="mt-3 text-slate-400">
              Prueba nuestros sistemas demostrativos y visualiza cómo funcionaría tu negocio en internet.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            {demos.map((demo, idx) => (
                <div
                    key={idx}
                    className="bg-[#111827] border border-slate-800 hover:border-[#2563EB]/60 rounded-2xl p-6 flex flex-col justify-between transition group"
                >
                  <div>
                    <div className="flex items-center justify-between mb-4">
                  <span className="text-xs font-medium text-[#0EA5E9] bg-sky-500/10 px-3 py-1 rounded-full">
                    {demo.category}
                  </span>
                      <span className="text-xs text-slate-500 font-mono">{demo.tag}</span>
                    </div>
                    <h3 className="text-xl font-bold group-hover:text-[#0EA5E9] transition">
                      {demo.title}
                    </h3>
                    <p className="mt-2 text-sm text-slate-400 leading-relaxed">
                      {demo.description}
                    </p>
                  </div>

                  <div className="mt-6 pt-4 border-t border-slate-800/80 flex items-center justify-between">
                    <a
                        href={demo.url}
                        className="text-sm font-semibold text-white hover:text-[#0EA5E9] flex items-center gap-1 transition"
                    >
                      Probar Demo en vivo →
                    </a>
                    <a
                        href={getWaLink(`Hola Rumi Labs, vi la "${demo.title}" y quiero algo similar para mi negocio`)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-xs text-slate-400 hover:text-white underline"
                    >
                      Quiero una así
                    </a>
                  </div>
                </div>
            ))}
          </div>
        </section>

        {/* SERVICIOS */}
        <section id="servicios" className="max-w-6xl mx-auto px-4 py-20 border-t border-slate-800/80">
          <div className="text-center mb-14">
            <h2 className="text-3xl md:text-4xl font-bold">Nuestras Soluciones</h2>
            <p className="mt-3 text-slate-400">
              Sin complicaciones técnicas. Enfocadas en ahorrar tiempo y generar ventas.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {services.map((srv, idx) => (
                <div
                    key={idx}
                    className={`rounded-2xl p-7 flex flex-col justify-between border ${
                        srv.featured
                            ? "bg-gradient-to-b from-[#162038] to-[#111827] border-[#2563EB] shadow-xl shadow-blue-950/30"
                            : "bg-[#111827] border-slate-800"
                    }`}
                >
                  <div>
                    {srv.featured && (
                        <span className="inline-block text-xs font-bold uppercase tracking-wider text-white bg-[#2563EB] px-3 py-1 rounded-full mb-4">
                    Más solicitado
                  </span>
                    )}
                    <h3 className="text-xl font-bold">{srv.name}</h3>
                    <p className="text-sm text-slate-400 mt-1">{srv.subtitle}</p>
                    <ul className="mt-6 space-y-3 text-sm text-slate-300">
                      {srv.features.map((feat, fIdx) => (
                          <li key={fIdx} className="flex items-start gap-2">
                            <span className="text-[#0EA5E9] font-bold">✓</span>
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
                              ? "bg-[#2563EB] hover:bg-blue-600 text-white"
                              : "bg-slate-800 hover:bg-slate-700 text-white"
                      }`}
                  >
                    Cotizar esta solución
                  </a>
                </div>
            ))}
          </div>
        </section>

        {/* PROCESO EN 3 PASOS */}
        <section id="proceso" className="max-w-6xl mx-auto px-4 py-20 border-t border-slate-800/80">
          <div className="text-center mb-14">
            <h2 className="text-3xl md:text-4xl font-bold">Cómo trabajamos</h2>
            <p className="mt-3 text-slate-400">Proceso transparente, rápido y sin riesgos.</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-[#111827]/60 p-6 rounded-2xl border border-slate-800">
              <div className="text-2xl font-black text-[#0EA5E9] mb-2">01</div>
              <h3 className="text-lg font-bold">Diagnóstico Rápido</h3>
              <p className="text-sm text-slate-400 mt-2">
                Analizamos tu negocio y definimos exactamente qué herramienta necesitas para atraer más clientes.
              </p>
            </div>
            <div className="bg-[#111827]/60 p-6 rounded-2xl border border-slate-800">
              <div className="text-2xl font-black text-[#0EA5E9] mb-2">02</div>
              <h3 className="text-lg font-bold">Vista Previa Real</h3>
              <p className="text-sm text-slate-400 mt-2">
                Preparamos un prototipo funcional con tu marca para que valides el diseño antes del lanzamiento final.
              </p>
            </div>
            <div className="bg-[#111827]/60 p-6 rounded-2xl border border-slate-800">
              <div className="text-2xl font-black text-[#0EA5E9] mb-2">03</div>
              <h3 className="text-lg font-bold">Despliegue y Soporte</h3>
              <p className="text-sm text-slate-400 mt-2">
                Publicamos tu web o sistema en internet, conectamos tu WhatsApp y te acompañamos con soporte técnico.
              </p>
            </div>
          </div>
        </section>

        {/* CTA FINAL */}
        <section className="max-w-4xl mx-auto px-4 py-20 text-center">
          <div className="bg-gradient-to-r from-[#172554] to-[#0F172A] border border-blue-800/50 rounded-3xl p-10 md:p-14">
            <h2 className="text-3xl md:text-4xl font-bold">
              ¿Listo para darle bases sólidas a tu negocio?
            </h2>
            <p className="mt-4 text-slate-300 max-w-xl mx-auto">
              Escríbenos hoy mismo. Te mostramos cómo se vería tu solución digital sin compromiso.
            </p>
            <a
                href={getWaLink("Hola Rumi Labs, quiero empezar con la web/sistema de mi negocio")}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-8 inline-block bg-[#2563EB] hover:bg-blue-500 text-white font-bold px-8 py-4 rounded-xl transition shadow-xl shadow-blue-600/30"
            >
              Hablar con Rumi Labs por WhatsApp
            </a>
          </div>
        </section>

        {/* FOOTER */}
        <footer className="border-t border-slate-800 py-8 text-center text-sm text-slate-500">
          <p>© {new Date().getFullYear()} Rumi Labs — Desarrollo Web & Software. Quito, Ecuador.</p>
        </footer>
      </div>
  );
}