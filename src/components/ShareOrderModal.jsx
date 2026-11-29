import React, { useState, useEffect } from 'react';
import { 
  X, 
  Share2, 
  Copy, 
  Check, 
  ExternalLink, 
  MessageSquare, 
  Trash2, 
  AlertCircle, 
  Clock, 
  ShieldCheck,
  Link2,
  Plus,
  RefreshCw,
  Calendar
} from 'lucide-react';
import api from '../api/axios';

export default function ShareOrderModal({ 
  order, 
  existingLink, 
  isOpen, 
  onClose,
  onLinkUpdated,
  onLinkRevoked
}) {
  const [loading, setLoading] = useState(false);
  const [currentLink, setCurrentLink] = useState(null);
  const [copied, setCopied] = useState(false);
  const [error, setError] = useState('');
  const [revoking, setRevoking] = useState(false);

  useEffect(() => {
    if (isOpen && order) {
      setError('');
      setCopied(false);
      // Si ya existe un link para esta orden, lo usamos directamente sin llamar a POST
      if (existingLink && existingLink.token) {
        setCurrentLink(existingLink);
      } else {
        setCurrentLink(null);
      }
    } else {
      setCurrentLink(null);
      setError('');
      setCopied(false);
    }
  }, [isOpen, order, existingLink]);

  if (!isOpen || !order) return null;

  const extractTokenFromUrl = (rawUrl) => {
    if (!rawUrl) return '';
    const parts = rawUrl.split('/');
    return parts[parts.length - 1];
  };

  const handleGenerateLink = async () => {
    setLoading(true);
    setError('');
    setCopied(false);

    try {
      const res = await api.post('/public-order-links', {
        order_id: order.id,
      });

      const backendUrl = res.data.url;
      const extractedToken = extractTokenFromUrl(backendUrl);

      const newLinkObj = {
        order_id: order.id,
        token: extractedToken,
        is_active: true,
        expires_at: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString(),
        created_at: new Date().toISOString()
      };

      setCurrentLink(newLinkObj);
      if (onLinkUpdated) {
        onLinkUpdated(newLinkObj);
      }
    } catch (err) {
      setError(err.response?.data?.message || 'Error al generar el enlace de seguimiento.');
    } finally {
      setLoading(false);
    }
  };

  const handleCopy = async (url) => {
    if (!url) return;
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch (err) {
      console.error('Failed to copy', err);
    }
  };

  const handleRevoke = async () => {
    if (!currentLink?.token) return;
    if (!window.confirm('¿Deseas revocar este enlace de seguimiento? El cliente ya no podrá acceder a través de él.')) {
      return;
    }

    setRevoking(true);
    setError('');
    try {
      await api.delete(`/public-orders-links/${currentLink.token}`);
      if (onLinkRevoked) {
        onLinkRevoked(order.id);
      }
      setCurrentLink(null);
      alert('El enlace ha sido revocado y desactivado con éxito.');
    } catch (err) {
      setError(err.response?.data?.message || 'Error al revocar el enlace.');
    } finally {
      setRevoking(false);
    }
  };

  // Construir URL pública para el cliente
  const publicUrl = currentLink?.token 
    ? `${window.location.origin}/tracking/${currentLink.token}` 
    : '';

  const whatsappMessage = encodeURIComponent(
    `Hola, puedes consultar el estado en tiempo real de tu equipo (${order.name}) ingresando a este enlace: ${publicUrl}`
  );

  // Calcular días restantes de expiración
  const calculateDaysRemaining = (expiresAt) => {
    if (!expiresAt) return null;
    const diffMs = new Date(expiresAt) - new Date();
    const days = Math.ceil(diffMs / (1000 * 60 * 60 * 24));
    return days > 0 ? days : 0;
  };

  const daysRemaining = currentLink?.expires_at ? calculateDaysRemaining(currentLink.expires_at) : null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-xs">
      <div className="bg-slate-900 border border-slate-800 rounded-3xl w-full max-w-lg overflow-hidden shadow-2xl p-6 sm:p-7 space-y-6 animate-fadeIn">
        
        {/* Header */}
        <div className="flex items-center justify-between border-b border-slate-800 pb-4">
          <div className="flex items-center gap-3">
            <div className={`p-2.5 rounded-xl border ${
              currentLink 
                ? 'bg-emerald-600/20 text-emerald-400 border-emerald-500/30' 
                : 'bg-indigo-600/20 text-indigo-400 border-indigo-500/30'
            }`}>
              {currentLink ? <Link2 className="w-5 h-5" /> : <Share2 className="w-5 h-5" />}
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="font-bold text-slate-100 text-lg">Enlace de Seguimiento</h3>
                {currentLink && (
                  <span className="text-[10px] font-bold text-emerald-400 bg-emerald-500/10 border border-emerald-500/20 px-2 py-0.5 rounded-full">
                    Activo
                  </span>
                )}
              </div>
              <p className="text-xs text-slate-400">Orden #{order.id} • {order.name}</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="text-slate-400 hover:text-slate-200 p-1 rounded-lg hover:bg-slate-800 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Error notification */}
        {error && (
          <div className="p-3.5 rounded-xl bg-rose-500/10 border border-rose-500/20 text-rose-300 text-xs flex items-center gap-2">
            <AlertCircle className="w-4 h-4 shrink-0 text-rose-400" />
            <span>{error}</span>
          </div>
        )}

        {/* CONTENIDO: CASO 1 - LINK YA ESTABLECIDO */}
        {currentLink ? (
          <div className="space-y-5">
            {/* Estado del Enlace Activo */}
            <div className="bg-slate-950 p-4 rounded-2xl border border-emerald-500/30 bg-emerald-950/10 space-y-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2 text-emerald-400 font-semibold text-xs">
                  <ShieldCheck className="w-4 h-4" />
                  <span>Enlace Ya Establecido y Activo</span>
                </div>
                {daysRemaining !== null && (
                  <div className="flex items-center gap-1.5 text-amber-400 text-xs font-medium">
                    <Clock className="w-3.5 h-3.5" />
                    <span>Quedan {daysRemaining} {daysRemaining === 1 ? 'día' : 'días'}</span>
                  </div>
                )}
              </div>
              
              <p className="text-slate-400 text-xs leading-relaxed">
                Este enlace está asociado a la orden #{order.id}. Tu cliente puede abrirlo en cualquier momento para consultar el diagnóstico, fotos y estado del trabajo.
              </p>

              {currentLink.expires_at && (
                <div className="flex items-center gap-1.5 text-[11px] text-slate-500 pt-1 border-t border-slate-800/60">
                  <Calendar className="w-3.5 h-3.5" />
                  <span>
                    Vigencia hasta: {new Date(currentLink.expires_at).toLocaleDateString('es-EC', { year: 'numeric', month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' })}
                  </span>
                </div>
              )}
            </div>

            {/* Input con botón Copiar */}
            <div>
              <label className="block text-xs font-semibold text-slate-300 uppercase mb-2">
                Enlace Público del Cliente
              </label>
              <div className="flex gap-2">
                <input
                  type="text"
                  readOnly
                  value={publicUrl}
                  className="flex-1 px-3.5 py-2.5 bg-slate-950 border border-slate-800 rounded-xl text-slate-200 text-xs font-mono focus:outline-hidden select-all"
                />
                <button
                  onClick={() => handleCopy(publicUrl)}
                  className={`px-4 py-2.5 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 cursor-pointer shrink-0 ${
                    copied 
                      ? 'bg-emerald-600 text-white shadow-md' 
                      : 'bg-indigo-600 hover:bg-indigo-500 text-white shadow-lg shadow-indigo-600/30'
                  }`}
                >
                  {copied ? (
                    <>
                      <Check className="w-4 h-4" />
                      <span>¡Copiado!</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-4 h-4" />
                      <span>Copiar</span>
                    </>
                  )}
                </button>
              </div>
            </div>

            {/* Botones de acción rápida */}
            <div className="grid grid-cols-2 gap-3 pt-1">
              <a
                href={`https://wa.me/?text=${whatsappMessage}`}
                target="_blank"
                rel="noreferrer"
                className="flex items-center justify-center gap-2 px-4 py-2.5 bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs rounded-xl shadow-lg shadow-emerald-600/20 transition-all cursor-pointer"
              >
                <MessageSquare className="w-4 h-4" />
                <span>Enviar por WhatsApp</span>
              </a>

              <a
                href={publicUrl}
                target="_blank"
                rel="noreferrer"
                className="flex items-center justify-center gap-2 px-4 py-2.5 bg-slate-800 hover:bg-slate-700 text-slate-200 font-bold text-xs rounded-xl border border-slate-700 transition-all cursor-pointer"
              >
                <ExternalLink className="w-4 h-4" />
                <span>Abrir Vista Cliente</span>
              </a>
            </div>

            {/* Footer con opción de revocar o renovar */}
            <div className="pt-3 border-t border-slate-800 flex justify-between items-center text-xs">
              <div className="flex items-center gap-3">
                <button
                  onClick={handleRevoke}
                  disabled={revoking}
                  className="text-rose-400 hover:text-rose-300 font-semibold flex items-center gap-1.5 transition-colors cursor-pointer disabled:opacity-50"
                  title="Desactivar este enlace"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                  <span>{revoking ? 'Revocando...' : 'Revocar enlace'}</span>
                </button>

                <button
                  onClick={handleGenerateLink}
                  disabled={loading}
                  className="text-slate-400 hover:text-indigo-400 font-medium flex items-center gap-1 transition-colors cursor-pointer disabled:opacity-50"
                  title="Generar un nuevo token de enlace"
                >
                  <RefreshCw className={`w-3 h-3 ${loading ? 'animate-spin' : ''}`} />
                  <span>Renovar</span>
                </button>
              </div>

              <button
                onClick={onClose}
                className="px-4 py-1.5 bg-slate-800 hover:bg-slate-700 text-slate-300 rounded-lg text-xs font-semibold cursor-pointer"
              >
                Cerrar
              </button>
            </div>
          </div>
        ) : (
          /* CONTENIDO: CASO 2 - SIN LINK ESTABLECIDO TODAVÍA */
          <div className="space-y-6 py-2">
            <div className="bg-slate-950 p-5 rounded-2xl border border-slate-800/80 text-center space-y-3">
              <div className="w-12 h-12 rounded-2xl bg-indigo-600/10 border border-indigo-500/20 text-indigo-400 flex items-center justify-center mx-auto">
                <Link2 className="w-6 h-6" />
              </div>
              <div className="space-y-1">
                <h4 className="font-bold text-slate-200 text-sm">
                  Sin Enlace Establecido
                </h4>
                <p className="text-xs text-slate-400 max-w-sm mx-auto leading-relaxed">
                  Esta orden no cuenta actualmente con un enlace de seguimiento activo. Puedes crear uno para que el cliente consulte el progreso de su equipo sin iniciar sesión.
                </p>
              </div>
              <div className="pt-1 flex items-center justify-center gap-1.5 text-slate-500 text-[11px]">
                <Clock className="w-3.5 h-3.5" />
                <span>Los enlaces creados tienen una vigencia de 7 días.</span>
              </div>
            </div>

            <div className="flex items-center justify-between pt-2 border-t border-slate-800">
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2 bg-slate-800 hover:bg-slate-700 text-slate-300 rounded-xl text-xs font-semibold cursor-pointer"
              >
                Cancelar
              </button>

              <button
                type="button"
                onClick={handleGenerateLink}
                disabled={loading}
                className="flex items-center gap-2 px-5 py-2.5 bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-xs rounded-xl shadow-lg shadow-indigo-600/30 transition-all cursor-pointer disabled:opacity-50"
              >
                {loading ? (
                  <>
                    <div className="w-3.5 h-3.5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                    <span>Generando...</span>
                  </>
                ) : (
                  <>
                    <Plus className="w-4 h-4" />
                    <span>Establecer Enlace de Seguimiento</span>
                  </>
                )}
              </button>
            </div>
          </div>
        )}

      </div>
    </div>
  );
}
