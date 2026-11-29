import React from 'react';
import { CheckCircle2, Target, Eye, Award } from 'lucide-react';

export default function LandingAbout() {
  return (
    <div className="bg-slate-50 py-16 space-y-20 mx-auto px-4 sm:px-6 lg:px-8 reveal" style={{ color: ' #0f172ad6' }}>
      
      {/* HEADER SECTION */}
      <div className="text-center max-w-3xl mx-auto space-y-4 reveal-content">
        <span className="text-xs font-bold text-white uppercase tracking-widest px-3 py-1 bg-[#1f6feb]/70 border border-[#021c43]/20 rounded-full">
          Conócenos
        </span>
        <h1 className="text-midnight_text mt-5 text-4xl sm:text-5xl font-extrabold tracking-tight borderpass">
          Sobre Nosotros
        </h1>
        <p className="text-gray dark:text-white/70 text-base font-semibold leading-relaxed">
          Somos una empresa en crecimiento dedicada a ofrecer apoyo y asesoramiento personalizado para la máxima tranquilidad y satisfacción de nuestros clientes.
        </p>
      </div>

      {/* MAIN STORY & IMAGE */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center reveal-contentleft ">
        <div className="space-y-6">
          <h2 className="text-2xl text-midnight_text font-bold dark:text-white">
            Experiencia, Dedicación y Servicio Cercano
          </h2>
          <p className="text-gray dark:text-white/70 text-base font-semibold text-sm leading-relaxed">
            Con una sólida trayectoria en el sector de soporte técnico en Quito y sus alrededores, nuestro equipo de profesionales altamente capacitados trabaja diariamente para brindar un servicio rápido, eficiente y personalizado.
          </p>
          <p className="text-gray dark:text-white/70 text-base font-semibold text-sm leading-relaxed">
            Entendemos el valor de tus electrodomésticos y equipos industriales, por lo cual abordamos cada diagnóstico con meticulosidad para garantizar resultados duraderos.
          </p>

          <div className="space-y-3 pt-2">
            {['Diagnóstico preciso y honesto', 'Reparación con repuestos garantizados', 'Mantenimiento preventivo periódico'].map((item, idx) => (
              <div key={idx} className="flex items-center gap-3 text-gray dark:text-white/70 text-base font-semibold text-sm font-semibold">
                <CheckCircle2 className="w-5 h-5 text-green-400 shrink-0" />
                <span>{item}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="relative flex justify-center">
          <div className="relative rounded-3xl overflow-hidden border border-slate-800 shadow-2xl max-w-md bg-slate-900 p-6">
            <img 
              src="https://www.dropbox.com/scl/fi/99mtj75tztxnqz375ol64/lav.png?rlkey=6wlnmjn3vwc4d5oux0898wull&st=q1m71g1b&raw=1" 
              alt="Servicio Técnico Lavadoras" 
              className="w-full h-auto object-contain rounded-2xl"
            />
          </div>
        </div>
      </div>

      {/* MISSION & VISION GRID */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        
        {/* MISSION */}
        <div className="bg-slate-900 border border-slate-800 rounded-3xl p-8 space-y-4 hover:border-indigo-500/40 transition-all shadow-xl">
          <div className="p-3.5 bg-indigo-600/20 text-indigo-400 rounded-2xl w-fit border border-indigo-500/30">
            <Target className="w-7 h-7" />
          </div>
          <h3 className="text-2xl font-bold text-white">Nuestra Misión</h3>
          <p className="text-slate-300 text-sm leading-relaxed">
            Ofrecer soluciones innovadoras y de alta calidad que satisfagan las necesidades específicas de nuestros clientes. Con un equipo de profesionales comprometidos, brindamos un servicio cercano, superando las expectativas y convirtiéndonos en su aliado de confianza mediante trabajos que realmente marcan la diferencia.
          </p>
        </div>

        {/* VISION */}
        <div className="bg-slate-900 border border-slate-800 rounded-3xl p-8 space-y-4 hover:border-indigo-500/40 transition-all shadow-xl">
          <div className="p-3.5 bg-emerald-600/20 text-emerald-400 rounded-2xl w-fit border border-emerald-500/30">
            <Eye className="w-7 h-7" />
          </div>
          <h3 className="text-2xl font-bold text-white">Nuestra Visión</h3>
          <p className="text-slate-300 text-sm leading-relaxed">
            Ser reconocidos como líderes en el sector de servicios de mantenimiento y soporte técnico de electricidad, electrónica y línea blanca. Aspiramos a utilizar tecnologías de vanguardia para garantizar la máxima eficiencia en cada proyecto, ofreciendo siempre un servicio accesible y confiable.
          </p>
        </div>

      </div>

    </div>
  );
}
