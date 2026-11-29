import React, { useState, useEffect } from 'react';
import { UserCheck, Shield, UserX, Search, RefreshCw, AlertCircle, CheckCircle } from 'lucide-react';
import api from '../api/axios';

export default function AdminUsers() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [filterTechnicalOnly, setFilterTechnicalOnly] = useState(false);
  const [message, setMessage] = useState(null);

  const fetchUsers = async () => {
    setLoading(true);
    try {
      const endpoint = filterTechnicalOnly ? '/users/technical' : '/users';
      const res = await api.get(endpoint);
      setUsers(res.data.users || res.data || []);
    } catch (err) {
      console.error("Error al cargar usuarios de administración", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, [filterTechnicalOnly]);

  const handleChangeRole = async (id) => {
    if (!window.confirm('¿Cambiar el rol de este usuario técnico a Empresa?')) return;
    setMessage(null);
    try {
      const res = await api.put(`/users/${id}/change-role`);
      setMessage({ type: 'success', text: res.data.message || 'Rol modificado con éxito' });
      fetchUsers();
    } catch (err) {
      setMessage({ type: 'error', text: err.response?.data?.message || 'Error al cambiar rol' });
    }
  };

  const handleDeactivate = async (id) => {
    if (!window.confirm('¿Desactivar el acceso de este usuario?')) return;
    setMessage(null);
    try {
      const res = await api.put(`/users/${id}/desactivate`);
      setMessage({ type: 'success', text: res.data.message || 'Usuario desactivado' });
      fetchUsers();
    } catch (err) {
      setMessage({ type: 'error', text: err.response?.data?.message || 'Error al desactivar usuario' });
    }
  };

  const filtered = users.filter(u => {
    const term = search.toLowerCase();
    return (
      (u.first_name && u.first_name.toLowerCase().includes(term)) ||
      (u.last_name && u.last_name.toLowerCase().includes(term)) ||
      (u.email && u.email.toLowerCase().includes(term)) ||
      (u.company && u.company.toLowerCase().includes(term))
    );
  });

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-slate-900 border border-slate-800 p-6 rounded-2xl">
        <div>
          <h1 className="text-2xl font-extrabold text-white tracking-tight flex items-center gap-3">
            <UserCheck className="w-7 h-7 text-indigo-400" />
            Gestión de Usuarios (Admin)
          </h1>
          <p className="text-slate-400 text-sm mt-1">
            Administración de cuentas técnicas, cambio de roles y desactivación
          </p>
        </div>
        <div className="flex items-center gap-3">
          <button
            onClick={() => setFilterTechnicalOnly(!filterTechnicalOnly)}
            className={`px-3 py-2 rounded-xl text-xs font-semibold border cursor-pointer transition-colors ${filterTechnicalOnly ? 'bg-indigo-600/20 text-indigo-300 border-indigo-500/40' : 'bg-slate-800 text-slate-400 border-slate-700'}`}
          >
            {filterTechnicalOnly ? 'Ver Todos los Usuarios' : 'Filtrar Solo Técnicos'}
          </button>
          <button
            onClick={fetchUsers}
            className="p-2.5 bg-slate-800 hover:bg-slate-700 text-slate-300 rounded-xl transition-colors cursor-pointer border border-slate-700"
          >
            <RefreshCw className={`w-5 h-5 ${loading ? 'animate-spin' : ''}`} />
          </button>
        </div>
      </div>

      {message && (
        <div className={`p-4 rounded-xl text-xs flex items-center gap-2 ${message.type === 'success' ? 'bg-emerald-500/10 text-emerald-300 border border-emerald-500/20' : 'bg-rose-500/10 text-rose-300 border border-rose-500/20'}`}>
          {message.type === 'success' ? <CheckCircle className="w-4 h-4 shrink-0" /> : <AlertCircle className="w-4 h-4 shrink-0" />}
          <span>{message.text}</span>
        </div>
      )}

      {/* Search */}
      <div className="relative max-w-md">
        <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-500">
          <Search className="w-4 h-4" />
        </div>
        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Buscar por usuario, correo o empresa..."
          className="w-full pl-10 pr-4 py-2.5 bg-slate-900 border border-slate-800 rounded-xl text-slate-100 placeholder-slate-500 text-sm focus:outline-hidden focus:border-indigo-500"
        />
      </div>

      {/* Table */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden shadow-xl">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-950/60 border-b border-slate-800 text-slate-400 text-xs uppercase font-semibold">
                <th className="py-4 px-6">Usuario</th>
                <th className="py-4 px-6">Empresa</th>
                <th className="py-4 px-6">Contacto</th>
                <th className="py-4 px-6">Estado</th>
                <th className="py-4 px-6 text-right">Acciones</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/60 text-sm">
              {loading ? (
                <tr>
                  <td colSpan={5} className="py-8 text-center text-slate-500">Cargando lista de usuarios...</td>
                </tr>
              ) : filtered.length === 0 ? (
                <tr>
                  <td colSpan={5} className="py-8 text-center text-slate-500">No se encontraron usuarios.</td>
                </tr>
              ) : (
                filtered.map((u) => (
                  <tr key={u.id} className="hover:bg-slate-800/30 transition-colors">
                    <td className="py-4 px-6">
                      <div className="font-bold text-slate-100">{u.first_name} {u.last_name}</div>
                      <div className="text-xs text-slate-400">{u.email}</div>
                    </td>
                    <td className="py-4 px-6 text-slate-300 font-medium">
                      {u.company || 'Sin Empresa'}
                    </td>
                    <td className="py-4 px-6 text-xs text-slate-400">
                      <div>Pers: {u.personal_phone || 'N/A'}</div>
                      <div>Conv: {u.home_phone || 'N/A'}</div>
                    </td>
                    <td className="py-4 px-6">
                      <span className={`px-2.5 py-1 rounded-full text-xs font-semibold border ${u.state == 1 ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20' : 'bg-rose-500/10 text-rose-400 border-rose-500/20'}`}>
                        {u.state == 1 ? 'Activo' : 'Inactivo'}
                      </span>
                    </td>
                    <td className="py-4 px-6 text-right space-x-2">
                      <button
                        onClick={() => handleChangeRole(u.id)}
                        className="px-3 py-1.5 bg-indigo-600/20 hover:bg-indigo-600 text-indigo-300 hover:text-white rounded-lg text-xs font-semibold border border-indigo-500/30 transition-colors cursor-pointer"
                        title="Cambiar rol a Empresa"
                      >
                        Cambiar Rol
                      </button>
                      <button
                        onClick={() => handleDeactivate(u.id)}
                        className="px-3 py-1.5 bg-rose-600/20 hover:bg-rose-600 text-rose-300 hover:text-white rounded-lg text-xs font-semibold border border-rose-500/30 transition-colors cursor-pointer"
                        title="Desactivar cuenta"
                      >
                        Desactivar
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
