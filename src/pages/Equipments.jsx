import React, { useState, useEffect } from 'react';
import { HardDrive, Search, Edit3, Image as ImageIcon, Upload, Trash2, RefreshCw, AlertCircle, CheckCircle } from 'lucide-react';
import api from '../api/axios';

export default function Equipments() {
  const [equipments, setEquipments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [selectedEquipment, setSelectedEquipment] = useState(null);
  const [isEditing, setIsEditing] = useState(false);
  
  const [formData, setFormData] = useState({
    name: '',
    codeEquipment: '',
    typeEquipment: '',
    brand: '',
    model: '',
  });

  const [images, setImages] = useState([]);
  const [uploadingImage, setUploadingImage] = useState(false);
  const [message, setMessage] = useState(null);

  const normalizeEquipmentList = (payload) => {
  if (Array.isArray(payload)) return payload;

  if (payload && Array.isArray(payload.equipments)) return payload.equipments;
  if (payload && Array.isArray(payload.data)) return payload.data;
  if (payload && Array.isArray(payload.Equipment)) return payload.Equipment;

  return [];
 }; 

  /* const fetchEquipments = async () => {
    setLoading(true);
    try {
      const res = await api.get('/equipments');
      setEquipments(res.data.equipments || res.data || []);
    } catch (err) {
      console.error("Error al cargar equipos", err);
    } finally {
      setLoading(false);
    }
  }; */

  const fetchEquipments = async () => {
  setLoading(true);

  try {
    const res = await api.get('/equipments');
    const rows = normalizeEquipmentList(res.data);
    setEquipments(rows);
  } catch (err) {
    console.error("Error al cargar equipos", err);
    setEquipments([]);
  } finally {
    setLoading(false);
  }
};

  useEffect(() => {
    fetchEquipments();
  }, []);

  const handleSelectEquipment = async (item) => {
    setSelectedEquipment(item);
    setIsEditing(false);
    setMessage(null);
    setFormData({
      name: item.name || '',
      codeEquipment: item.codeEquipment || '',
      typeEquipment: item.typeEquipment || '',
      brand: item.brand || '',
      model: item.model || '',
    });

    try {
      const res = await api.get(`/equipments/${item.id}`);
      if (res.data.equipment) {
        setSelectedEquipment(res.data.equipment);
        setImages(res.data.equipment.images || []);
      }
    } catch (err) {
      console.warn("Could not fetch detailed equipment images", err);
    }
  };

  const handleUpdateEquipment = async (e) => {
    e.preventDefault();
    setMessage(null);
    try {
      const res = await api.put(`/equipments/update/${selectedEquipment.id}`, formData);
      setMessage({ type: 'success', text: res.data.message || 'Equipo actualizado con éxito' });
      fetchEquipments();
      setIsEditing(false);
    } catch (err) {
      setMessage({ type: 'error', text: err.response?.data?.message || 'Error al actualizar equipo' });
    }
  };

  const handleUploadImage = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const data = new FormData();
    data.append('image[0]', file);

    setUploadingImage(true);
    setMessage(null);
    try {
      const res = await api.post(`/equipments/${selectedEquipment.id}/images`, data, {
        headers: { 'Content-Type': 'multipart/form-data' }
      });
      setMessage({ type: 'success', text: 'Imagen subida correctamente' });
      handleSelectEquipment(selectedEquipment);
    } catch (err) {
      setMessage({ type: 'error', text: err.response?.data?.message || 'Error al subir imagen' });
    } finally {
      setUploadingImage(false);
    }
  };

  const handleDeleteImage = async (imageId) => {
    if (!window.confirm('¿Eliminar esta imagen del equipo?')) return;
    try {
      await api.delete(`/equipments/${selectedEquipment.id}/images`, { data: { image_id: imageId } });
      handleSelectEquipment(selectedEquipment);
    } catch (err) {
      alert(err.response?.data?.message || 'Error al eliminar imagen');
    }
  };

  const filtered = equipments.filter(e => {
    const term = search.toLowerCase();
    return (
      (e.name && e.name.toLowerCase().includes(term)) ||
      (e.codeEquipment && e.codeEquipment.toLowerCase().includes(term)) ||
      (e.brand && e.brand.toLowerCase().includes(term)) ||
      (e.model && e.model.toLowerCase().includes(term))
    );
  });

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
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-slate-900 border border-slate-800 p-6 rounded-2xl">
        <div>
          <h1 className="text-2xl font-extrabold text-white tracking-tight flex items-center gap-3">
            <HardDrive className="w-7 h-7 text-indigo-400" />
            Inventario de Equipos
          </h1>
          <p className="text-slate-400 text-sm mt-1">
            Equipos registrados y mantenidos por el usuario
          </p>
        </div>
        <button
          onClick={fetchEquipments}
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
          placeholder="Buscar por equipo, código, marca o modelo..."
          className="w-full pl-10 pr-4 py-2.5 bg-slate-900 border border-slate-800 rounded-xl text-slate-100 placeholder-slate-500 text-sm focus:outline-hidden focus:border-indigo-500"
        />
      </div>

      {/* Grid of Equipments */}
      {loading ? (
        <div className="py-12 text-center text-slate-500">Cargando inventario de equipos...</div>
      ) : filtered.length === 0 ? (
        <div className="py-12 text-center text-slate-500 bg-slate-900/50 rounded-2xl border border-slate-800">
          No se encontraron equipos registrados.
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((item) => (
            <div 
              key={item.id}
              onClick={() => handleSelectEquipment(item)}
              className="bg-slate-900 border border-slate-800 rounded-2xl p-6 space-y-4 hover:border-indigo-500/50 transition-all cursor-pointer shadow-lg group"
            >
              <div className="flex items-start justify-between">
                <div className="p-3 bg-indigo-600/10 text-indigo-400 rounded-xl border border-indigo-500/20 group-hover:bg-indigo-600 group-hover:text-white transition-colors">
                  <HardDrive className="w-6 h-6" />
                </div>
                <span className="text-xs font-mono px-2.5 py-1 bg-slate-800 text-slate-300 rounded-full border border-slate-700">
                  {item.codeEquipment}
                </span>
              </div>

              <div>
                <h3 className="font-bold text-slate-100 text-lg group-hover:text-indigo-400 transition-colors">
                  {item.name}
                </h3>
                <p className="text-xs text-slate-400 font-medium">
                  {item.typeEquipment} • {item.brand} {item.model}
                </p>
              </div>

              <div className="pt-3 border-t border-slate-800 flex items-center justify-between text-xs text-slate-400">
                <span>Cliente ID: #{item.customer_id}</span>
                <span className="text-indigo-400 font-semibold flex items-center gap-1">
                  Ver Detalles & Imágenes →
                </span>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Equipment Detail Modal */}
      {selectedEquipment && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-xs overflow-y-auto">
          <div className="bg-slate-900 border border-slate-800 rounded-2xl w-full max-w-2xl overflow-hidden shadow-2xl p-6 space-y-6 my-8">
            <div className="flex items-center justify-between border-b border-slate-800 pb-4">
              <div>
                <h3 className="font-bold text-slate-100 text-xl">{selectedEquipment.name}</h3>
                <span className="text-xs font-mono text-indigo-400">{selectedEquipment.codeEquipment}</span>
              </div>
              <button 
                onClick={() => setSelectedEquipment(null)}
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

            {/* Editable Info Form */}
            <form onSubmit={handleUpdateEquipment} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-300 uppercase mb-1">Nombre Equipo</label>
                  <input
                    type="text"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full px-3 py-2 bg-slate-950 border border-slate-800 rounded-xl text-slate-100 text-sm focus:border-indigo-500"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-300 uppercase mb-1">Código Equipo</label>
                  <input
                    type="text"
                    value={formData.codeEquipment}
                    onChange={(e) => setFormData({ ...formData, codeEquipment: e.target.value })}
                    className="w-full px-3 py-2 bg-slate-950 border border-slate-800 rounded-xl text-slate-100 text-sm focus:border-indigo-500"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-300 uppercase mb-1">Tipo</label>
                  <input
                    type="text"
                    value={formData.typeEquipment}
                    onChange={(e) => setFormData({ ...formData, typeEquipment: e.target.value })}
                    className="w-full px-3 py-2 bg-slate-950 border border-slate-800 rounded-xl text-slate-100 text-sm focus:border-indigo-500"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-300 uppercase mb-1">Marca</label>
                  <input
                    type="text"
                    value={formData.brand}
                    onChange={(e) => setFormData({ ...formData, brand: e.target.value })}
                    className="w-full px-3 py-2 bg-slate-950 border border-slate-800 rounded-xl text-slate-100 text-sm focus:border-indigo-500"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-300 uppercase mb-1">Modelo</label>
                  <input
                    type="text"
                    value={formData.model}
                    onChange={(e) => setFormData({ ...formData, model: e.target.value })}
                    className="w-full px-3 py-2 bg-slate-950 border border-slate-800 rounded-xl text-slate-100 text-sm focus:border-indigo-500"
                  />
                </div>
              </div>

              <div className="flex justify-end">
                <button
                  type="submit"
                  className="px-4 py-2 bg-indigo-600 hover:bg-indigo-500 text-white rounded-xl text-sm font-semibold cursor-pointer"
                >
                  Guardar Especificaciones
                </button>
              </div>
            </form>

            {/* Images Section */}
            <div className="pt-4 border-t border-slate-800 space-y-4">
              <div className="flex items-center justify-between">
                <h4 className="font-semibold text-slate-200 text-sm flex items-center gap-2">
                  <ImageIcon className="w-4 h-4 text-indigo-400" />
                  Galería de Fotos del Equipo
                </h4>
                <label className="flex items-center gap-2 px-3 py-1.5 bg-slate-800 hover:bg-slate-700 text-slate-200 rounded-xl text-xs font-semibold cursor-pointer border border-slate-700">
                  <Upload className="w-4 h-4 text-emerald-400" />
                  {uploadingImage ? 'Subiendo...' : 'Subir Foto'}
                  <input type="file" accept="image/*" onChange={handleUploadImage} className="hidden" />
                </label>
              </div>

              {images.length === 0 ? (
                <div className="py-6 text-center text-slate-500 text-xs bg-slate-950 rounded-xl border border-slate-800">
                  Sin imágenes adjuntas a este equipo
                </div>
              ) : (
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                  {images.map((img, idx) => (
                    <div key={idx} className="relative group rounded-xl overflow-hidden border border-slate-800 bg-slate-950 aspect-video">
                      <img 
                        src={getUrl(img.path || img.url)}
                        alt="Equipo" 
                        className="w-full h-full object-cover" 
                      />
                     
                      <button
                        onClick={() => handleDeleteImage(img.id)}
                        className="absolute top-2 right-2 p-1.5 bg-rose-600 text-white rounded-lg opacity-0 group-hover:opacity-100 transition-opacity"
                        title="Eliminar imagen"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                      
                    </div>

                  ))}
                </div>

                 
              )}
            </div>
            <div className="pt-4 border-t border-slate-800 flex justify-end">
              <button
                onClick={() => setSelectedEquipment(null)}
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
