import React from 'react';
import { Link } from 'react-router-dom';
import { Wrench, Shield, ArrowRight } from 'lucide-react';

export default function LandingServices() {
  const specialties = [
    {
      title: 'Sistemas de Refrigeración',
      img: 'https://www.dropbox.com/scl/fi/n3mckug5a804gqvp74wt6/cooling.jpg?rlkey=eitsqlne1hc67yk9nj2c9zul6&st=atn85flg&raw=1',
      desc: 'Nos especializamos en el diagnóstico, reparación de compresores, recarga de gas refrigerante y mantenimiento de circuitos frigoríficos de todas las marcas. Atención personalizada y servicio a domicilio.'
    },
    {
      title: 'Línea Blanca (Lavadoras & Secadoras)',
      img: 'https://www.dropbox.com/scl/fi/ufvbqmrccdj78izh6pxwx/s-3.jpg?rlkey=7soz1e8tjgj0r3jx6j65rghp6&st=7ab2fd0o&raw=1',
      badge: 'Garantía de 2 Años',
      desc: 'Brindamos una garantía escrita de 2 años en todos nuestros trabajos. Realizamos reparaciones integrales de lavadoras y secadoras de todas las marcas con atención inmediata a domicilio en todo Quito.'
    },
    {
      title: 'Tarjetas Electrónicas & Placas',
      img: 'https://www.dropbox.com/scl/fi/bvra32o2qrrmed52sjjsn/ele.jpg?rlkey=yqaul5atai9sy4yvdznug7tjt&st=yponyjtp&raw=1',
      desc: 'Nos especializamos en la reparación a nivel de componente de placas madre, tarjetas de control de electrodomésticos y sistemas de circuitos con tecnología avanzada.'
    },
    {
      title: 'Sistemas Eléctricos',
      img: 'https://www.dropbox.com/scl/fi/hn9z7hknk2sc9yylkry5m/electr.jpg?rlkey=76lz8ezyy0d5gsh99ubrt6prl&st=15k1td6t&raw=1',
      desc: 'Reparación de sistemas eléctricos, cableado, cortocircuitos, paneles de control e instalaciones seguras y eficientes para hogares y comercios.'
    },
    {
      title: 'Gasfitería & Calefones',
      img: 'https://www.dropbox.com/scl/fi/04mfuzsb1ztfe06jjas18/tanq_pres.jpg?rlkey=rsbo2k94mwt2qqk66in5sbbvk&st=j3dl96h0&raw=1',
      desc: 'Detección y reparación de fugas, instalación de sistemas de agua, gas y desagüe, mantenimiento de griferías y calefones de todas las marcas.'
    },
    {
      title: 'Automatización & Domótica',
      img: 'https://www.dropbox.com/scl/fi/w4pk14u6k8vet1kdc11hp/auto.jpg?rlkey=fwsnle7dpcxl2y1se0jtupsu0&st=o1xa08ik&raw=1',
      desc: 'Diseño, instalación y mantenimiento de sistemas automatizados en hogares y empresas, incluyendo control inteligente de iluminación, climatización y seguridad.'
    },
  ];

  return (
    <div className="bg-slate-50 py-16 space-y-20 mx-auto px-4 sm:px-6 lg:px-8 reveal" style={{ color: ' #0f172ad6' }}>
      
      {/* HEADER */}
      <div className="text-center max-w-3xl mx-auto space-y-4 reveal-content">
        <span className="text-xs font-bold text-white uppercase tracking-widest px-3 py-1 bg-[#1f6feb]/70 border border-[#021c43]/20 rounded-full">
          Soluciones Integrales
        </span>
        <h1 className="text-4xl sm:text-5xl font-extrabold text-midnight_text mt-5 tracking-tight borderpass">
          Nuestras Especialidades
        </h1>
        <p className="text-gray dark:text-white/70 text-base font-semibold leading-relaxed">
          Ofrecemos cobertura técnica completa en Quito con personal certificado y atención presencial de alta respuesta.
        </p>
      </div>

      {/* FEATURED SERVICE BANNER */}
      <div className="bg-[#021c43] border border-slate-800 rounded-3xl p-8 sm:p-12 shadow-2xl flex flex-col md:flex-row items-center gap-8 reveal-content">
        <div className="p-4 bg-slate-600/20 text-slate-400 rounded-2xl border border-slate-500/30 shrink-0">
          <Wrench className="w-12 h-12" />
        </div>
        <div className="space-y-3 flex-1 text-center md:text-left">
          <h2 className="text-2xl font-bold text-white">Mantenimiento Preventivo y Correctivo</h2>
          <p className="text-slate-300 text-sm leading-relaxed">
            Nuestro mantenimiento preventivo se enfoca en inspecciones periódicas y ajustes necesarios para evitar fallos inesperados, prolongando la vida útil de tus equipos. Si se presenta una avería, nuestro servicio correctivo actúa de forma rápida y precisa.
          </p>
        </div>
        <Link
          to="/contact"
          className="px-6 py-3.5 bg-white hover:bg-slate-200 text-slate-950 font-semibold text-xs rounded-xl shadow-lg shadow-slate-600/30 transition-all shrink-0 flex items-center gap-2"
        >
          <span>Agendar Visita</span>
          <ArrowRight className="w-4 h-4" />
        </Link>
      </div>

      {/* SERVICES GRID */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 reveal-contentleft">
        {specialties.map((item, idx) => (
          <div 
            key={idx}
            className="bg-white border border-slate-200/60 rounded-3xl overflow-hidden hover:border-slate-600 transition-all shadow-xl flex flex-col group"
          >
            <div className="relative h-48 overflow-hidden bg-slate-950">
              <img 
                src={item.img} 
                alt={item.title} 
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-transparent to-transparent opacity-80" />
              {item.badge && (
                <span className="absolute top-4 right-4 px-3 py-1 bg-emerald-600 text-white text-[10px] font-extrabold uppercase rounded-full shadow-lg">
                  {item.badge}
                </span>
              )}
            </div>

            <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
              <div className="space-y-2">
                <h3 className="text-xl font-bold text-[#102d47] group-hover:text-dark text-black transition-colors">
                  {item.title}
                </h3>
                <p className="text-slate-600 text-xs leading-relaxed">
                  {item.desc}
                </p>
              </div>

              <Link
                to="/contact"
                className="inline-flex items-center gap-2 text-xs font-bold text-[#2f73f2] hover:text-indigo-300 transition-colors pt-2"
              >
                <span>Consultar Disponibilidad</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>
        ))}
      </div>

    </div>
  );
}
