import React, { useState, useEffect } from 'react';
import { FileText, Search, Play, CheckCircle2, Upload, Trash2, RefreshCw, AlertCircle, CheckCircle } from 'lucide-react';
import api from '../api/axios';

export default function Estimates() {
  const [estimates, setEstimates] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [selectedEstimate, setSelectedEstimate] = useState(null);
  const [message, setMessage] = useState(null);
  const [uploadingDoc, setUploadingDoc] = useState(false);

  const fetchEstimates = async () => {
    setLoading(true);
    try {
      const res = await api.get('/estimates');
      setEstimates(res.data.estimates || res.data || []);
    } catch (err) {
      console.error("Error al cargar estimaciones", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchEstimates();
  }, []);

  const handleSelectEstimate = async (item) => {
    setSelectedEstimate(item);
    setMessage(null);
    try {
      const res = await api.get(`/estimates/${item.id}`);
      if (res.data.estimate || res.data) {
        setSelectedEstimate(res.data.estimate || res.data);
      }
    } catch (err) {
      console.warn("Could not fetch estimate details", err);
    }
  };

  const handleStartProject = async (id) => {
    setMessage(null);
    try {
      const res = await api.put(`/estimates/${id}/accept`);
      setMessage({ type: 'success', text: res.data.message || 'Proyecto iniciado correctamente' });
      fetchEstimates();
      handleSelectEstimate(selectedEstimate);
    } catch (err) {
      setMessage({ type: 'error', text: err.response?.data?.message || 'No se pudo iniciar el proyecto' });
    }
  };

  const handleFinishProject = async (id) => {
    setMessage(null);
    try {
      const res = await api.put(`/estimates/${id}/finish`);
      setMessage({ type: 'success', text: res.data.message || 'Proyecto finalizado con éxito' });
      fetchEstimates();
      handleSelectEstimate(selectedEstimate);
    } catch (err) {
      setMessage({ type: 'error', text: err.response?.data?.message || 'No se pudo finalizar el proyecto' });
    }
  };

  const handleUploadDocument = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const data = new FormData();
    data.append('documents[0]', file);

    setUploadingDoc(true);
    setMessage(null);
    try {
      await api.post(`/estimates/${selectedEstimate.id}/documents`, data, {
        headers: { 'Content-Type': 'multipart/form-data' }
      });
      setMessage({ type: 'success', text: 'Documento adjuntado correctamente' });
      handleSelectEstimate(selectedEstimate);
    } catch (err) {
      setMessage({ type: 'error', text: err.response?.data?.message || 'Error al adjuntar documento' });
    } finally {
      setUploadingDoc(false);
    }
  };

  const handleDeleteDocument = async (docId) => {
    if (!window.confirm('¿Eliminar este documento?')) return;
    try {
      await api.delete(`/estimates/${selectedEstimate.id}/documents`, { data: { document_id: docId } });
      handleSelectEstimate(selectedEstimate);
    } catch (err) {
      alert(err.response?.data?.message || 'Error al eliminar documento');
    }
  };

  const filtered = estimates.filter(e => {
    const term = search.toLowerCase();
    return (
      (e.id && e.id.toString().includes(term)) ||
      (e.order_id && e.order_id.toString().includes(term)) ||
      (e.status && e.status.toString().includes(term))
    );
  });

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-slate-900 border border-slate-800 p-6 rounded-2xl">
        <div>
          <h1 className="text-2xl font-extrabold text-white tracking-tight flex items-center gap-3">
            <FileText className="w-7 h-7 text-indigo-400" />
            Estimaciones y Presupuestos
          </h1>
          <p className="text-slate-400 text-sm mt-1">
            Gestión de cotizaciones, documentos adjuntos y avance de proyectos
          </p>
        </div>
        <button
          onClick={fetchEstimates}
          className="p-2.5 bg-slate-800 hover:bg-slate-700 text-slate-300 rounded-xl transition-colors cursor-pointer border border-slate-700 self-start sm:self-auto"
        >
          <RefreshCw className={`w-5 h-5 ${loading ? 'animate-spin' : ''}`} />
        </button>
      </div>

      {/* Search */}
      <div className="relative max-w-md">
        <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-500">
          <Search className="w-4 h-4" />
        </div>
        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Buscar por N° estimación u orden..."
          className="w-full pl-10 pr-4 py-2.5 bg-slate-900 border border-slate-800 rounded-xl text-slate-100 placeholder-slate-500 text-sm focus:outline-hidden focus:border-indigo-500"
        />
      </div>

      {/* Grid of Estimates */}
      {loading ? (
        <div className="py-12 text-center text-slate-500">Cargando estimaciones...</div>
      ) : filtered.length === 0 ? (
        <div className="py-12 text-center text-slate-500 bg-slate-900/50 rounded-2xl border border-slate-800">
          No existen estimaciones registradas actualmente.
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((item) => (
            <div 
              key={item.id}
              onClick={() => handleSelectEstimate(item)}
              className="bg-slate-900 border border-slate-800 rounded-2xl p-6 space-y-4 hover:border-indigo-500/50 transition-all cursor-pointer shadow-lg group"
            >
              <div className="flex items-start justify-between">
                <div className="p-3 bg-indigo-600/10 text-indigo-400 rounded-xl border border-indigo-500/20 group-hover:bg-indigo-600 group-hover:text-white transition-colors">
                  <FileText className="w-6 h-6" />
                </div>
                <span className="text-xs font-semibold px-3 py-1 rounded-full bg-slate-800 text-indigo-300 border border-slate-700">
                  Orden #{item.order_id}
                </span>
              </div>

              <div>
                <h3 className="font-bold text-slate-100 text-lg group-hover:text-indigo-400 transition-colors">
                  Estimación #{item.id}
                </h3>
                <p className="text-xs text-slate-400 font-medium mt-1">
                  Monto / Total: <span className="text-emerald-400 font-bold">${item.total || item.amount || '0.00'}</span>
                </p>
              </div>

              <div className="pt-3 border-t border-slate-800 flex items-center justify-between text-xs">
                <span className="text-slate-400">Estado: {item.state || 'Pendiente'}</span>
                <span className="text-indigo-400 font-semibold flex items-center gap-1">
                  Ver Documentos →
                </span>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Estimate Modal */}
      {selectedEstimate && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-xs overflow-y-auto">
          <div className="bg-slate-900 border border-slate-800 rounded-2xl w-full max-w-xl overflow-hidden shadow-2xl p-6 space-y-6 my-8">
            <div className="flex items-center justify-between border-b border-slate-800 pb-4">
              <div>
                <h3 className="font-bold text-slate-100 text-xl">Estimación #{selectedEstimate.id}</h3>
                <p className="text-xs text-slate-400">Orden Asociada: #{selectedEstimate.order_id}</p>
              </div>
              <button 
                onClick={() => setSelectedEstimate(null)}
                className="text-slate-400 hover:text-slate-200"
              >
                ✕
              </button>
            </div>

            {message && (
              <div className={`p-3 rounded-xl text-xs flex items-center gap-2 ${message.type === 'success' ? 'bg-emerald-500/10 text-emerald-300 border border-emerald-500/20' : 'bg-rose-500/10 text-rose-300 border border-rose-500/20'}`}>
                {message.type === 'success' ? <CheckCircle className="w-4 h-4 shrink-0" /> : <AlertCircle className="w-4 h-4 shrink-0" />}
                <span>{message.text}</span>
              </div>
            )}

            {/* Quick Actions */}
            <div className="grid grid-cols-2 gap-3">
              <button
                onClick={() => handleStartProject(selectedEstimate.id)}
                className="flex items-center justify-center gap-2 px-4 py-2.5 bg-indigo-600 hover:bg-indigo-500 text-white rounded-xl text-xs font-semibold cursor-pointer shadow-lg shadow-indigo-600/30"
              >
                <Play className="w-4 h-4" />
                Iniciar Proyecto
              </button>

              <button
                onClick={() => handleFinishProject(selectedEstimate.id)}
                className="flex items-center justify-center gap-2 px-4 py-2.5 bg-emerald-600 hover:bg-emerald-500 text-white rounded-xl text-xs font-semibold cursor-pointer shadow-lg shadow-emerald-600/30"
              >
                <CheckCircle2 className="w-4 h-4" />
                Finalizar Proyecto
              </button>
            </div>

            {/* Documents Section */}
            <div className="pt-4 border-t border-slate-800 space-y-4">
              <div className="flex items-center justify-between">
                <h4 className="font-semibold text-slate-200 text-sm">Documentos y Archivos Adjuntos</h4>
                <label className="flex items-center gap-2 px-3 py-1.5 bg-slate-800 hover:bg-slate-700 text-slate-200 rounded-xl text-xs font-semibold cursor-pointer border border-slate-700">
                  <Upload className="w-4 h-4 text-emerald-400" />
                  {uploadingDoc ? 'Subiendo...' : 'Adjuntar Archivo'}
                  <input type="file" onChange={handleUploadDocument} className="hidden" />
                </label>
              </div>

              {!selectedEstimate.documents || selectedEstimate.documents.length === 0 ? (
                <div className="py-6 text-center text-slate-500 text-xs bg-slate-950 rounded-xl border border-slate-800">
                  No hay documentos subidos para esta estimación.
                </div>
              ) : (
                <div className="space-y-2">
                  {selectedEstimate.documents.map((doc, idx) => (
                    <div key={idx} className="flex items-center justify-between p-3 bg-slate-950 rounded-xl border border-slate-800 text-xs">
                      <span className="font-mono text-slate-300 truncate">{doc.name || doc.path || `Documento #${doc.id}`}</span>
                      <button
                        onClick={() => handleDeleteDocument(doc.id)}
                        className="text-rose-400 hover:text-rose-300 p-1"
                        title="Eliminar documento"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>

            <div className="pt-4 border-t border-slate-800 flex justify-end">
              <button
                onClick={() => setSelectedEstimate(null)}
                className="px-4 py-2 bg-slate-800 hover:bg-slate-700 text-slate-300 rounded-xl text-sm font-semibold cursor-pointer"
              >
                Cerrar
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
