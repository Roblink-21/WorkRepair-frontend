import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { 
  Search, 
  ShieldCheck, 
  Clock, 
  Wrench, 
  CheckCircle2, 
  XCircle, 
  HardDrive, 
  FileText, 
  Image as ImageIcon, 
  Phone, 
  MessageSquare, 
  AlertCircle, 
  ArrowLeft,
  Calendar,
  Layers,
  ChevronRight,
  ExternalLink
} from 'lucide-react';
import api from '../../api/axios';

export default function PublicOrderTracking() {
  const { token: urlToken } = useParams();
  const navigate = useNavigate();

  const [inputToken, setInputToken] = useState(urlToken || '');
  const [loading, setLoading] = useState(false);
  const [orderData, setOrderData] = useState(null);
  const [error, setError] = useState(null);
  const [previewImage, setPreviewImage] = useState(null);

  const fetchTracking = async (tokenToFetch) => {
    if (!tokenToFetch || !tokenToFetch.trim()) {
      setError('Por favor ingresa un código o token de seguimiento válido.');
      return;
    }

    setLoading(true);
    setError(null);
    setOrderData(null);

    try {
      const res = await api.get(`/public/orders/${tokenToFetch.trim()}`);
      setOrderData(res.data);
    } catch (err) {
      if (err.response?.status === 404) {
        setError('El enlace de seguimiento no existe, ha expirado o fue desactivado.');
      } else {
        setError(err.response?.data?.message || 'No fue posible consultar la orden. Verifica el código e intenta nuevamente.');
      }
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (urlToken) {
      setInputToken(urlToken);
      fetchTracking(urlToken);
    }
  }, [urlToken]);

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    if (inputToken.trim()) {
      navigate(`/tracking/${inputToken.trim()}`);
      fetchTracking(inputToken.trim());
    }
  };

  // Status mapping
  // 0: Creada/Recibida, 1: En Progreso, 2: Finalizada, 3: Cancelada
  const getStatusInfo = (status) => {
    const s = String(status);
    switch (s) {
      case '0':
        return {
          title: 'Orden Recibida / En Espera',
          badgeClass: 'bg-indigo-500/15 text-indigo-300 border-indigo-500/30',
          step: 1,
          icon: Clock,
          color: 'indigo'
        };
      case '1':
        return {
          title: 'En Diagnóstico / Reparación',
          badgeClass: 'bg-amber-500/15 text-amber-300 border-amber-500/30',
          step: 2,
          icon: Wrench,
          color: 'amber'
        };
      case '2':
        return {
          title: 'Servicio Finalizado / Listo',
          badgeClass: 'bg-emerald-500/15 text-emerald-300 border-emerald-500/30',
          step: 3,
          icon: CheckCircle2,
          color: 'emerald'
        };
      case '3':
        return {
          title: 'Orden Cancelada',
          badgeClass: 'bg-rose-500/15 text-rose-300 border-rose-500/30',
          step: 0,
          icon: XCircle,
          color: 'rose'
        };
      default:
        return {
          title: 'Estado Actualizado',
          badgeClass: 'bg-slate-500/15 text-slate-300 border-slate-500/30',
          step: 1,
          icon: Clock,
          color: 'slate'
        };
    }
  };

  const statusInfo = orderData ? getStatusInfo(orderData.order?.status) : null;

  // justo dentro del componente Profile, después de hooks de estado
