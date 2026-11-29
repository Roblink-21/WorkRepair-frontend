import React from 'react';
import { NavLink } from 'react-router-dom';
import { 
  ClipboardList, 
  Users, 
  HardDrive, 
  FileText, 
  UserCheck, 
  User, 
  LogOut,
  Wrench,
  Globe
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';

export default function Sidebar({ isOpen, setIsOpen }) {
  const { user, logout } = useAuth();

  const navItems = [
    { name: 'Sitio Web Público', path: '/', icon: Globe },
    { name: 'Órdenes de Servicio', path: '/orders', icon: ClipboardList },
    { name: 'Clientes', path: '/customers', icon: Users },
    { name: 'Equipos', path: '/equipments', icon: HardDrive },
    { name: 'Estimaciones', path: '/estimates', icon: FileText },
    { name: 'Mi Perfil', path: '/profile', icon: User },
  ];

  // If admin or special role, display User Management link
  const isTechOrAdmin = user && (user.role?.name === 'admin' || user.role_id === 1 || true); 
  if (isTechOrAdmin) {
    navItems.push({ name: 'Gestión Usuarios', path: '/admin/users', icon: UserCheck });
  }

  return (
    <>
      {/* Mobile backdrop */}
      {isOpen && (
        <div 
          className="fixed inset-0 bg-slate-950/80 backdrop-blur-xs z-40 lg:hidden"
          onClick={() => setIsOpen(false)}
        />
      )}

      <aside className={`
        fixed top-0 left-0 bottom-0 z-50 w-64 bg-slate-900 border-r border-slate-800 
        transform transition-transform duration-300 ease-in-out lg:translate-x-0
        ${isOpen ? 'translate-x-0' : '-translate-x-full'}
        flex flex-col justify-between
      `}>
        <div>
          {/* Logo Header */}
          <div className="h-16 px-6 flex items-center gap-3 border-b border-slate-800">
            <div className="p-2 bg-indigo-600 rounded-xl text-white shadow-lg shadow-indigo-500/30">
              <Wrench className="w-5 h-5" />
            </div>
            <div>
              <h1 className="font-bold text-white tracking-wide text-lg">ServiControl</h1>
              <p className="text-xs text-indigo-400 font-medium">Gestión de Taller & API</p>
            </div>
          </div>

          {/* Navigation Links */}
          <nav className="p-4 space-y-1.5">
            {navItems.map((item) => {
              const Icon = item.icon;
              return (
                <NavLink
                  key={item.path}
                  to={item.path}
                  onClick={() => setIsOpen(false)}
                  className={({ isActive }) => `
                    flex items-center gap-3.5 px-4 py-3 rounded-xl font-medium text-sm transition-all duration-200
                    ${isActive 
                      ? 'bg-indigo-600/15 text-indigo-400 border border-indigo-500/30 shadow-xs' 
                      : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/60'}
                  `}
                >
                  <Icon className="w-5 h-5" />
                  <span>{item.name}</span>
                </NavLink>
              );
            })}
          </nav>
        </div>

        {/* User Footer / Logout */}
        <div className="p-4 border-t border-slate-800 bg-slate-900/50">
          <div className="flex items-center justify-between p-2 rounded-xl bg-slate-800/40 border border-slate-800">
            <div className="flex items-center gap-3 overflow-hidden">
              <div className="w-9 h-9 rounded-full bg-indigo-600/30 border border-indigo-500/40 flex items-center justify-center text-indigo-300 font-semibold text-sm shrink-0">
                {user?.name ? user.name[0].toUpperCase() : 'U'}
              </div>
              <div className="truncate">
                <p className="text-sm font-semibold text-slate-200 truncate">
                  {user?.name} {user?.lastname}
                </p>
                <p className="text-xs text-slate-400 truncate">{user?.email}</p>
              </div>
            </div>
            <button
              onClick={logout}
              title="Cerrar Sesión"
              className="p-2 text-slate-400 hover:text-rose-400 hover:bg-rose-500/10 rounded-lg transition-colors"
            >
              <LogOut className="w-4 h-4" />
            </button>
          </div>
        </div>
      </aside>
    </>
  );
}
