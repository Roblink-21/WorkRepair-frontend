import React from 'react';
import { Mail, Phone, MapPin, MessageSquare, Send, CheckCircle2 } from 'lucide-react';

export default function LandingContact() {
  return (
    <div className="bg-slate-50 py-16 space-y-16 mx-auto px-4 sm:px-6 lg:px-8 reveal" style={{ color: ' #0f172ad6' }}>
      
      {/* HEADER */}
      <div className="text-center max-w-3xl mx-auto space-y-4 reveal-content">
        <span className="text-xs font-bold text-white uppercase tracking-widest px-3 py-1 bg-[#1f6feb]/70 border border-[#021c43]/20 rounded-full">
          Atención Directa
        </span>
        <h1 className="text-4xl sm:text-5xl font-extrabold text-midnight_text mt-5 tracking-tight borderpass">
          Ponte en Contacto
        </h1>
        <p className="text-gray dark:text-white/70 text-base font-semibold leading-relaxed">
          Recibe asesoramiento técnico y presupuestos personalizados sin compromiso. Estamos listos para atender tus inquietudes.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
        
        {/* INFO CARD & IMAGE */}
        <div className="bg-slate-900 border border-slate-800 rounded-3xl p-8 space-y-8 shadow-2xl">
          <div className="relative rounded-2xl overflow-hidden border border-slate-800 aspect-video bg-slate-950">
            <img 
              src="https://www.valx.eu/media/ywxj5xjv/contact.jpeg" 
              alt="Contacto Servicio Técnico"
              className="w-full h-full object-cover" 
            />
          </div>

          <p className="text-slate-300 text-sm leading-relaxed">
            Si tienes alguna pregunta o requieres un presupuesto personalizado, no dudes en comunicarte con nosotros. Nuestro equipo técnico está disponible para ofrecerte la mejor solución adaptada a tus necesidades en Quito.
          </p>

          <div className="space-y-4 pt-2">
            <div className="flex items-center gap-4 p-4 bg-slate-950 border border-slate-800/80 rounded-2xl">
              <div className="p-3 bg-emerald-500/10 text-emerald-400 rounded-xl">
                <Phone className="w-6 h-6" />
              </div>
              <div>
                <span className="text-xs text-slate-400 uppercase font-semibold block">Teléfono / Celular</span>
                <span className="text-base font-bold text-white">(+593) 99 253 5958</span>
              </div>
            </div>

            <div className="flex items-center gap-4 p-4 bg-slate-950 border border-slate-800/80 rounded-2xl">
              <div className="p-3 bg-indigo-500/10 text-indigo-400 rounded-xl">
                <Mail className="w-6 h-6" />
              </div>
              <div>
                <span className="text-xs text-slate-400 uppercase font-semibold block">Correo Electrónico</span>
                <span className="text-base font-bold text-white">victor.fabian@hotmail.com</span>
              </div>
            </div>

            <div className="flex items-center gap-4 p-4 bg-slate-950 border border-slate-800/80 rounded-2xl">
              <div className="p-3 bg-rose-500/10 text-rose-400 rounded-xl">
                <MapPin className="w-6 h-6" />
              </div>
              <div>
                <span className="text-xs text-slate-400 uppercase font-semibold block">Ubicación Cobertura</span>
                <span className="text-base font-bold text-white">Quito - Ecuador</span>
              </div>
            </div>
          </div>

          {/* WhatsApp Direct Action Button */}
          <a
            href="https://wa.me/593992535958?text=Hola,%20requiero%20asistencia%20y%20presupuesto%20para%20servicio%20t%C3%A9cnico"
            target="_blank"
            rel="noreferrer"
            className="w-full flex items-center justify-center gap-3 py-4 bg-emerald-600 hover:bg-emerald-500 text-white font-extrabold rounded-2xl shadow-xl shadow-emerald-600/30 transition-all cursor-pointer text-sm"
          >
            <MessageSquare className="w-5 h-5" />
            <span>Contactar Directo por WhatsApp</span>
          </a>
        </div>

        {/* QUICK CONTACT FORM */}
        <div className="bg-slate-900 border border-slate-800 rounded-3xl p-8 space-y-6 shadow-2xl">
          <h3 className="text-2xl font-bold text-white border-b border-slate-800 pb-4">
            Envíanos un Mensaje
          </h3>

          <form onSubmit={(e) => { e.preventDefault(); alert('Mensaje enviado. Nos pondremos en contacto a la brevedad.'); }} className="space-y-4">
            <div>
              <label className="block text-xs font-semibold text-slate-300 uppercase mb-2">Nombre Completo</label>
              <input 
                type="text" 
                required 
                placeholder="Ej: María López" 
                className="w-full px-4 py-3 bg-slate-950 border border-slate-800 rounded-xl text-slate-100 text-sm focus:border-indigo-500"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-300 uppercase mb-2">Teléfono de Contacto</label>
              <input 
                type="text" 
                required 
                placeholder="Ej: 0991234567" 
                className="w-full px-4 py-3 bg-slate-950 border border-slate-800 rounded-xl text-slate-100 text-sm focus:border-indigo-500"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-300 uppercase mb-2">Correo Electrónico</label>
              <input 
                type="email" 
                required 
                placeholder="ejemplo@correo.com" 
                className="w-full px-4 py-3 bg-slate-950 border border-slate-800 rounded-xl text-slate-100 text-sm focus:border-indigo-500"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-300 uppercase mb-2">Detalle de tu Requerimiento</label>
              <textarea 
                rows={4}
                required
                placeholder="Describe el equipo, falla o servicio que necesitas..." 
                className="w-full px-4 py-3 bg-slate-950 border border-slate-800 rounded-xl text-slate-100 text-sm focus:border-indigo-500"
              />
            </div>

            <button
              type="submit"
              className="w-full flex items-center justify-center gap-2 py-4 bg-white hover:bg-slate-200 text-slate-950 font-semibold rounded-2xl shadow-xl shadow-white-60/30 transition-all cursor-pointer text-sm"
            >
              <Send className="w-4 h-4" />
              <span>Enviar Mensaje</span>
            </button>
          </form>
        </div>

      </div>

    </div>
  );
}