const getUrl = (avatarValue) => {
  if (!avatarValue) return null;
  if (avatarValue.startsWith('http://') || avatarValue.startsWith('https://')) {
    return avatarValue;
  }

  // intenta tomar la baseURL desde tu instancia axios
  const axiosBase = api?.defaults?.baseURL || process.env.REACT_APP_API_URL || window.location.origin;

  // Normalizar el valor entrante
  let path = String(avatarValue).trim();

  // Quitar prefijos relativos ./ o ../
  path = path.replace(/^(\.\/|\.\.\/)+/, '');

  // Si la ruta no contiene la carpeta 'storage/' la añadimos al inicio
  // (detecta 'storage/' en cualquier parte para evitar duplicados)
  if (!path.includes('storage/')) {
    path = 'storage/' + path;
  }

if (!path.startsWith('/')) path = '/' + path;

try {
return new URL(path, axiosBase).href;
} catch (e) {

return axiosBase.replace(/\/$/, '') + path; // fallback simple
}
};

  return (
    <div className="bg-slate-50 py-12 px-4 sm:px-6 lg:px-8 mx-auto space-y-10 reveal" style={{ color: ' #0f172ad6' }}>
      
      {/* Top Header & Search Box */}
      <div className="text-center max-w-2xl mx-auto space-y-4 reveal-content">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#1f6feb]/70 border border-[#021c43]/20 text-white text-xs font-bold tracking-wider uppercase">
          <ShieldCheck className="w-4 h-4" />
          Seguimiento en Tiempo Real
        </div>
        <h1 className="text-3xl sm:text-4xl font-black text-midnight_text tracking-tight borderpass">
          Consulta el Estado de tu Equipo
        </h1>
        <p className="text-gray dark:text-white/70 text-base font-semibold text-sm">
          Ingresa el código o enlace público de seguimiento proporcionado por nuestro taller para ver el avance de tu orden.
        </p>

        {/* Search input form */}
        <form onSubmit={handleSearchSubmit} className="pt-2 flex flex-col sm:flex-row gap-2 max-w-xl mx-auto">
          <div className="relative flex-1">
            <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-500">
              <Search className="w-5 h-5" />
            </div>
            <input
              type="text"
              value={inputToken}
              onChange={(e) => setInputToken(e.target.value)}
              placeholder="Pega aquí el código o token de seguimiento..."
              className="w-full pl-11 pr-4 py-3 bg-white border border-slate-800 rounded-xl text-slate-100 placeholder-slate-500 text-sm focus:outline-hidden focus:border-indigo-500 shadow-inner"
            />
          </div>
          <button
            type="submit"
            disabled={loading}
            className="px-6 py-3 bg-[#021c43] hover:bg-indigo-500 text-white font-bold rounded-xl text-sm transition-all shadow-lg shadow-indigo-600/30 cursor-pointer disabled:opacity-50 flex items-center justify-center gap-2"
          >
            {loading ? (
              <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
            ) : (
              <>
                <span>Consultar</span>
                <ChevronRight className="w-4 h-4" />
              </>
            )}
          </button>
        </form>
      </div>

      {/* Error state */}
      {error && (
        <div className="max-w-2xl mx-auto p-5 rounded-2xl bg-rose-500/10 border border-rose-500/20 text-rose-300 text-sm flex items-start gap-3 shadow-lg">
          <AlertCircle className="w-5 h-5 shrink-0 mt-0.5 text-rose-400" />
          <div className="space-y-2">
            <p className="font-semibold">{error}</p>
            <p className="text-xs text-rose-300/80">
              Si consideras que se trata de un error o tu enlace expiró, comunícate con nosotros por WhatsApp para enviarte un nuevo acceso.
            </p>
            <a
              href="https://wa.me/593992535958?text=Hola,%20tengo%20una%20consulta%20sobre%20el%20seguimiento%20de%20mi%20equipo"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 text-xs font-bold text-white bg-emerald-600 hover:bg-emerald-500 px-3 py-1.5 rounded-lg transition-colors"
            >
              <MessageSquare className="w-3.5 h-3.5" />
              <span>Contactar Soporte WhatsApp</span>
            </a>
          </div>
        </div>
      )}

      {/* Loading state */}
      {loading && (
        <div className="py-16 text-center space-y-4">
          <div className="w-12 h-12 border-4 border-indigo-500/20 border-t-indigo-500 rounded-full animate-spin mx-auto" />
          <p className="text-slate-400 text-sm">Consultando estado de la orden...</p>
        </div>
      )}

      {/* Order Tracking Result View */}
      {orderData && (
        <div className="space-y-8 animate-fadeIn">
          
          {/* Main Status Banner */}
          <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 sm:p-8 shadow-2xl relative overflow-hidden">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 border-b border-slate-800 pb-6">
              <div className="space-y-1">
                <div className="flex items-center gap-3">
                  <span className="text-xs font-mono font-bold text-indigo-400 bg-indigo-500/10 px-2.5 py-1 rounded-lg border border-indigo-500/20">
                    ORDEN #{orderData.order?.id_public}
                  </span>
                  <span className={`text-xs font-bold px-3 py-1 rounded-full border ${statusInfo.badgeClass}`}>
                    {statusInfo.title}
                  </span>
                </div>
                <h2 className="text-2xl sm:text-3xl font-extrabold text-white pt-1">
                  {orderData.order?.title}
                </h2>
                {orderData.order?.created_at && (
                  <p className="text-xs text-slate-400 flex items-center gap-1.5 pt-1">
                    <Calendar className="w-3.5 h-3.5 text-slate-500" />
                    Registrado el {new Date(orderData.order.created_at).toLocaleDateString('es-EC', { year: 'numeric', month: 'long', day: 'numeric' })}
                  </p>
                )}
              </div>

              {/* Quick actions for customer */}
              <div className="flex items-center gap-3">
                <a
                  href={`https://wa.me/593992535958?text=Hola,%20tengo%20una%20consulta%20sobre%20la%20orden%20%23${orderData.order?.id_public}%20(${encodeURIComponent(orderData.order?.title || '')})`}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-2 px-4 py-2.5 bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs rounded-xl shadow-lg shadow-emerald-600/20 transition-all cursor-pointer"
                >
                  <MessageSquare className="w-4 h-4" />
                  <span>Preguntar por WhatsApp</span>
                </a>
              </div>
            </div>

            {/* Step-by-Step Progress Timeline */}
            <div className="pt-8">
              <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-6">
                Progreso del Trabajo
              </h3>

              {orderData.order?.status === 3 || orderData.order?.status === '3' ? (
                <div className="p-4 rounded-xl bg-rose-500/10 border border-rose-500/20 text-rose-300 text-sm flex items-center gap-3">
                  <XCircle className="w-5 h-5 text-rose-400 shrink-0" />
                  <span>Esta orden ha sido cancelada o desestimada. Consulta con nosotros si requieres asistencia.</span>
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 relative">
                  {/* Step 1 */}
                  <div className={`p-4 rounded-2xl border transition-all ${
                    statusInfo.step >= 1 
                      ? 'bg-indigo-600/10 border-indigo-500/40 text-slate-100' 
                      : 'bg-slate-950/60 border-slate-800 text-slate-500'
                  }`}>
                    <div className="flex items-center gap-3 mb-2">
                      <div className={`w-8 h-8 rounded-xl flex items-center justify-center font-bold text-xs ${
                        statusInfo.step >= 1 ? 'bg-indigo-600 text-white shadow-md' : 'bg-slate-800 text-slate-400'
                      }`}>
                        1
                      </div>
                      <span className="font-bold text-sm">Equipo Recibido</span>
                    </div>
                    <p className="text-xs text-slate-400">
                      Ingreso al taller e inspección inicial de recepción.
                    </p>
                  </div>

                  {/* Step 2 */}
                  <div className={`p-4 rounded-2xl border transition-all ${
                    statusInfo.step >= 2 
                      ? 'bg-amber-500/10 border-amber-500/40 text-slate-100' 
                      : 'bg-slate-950/60 border-slate-800 text-slate-500'
                  }`}>
                    <div className="flex items-center gap-3 mb-2">
                      <div className={`w-8 h-8 rounded-xl flex items-center justify-center font-bold text-xs ${
                        statusInfo.step >= 2 ? 'bg-amber-500 text-slate-950 shadow-md' : 'bg-slate-800 text-slate-400'
                      }`}>
                        2
                      </div>
                      <span className="font-bold text-sm">Diagnóstico & Reparación</span>
                    </div>
                    <p className="text-xs text-slate-400">
                      En pruebas técnicas, ajuste de componentes y servicio.
                    </p>
                  </div>

                  {/* Step 3 */}
                  <div className={`p-4 rounded-2xl border transition-all ${
                    statusInfo.step >= 3 
                      ? 'bg-emerald-500/10 border-emerald-500/40 text-slate-100' 
                      : 'bg-slate-950/60 border-slate-800 text-slate-500'
                  }`}>
                    <div className="flex items-center gap-3 mb-2">
                      <div className={`w-8 h-8 rounded-xl flex items-center justify-center font-bold text-xs ${
                        statusInfo.step >= 3 ? 'bg-emerald-500 text-white shadow-md' : 'bg-slate-800 text-slate-400'
                      }`}>
                        3
                      </div>
                      <span className="font-bold text-sm">Finalizado / Para Entrega</span>
                    </div>
                    <p className="text-xs text-slate-400">
                      Trabajo completado con pruebas satisfactorias y listo para entrega.
                    </p>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Details Grid: Problem & Equipment */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            
            {/* Trouble / Problem Reported */}
            <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 sm:p-8 space-y-4 shadow-xl">
              <div className="flex items-center gap-3 text-indigo-400">
                <FileText className="w-5 h-5" />
                <h3 className="text-lg font-bold text-white">Detalle de la Falla Reportada</h3>
              </div>
              <div className="bg-slate-950 p-4 rounded-2xl border border-slate-800/80 text-sm text-slate-300 leading-relaxed">
                {orderData.order?.description || 'No se registraron detalles específicos del problema.'}
              </div>

              {/* Follow-up / Status update notes */}
              {orderData.followUp && (
                <div className="pt-2 space-y-2">
                  <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider">
                    Nota del Técnico de Seguimiento
                  </h4>
                  <div className="p-3.5 bg-indigo-950/30 border border-indigo-900/40 rounded-xl text-xs text-indigo-200">
                    {orderData.followUp.description || 'Seguimiento en curso'}
                  </div>
                </div>
              )}
            </div>

            {/* Equipment Data */}
            <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 sm:p-8 space-y-4 shadow-xl">
              <div className="flex items-center gap-3 text-indigo-400">
                <HardDrive className="w-5 h-5" />
                <h3 className="text-lg font-bold text-white">Datos del Equipo</h3>
              </div>

              {orderData.equipment ? (
                <div className="grid grid-cols-2 gap-3 text-xs">
                  <div className="p-3 bg-slate-950 rounded-xl border border-slate-800">
                    <span className="text-slate-500 uppercase font-semibold block mb-0.5">Nombre Equipo</span>
                    <span className="text-slate-200 font-bold">{orderData.equipment.name}</span>
                  </div>
                  <div className="p-3 bg-slate-950 rounded-xl border border-slate-800">
                    <span className="text-slate-500 uppercase font-semibold block mb-0.5">Tipo de Equipo</span>
                    <span className="text-slate-200 font-bold">{orderData.equipment.typeEquipment || 'N/A'}</span>
                  </div>
                  <div className="p-3 bg-slate-950 rounded-xl border border-slate-800">
                    <span className="text-slate-500 uppercase font-semibold block mb-0.5">Marca</span>
                    <span className="text-slate-200 font-bold">{orderData.equipment.brand || 'N/A'}</span>
                  </div>
                  <div className="p-3 bg-slate-950 rounded-xl border border-slate-800">
                    <span className="text-slate-500 uppercase font-semibold block mb-0.5">Modelo</span>
                    <span className="text-slate-200 font-bold">{orderData.equipment.model || 'N/A'}</span>
                  </div>
                  <div className="p-3 bg-slate-950 rounded-xl border border-slate-800 col-span-2">
                    <span className="text-slate-500 uppercase font-semibold block mb-0.5">Código / N° Serie</span>
                    <span className="font-mono text-indigo-400 font-bold">{orderData.equipment.codeEquipment || 'N/A'}</span>
                  </div>
                </div>
              ) : (
                <div className="p-6 text-center text-slate-500 text-xs bg-slate-950 rounded-2xl border border-slate-800">
                  Sin datos del equipo adjuntos.
                </div>
              )}
            </div>

          </div>

          {/* Equipment Photo Gallery */}
          {orderData.image && orderData.image.length > 0 && (
            <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 sm:p-8 space-y-4 shadow-xl">
              <div className="flex items-center gap-3 text-indigo-400">
                <ImageIcon className="w-5 h-5" />
                <h3 className="text-lg font-bold text-white">Fotografías del Equipo</h3>
              </div>
              <p className="text-xs text-slate-400">
                Imágenes tomadas durante la recepción o proceso de servicio en el taller. Haz clic para ampliar.
              </p>

              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4 pt-2">
                {orderData.image.map((img, idx) => {
                  const src = getUrl(img.path || img.url);
                  return (
                    <div 
                      key={idx}
                      onClick={() => setPreviewImage(src)}
                      className="group relative rounded-2xl overflow-hidden border border-slate-800 bg-slate-950 aspect-video cursor-pointer shadow-md hover:border-indigo-500 transition-all"
                    >
                      <img 
                        src={src} 
                        alt={`Foto equipo ${idx + 1}`} 
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-200" 
                      />
                      <div className="absolute inset-0 bg-slate-950/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center text-white text-xs font-semibold">
                        Ampliar
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* Attached Documents */}
          {orderData.documents && orderData.documents.length > 0 && (
            <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 sm:p-8 space-y-4 shadow-xl">
              <div className="flex items-center gap-3 text-indigo-400">
                <FileText className="w-5 h-5" />
                <h3 className="text-lg font-bold text-white">Documentos de la Orden</h3>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {orderData.documents.map((doc, idx) => (
                  <div key={idx} className="flex items-center justify-between p-3.5 bg-slate-950 rounded-xl border border-slate-800 text-xs">
                    <span className="font-mono text-slate-300 truncate">
                      {doc.name || doc.path || `Documento #${doc.id || idx + 1}`}
                    </span>
                    {doc.path && (
                      <a 
                        href={doc.path} 
                        target="_blank" 
                        rel="noreferrer"
                        className="text-indigo-400 hover:text-indigo-300 font-semibold flex items-center gap-1"
                      >
                        <span>Abrir</span>
                        <ExternalLink className="w-3.5 h-3.5" />
                      </a>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Assistance Banner */}
          <div className="bg-gradient-to-r from-indigo-950/60 to-slate-900 border border-indigo-900/40 rounded-3xl p-6 sm:p-8 flex flex-col sm:flex-row items-center justify-between gap-6 shadow-xl">
            <div className="space-y-1 text-center sm:text-left">
              <h4 className="text-lg font-bold text-white">¿Tienes dudas o necesitas información adicional?</h4>
              <p className="text-xs text-slate-400">
                Estamos disponibles para ayudarte directamente por teléfono o WhatsApp de lunes a sábado.
              </p>
            </div>
            <div className="flex items-center gap-3 shrink-0">
              <a
                href="tel:+593992535958"
                className="flex items-center gap-2 px-4 py-2.5 bg-slate-800 hover:bg-slate-700 text-slate-200 rounded-xl text-xs font-bold border border-slate-700 transition-colors"
              >
                <Phone className="w-4 h-4 text-emerald-400" />
                <span>Llamar al Taller</span>
              </a>
              <a
                href={`https://wa.me/593992535958?text=Hola,%20quisiera%20consultar%20sobre%20mi%20orden%20%23${orderData.order?.id_public}`}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-2 px-5 py-2.5 bg-emerald-600 hover:bg-emerald-500 text-white rounded-xl text-xs font-bold transition-all shadow-lg shadow-emerald-600/20"
              >
                <MessageSquare className="w-4 h-4" />
                <span>Escribir por WhatsApp</span>
              </a>
            </div>
          </div>

        </div>
      )}

      {/* Image Preview Modal */}
      {previewImage && (
        <div 
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/90 backdrop-blur-sm cursor-pointer"
          onClick={() => setPreviewImage(null)}
        >
          <div className="relative max-w-4xl max-h-[90vh] overflow-hidden rounded-2xl border border-slate-800 bg-slate-900">
            <img src={previewImage} alt="Ampliación del equipo" className="w-full h-auto max-h-[85vh] object-contain" />
            <button
              onClick={() => setPreviewImage(null)}
              className="absolute top-3 right-3 p-2 bg-slate-950/80 hover:bg-slate-900 text-white rounded-full text-xs font-bold"
            >
              ✕
            </button>
          </div>
        </div>
      )}

    </div>
  );
}
