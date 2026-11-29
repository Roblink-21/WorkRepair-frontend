import React, { useState, useEffect } from 'react';
import { User, Mail, Phone, MapPin, Building, Lock, Camera, CheckCircle, AlertCircle } from 'lucide-react';
import api from '../api/axios';
import { useAuth } from '../context/AuthContext';

export default function Profile() {

  const [avatarUrl, setAvatarUrl] = useState(null);
  const { user, updateUser } = useAuth();
  
  const [profileData, setProfileData] = useState({
    first_name: '',
    last_name: '',
    company: '',
    address: '',
    email: '',
    personal_phone: '',
    home_phone: '',
  });

  const [passwordData, setPasswordData] = useState({
    current_password: '',
    password: '',
    password_confirmation: '',
  });

  
  const [profileMessage, setProfileMessage] = useState(null);
  const [passwordMessage, setPasswordMessage] = useState(null);
  const [avatarMessage, setAvatarMessage] = useState(null);
  const [loading, setLoading] = useState(false);

  const parseStoredAvatar = (value) => {
  if (!value || value === "null" || value === "undefined") return null;

  try {
    const parsed = JSON.parse(value);
    return parsed ?? null;
  } catch {
    return value; // si ya viene como string puro, no falla
  }
};

useEffect(() => {
  if (user) {
    setProfileData({
      first_name: user.name || '',
      last_name: user.lastname || '',
      company: user.company || '',
      address: user.address || '',
      email: user.email || '',
      personal_phone: user.personal_phone || '',
      home_phone: user.home_phone || '',
    });
  }

  const storedAvatar = parseStoredAvatar(localStorage.getItem('avatar'));
  const avatarValue = user?.avatar ?? storedAvatar ?? null;

  if (typeof avatarValue === 'object') {
    setAvatarUrl(avatarValue.url || avatarValue.path || avatarValue.image || null);
  } else {
    setAvatarUrl(avatarValue);
  }
}, [user]);

 /*  useEffect(() => {
    if (user) {
      setProfileData({
        first_name: user.name || '',
        last_name: user.lastname || '',
        company: user.company || '',
        address: user.address || '',
        email: user.email || '',
        personal_phone: user.personal_phone || '',
        home_phone: user.home_phone || '',
      });
    }
  }, [user]);

  useEffect(() => {
const raw = localStorage.getItem('avatar') || null;
//console.log(JSON.parse(localStorage.getItem('avatar')));
  if (!raw || raw === 'null' || raw === 'undefined') return setAvatarUrl(null);

try {
  const parsed = JSON.parse(raw); // puede ser string, objeto o null
  //console.log("Parsed avatar from localStorage:", parsed);
  setAvatarUrl(parsed);
} catch (err) {
  console.warn('No se pudo parsear avatar desde localStorage', err);
  setAvatarUrl(null);
}
}, []);   */


  const handleProfileSubmit = async (e) => {
    e.preventDefault();
    setProfileMessage(null);
    setLoading(true);
    try {
      const res = await api.put('/update', profileData);
      setProfileMessage({ type: 'success', text: res.data.message || 'Perfil actualizado correctamente' });
      if (res.data.user) {
        updateUser(res.data.user);
      }
    } catch (err) {
      setProfileMessage({ type: 'error', text: err.response?.data?.message || 'Error al actualizar perfil' });
    } finally {
      setLoading(false);
    }
  };

  const handlePasswordSubmit = async (e) => {
    e.preventDefault();
    setPasswordMessage(null);
    setLoading(true);
    try {
      const res = await api.put('/updatePassword', passwordData);
      setPasswordMessage({ type: 'success', text: res.data.message || 'Contraseña actualizada' });
      setPasswordData({ current_password: '', password: '', password_confirmation: '' });
    } catch (err) {
      setPasswordMessage({ type: 'error', text: err.response?.data?.message || 'Error al actualizar contraseña' });
    } finally {
      setLoading(false);
    }
  };

  const handleAvatarChange = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const data = new FormData();
    data.append('image', file);

    setAvatarMessage(null);
    try {
      const res = await api.post('/updateAvatar', data, {
        headers: { 'Content-Type': 'multipart/form-data' }
      });
      setAvatarMessage({ type: 'success', text: 'Avatar actualizado' });
      if (res.data.user) {
        updateUser(res.data.user);
      }
    } catch (err) {
      setAvatarMessage({ type: 'error', text: err.response?.data?.message || 'Error al subir avatar' });
    }
  };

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
    <div className="space-y-8 max-w-4xl mx-auto">
      {/* Profile Header */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 flex flex-col sm:flex-row items-center gap-6">
        <div className="relative group">
          <div className="w-24 h-24 rounded-full bg-indigo-600/30 border-2 border-indigo-500/50 flex items-center justify-center text-indigo-300 font-extrabold text-3xl shadow-xl overflow-hidden">
             {avatarUrl ? (
              <img src={getUrl(avatarUrl)} alt="Avatar" className="w-full h-full object-cover" />
            ) : (
              <span>{user?.name ? user.name[0].toUpperCase() : 'U'}</span>
            ) } 
          </div>
          <label className="absolute bottom-0 right-0 p-2 bg-indigo-600 text-white rounded-full cursor-pointer shadow-lg hover:bg-indigo-500 transition-colors">
            <Camera className="w-4 h-4" />
            <input type="file" accept="image/*" onChange={handleAvatarChange} className="hidden" />
          </label>
        </div>

        <div className="text-center sm:text-left space-y-1">
          <h2 className="text-2xl font-extrabold text-white">
            {user?.name } {user?.lastname}
          </h2>
          <p className="text-sm text-indigo-400 font-semibold">{user?.company || 'Empresa no especificada'}</p>
          <p className="text-xs text-slate-400">{user?.email}</p>
        </div>

        {avatarMessage && (
          <div className="sm:ml-auto text-xs px-3 py-1.5 rounded-xl bg-slate-950 border border-slate-800 text-slate-300">
            {avatarMessage.text}
          </div>
        )}
      </div>

      {/* Main Grid: Data & Password */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Personal Details Form */}
        <div className="lg:col-span-2 bg-slate-900 border border-slate-800 rounded-2xl p-6 space-y-6">
          <h3 className="text-lg font-bold text-slate-100 flex items-center gap-2 border-b border-slate-800 pb-3">
            <User className="w-5 h-5 text-indigo-400" />
            Información del Perfil
          </h3>

          {profileMessage && (
            <div className={`p-3 rounded-xl text-xs flex items-center gap-2 ${profileMessage.type === 'success' ? 'bg-emerald-500/10 text-emerald-300 border border-emerald-500/20' : 'bg-rose-500/10 text-rose-300 border border-rose-500/20'}`}>
              {profileMessage.type === 'success' ? <CheckCircle className="w-4 h-4 shrink-0" /> : <AlertCircle className="w-4 h-4 shrink-0" />}
              <span>{profileMessage.text}</span>
            </div>
          )}

          <form onSubmit={handleProfileSubmit} className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-slate-300 uppercase mb-1">Nombre</label>
                <input
                  type="text"
                  value={profileData.first_name}
                  onChange={(e) => setProfileData({ ...profileData, first_name: e.target.value })}
                  className="w-full px-3.5 py-2.5 bg-slate-950 border border-slate-800 rounded-xl text-slate-100 text-sm focus:border-indigo-500"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-300 uppercase mb-1">Apellido</label>
                <input
                  type="text"
                  value={profileData.last_name}
                  onChange={(e) => setProfileData({ ...profileData, last_name: e.target.value })}
                  className="w-full px-3.5 py-2.5 bg-slate-950 border border-slate-800 rounded-xl text-slate-100 text-sm focus:border-indigo-500"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-slate-300 uppercase mb-1">Empresa</label>
                <input
                  type="text"
                  value={profileData.company}
                  onChange={(e) => setProfileData({ ...profileData, company: e.target.value })}
                  className="w-full px-3.5 py-2.5 bg-slate-950 border border-slate-800 rounded-xl text-slate-100 text-sm focus:border-indigo-500"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-300 uppercase mb-1">Correo Electrónico</label>
                <input
                  type="email"
                  value={profileData.email}
                  onChange={(e) => setProfileData({ ...profileData, email: e.target.value })}
                  className="w-full px-3.5 py-2.5 bg-slate-950 border border-slate-800 rounded-xl text-slate-100 text-sm focus:border-indigo-500"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-slate-300 uppercase mb-1">Teléfono Personal</label>
                <input
                  type="text"
                  value={profileData.personal_phone}
                  onChange={(e) => setProfileData({ ...profileData, personal_phone: e.target.value })}
                  className="w-full px-3.5 py-2.5 bg-slate-950 border border-slate-800 rounded-xl text-slate-100 text-sm focus:border-indigo-500"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-300 uppercase mb-1">Teléfono Convencional</label>
                <input
                  type="text"
                  value={profileData.home_phone}
                  onChange={(e) => setProfileData({ ...profileData, home_phone: e.target.value })}
                  className="w-full px-3.5 py-2.5 bg-slate-950 border border-slate-800 rounded-xl text-slate-100 text-sm focus:border-indigo-500"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-300 uppercase mb-1">Dirección</label>
              <input
                type="text"
                value={profileData.address}
                onChange={(e) => setProfileData({ ...profileData, address: e.target.value })}
                className="w-full px-3.5 py-2.5 bg-slate-950 border border-slate-800 rounded-xl text-slate-100 text-sm focus:border-indigo-500"
              />
            </div>

            <div className="pt-3 flex justify-end">
              <button
                type="submit"
                disabled={loading}
                className="px-5 py-2.5 bg-indigo-600 hover:bg-indigo-500 text-white rounded-xl text-sm font-semibold cursor-pointer shadow-lg shadow-indigo-600/30 disabled:opacity-50"
              >
                Guardar Perfil
              </button>
            </div>
          </form>
        </div>

        {/* Change Password Form */}
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 space-y-6">
          <h3 className="text-lg font-bold text-slate-100 flex items-center gap-2 border-b border-slate-800 pb-3">
            <Lock className="w-5 h-5 text-indigo-400" />
            Cambiar Contraseña
          </h3>

          {passwordMessage && (
            <div className={`p-3 rounded-xl text-xs flex items-center gap-2 ${passwordMessage.type === 'success' ? 'bg-emerald-500/10 text-emerald-300 border border-emerald-500/20' : 'bg-rose-500/10 text-rose-300 border border-rose-500/20'}`}>
              {passwordMessage.type === 'success' ? <CheckCircle className="w-4 h-4 shrink-0" /> : <AlertCircle className="w-4 h-4 shrink-0" />}
              <span>{passwordMessage.text}</span>
            </div>
          )}

          <form onSubmit={handlePasswordSubmit} className="space-y-4">
            <div>
              <label className="block text-xs font-semibold text-slate-300 uppercase mb-1">Contraseña Actual</label>
              <input
                type="password"
                required
                value={passwordData.current_password}
                onChange={(e) => setPasswordData({ ...passwordData, current_password: e.target.value })}
                className="w-full px-3.5 py-2.5 bg-slate-950 border border-slate-800 rounded-xl text-slate-100 text-sm focus:border-indigo-500"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-300 uppercase mb-1">Nueva Contraseña</label>
              <input
                type="password"
                required
                value={passwordData.password}
                onChange={(e) => setPasswordData({ ...passwordData, password: e.target.value })}
                className="w-full px-3.5 py-2.5 bg-slate-950 border border-slate-800 rounded-xl text-slate-100 text-sm focus:border-indigo-500"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-300 uppercase mb-1">Confirmar Nueva Contraseña</label>
              <input
                type="password"
                required
                value={passwordData.password_confirmation}
                onChange={(e) => setPasswordData({ ...passwordData, password_confirmation: e.target.value })}
                className="w-full px-3.5 py-2.5 bg-slate-950 border border-slate-800 rounded-xl text-slate-100 text-sm focus:border-indigo-500"
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full py-2.5 bg-slate-800 hover:bg-slate-700 text-slate-100 rounded-xl text-sm font-semibold cursor-pointer border border-slate-700 disabled:opacity-50"
            >
              Actualizar Contraseña
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
