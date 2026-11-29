import React, { useState, useEffect } from 'react';
import { 
  ClipboardList, 
  Plus, 
  Clock, 
  CheckCircle2, 
  XCircle, 
  PlayCircle, 
  Search, 
  Eye, 
  Ban,
  RefreshCw,
  Share2,
  Link2
} from 'lucide-react';
import api from '../api/axios';
import CreateOrderModal from '../components/CreateOrderModal';
import ShareOrderModal from '../components/ShareOrderModal';

export default function Orders() {
  const [ordersData, setOrdersData] = useState({
    created: [],
    progress: [],
    finished: [],
    cancelled: [],
  });
  const [publicLinksMap, setPublicLinksMap] = useState({});
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [modalOpen, setModalOpen] = useState(false);
  const [selectedOrder, setSelectedOrder] = useState(null);
  const [sharingOrder, setSharingOrder] = useState(null);

  const fetchOrders = async () => {
    setLoading(true);
    try {
      const res = await api.get('/orders');
      const data = res.data;

      setOrdersData({
        created: Array.isArray(data.created) ? data.created : [],
        progress: Array.isArray(data.progress) ? data.progress : [],
        finished: Array.isArray(data.finished) ? data.finished : [],
        cancelled: Array.isArray(data.cancelled) ? data.cancelled : [],
      });
    } catch (err) {
      console.error("Error al cargar órdenes", err);
    } finally {
      setLoading(false);
    }
  };

  const fetchPublicLinks = async () => {
    try {
      const res = await api.get('/public-order-links');
      const linksArray = res.data.links || [];
      const map = {};
      linksArray.forEach((link) => {
        if (link.is_active) {
          map[link.order_id] = link;
        }
      });
      setPublicLinksMap(map);
    } catch (err) {
      console.warn("No se pudieron cargar los links públicos", err);
    }
  };

  const handleRefresh = async () => {
    await Promise.all([fetchOrders(), fetchPublicLinks()]);
  };

  useEffect(() => {
    fetchOrders();
    fetchPublicLinks();
  }, []);

  const handleCancelOrder = async (id) => {
    if (!window.confirm('¿Estás seguro de que deseas cancelar esta orden de servicio?')) return;
    try {
      await api.put(`/orders/${id}/cancel`);
      fetchOrders();
    } catch (err) {
      alert(err.response?.data?.message || 'No se pudo cancelar la orden');
    }
  };

  const columns = [
    { key: 'created', title: 'Nuevas / Creadas', icon: Clock, color: 'indigo', statusBadge: 'bg-indigo-500/10 text-indigo-400 border-indigo-500/20' },
    { key: 'progress', title: 'En Progreso', icon: PlayCircle, color: 'amber', statusBadge: 'bg-amber-500/10 text-amber-400 border-amber-500/20' },
    { key: 'finished', title: 'Finalizadas', icon: CheckCircle2, color: 'emerald', statusBadge: 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20' },
    { key: 'cancelled', title: 'Canceladas', icon: XCircle, color: 'rose', statusBadge: 'bg-rose-500/10 text-rose-400 border-rose-500/20' },
  ];

  const filterOrders = (list) => {
    if (!search.trim()) return list;
    return list.filter(o => 
      (o.name && o.name.toLowerCase().includes(search.toLowerCase())) ||
      (o.description_trouble && o.description_trouble.toLowerCase().includes(search.toLowerCase())) ||
      (o.id && o.id.toString().includes(search))
    );
  };

  return (
    <div className="space-y-6">
      {/* Top Banner & Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-slate-900 border border-slate-800 p-6 rounded-2xl">
        <div>
          <h1 className="text-2xl font-extrabold text-white tracking-tight flex items-center gap-3">
            <ClipboardList className="w-7 h-7 text-indigo-400" />
            Órdenes de Servicio
          </h1>
          <p className="text-slate-400 text-sm mt-1">
            Gestiona el flujo de trabajo de reparaciones y mantenimientos del taller
          </p>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={handleRefresh}
            className="p-2.5 bg-slate-800 hover:bg-slate-700 text-slate-300 rounded-xl transition-colors cursor-pointer border border-slate-700"
            title="Recargar órdenes y enlaces"
          >
            <RefreshCw className={`w-5 h-5 ${loading ? 'animate-spin' : ''}`} />
          </button>
          <button
            onClick={() => setModalOpen(true)}
            className="flex items-center gap-2 px-4 py-2.5 bg-indigo-600 hover:bg-indigo-500 text-white font-semibold rounded-xl text-sm transition-all duration-200 cursor-pointer shadow-lg shadow-indigo-600/30"
          >
            <Plus className="w-5 h-5" />
            Nueva Orden
          </button>
        </div>
      </div>

      {/* Filter / Search Bar */}
      <div className="relative max-w-md">
        <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-500">
          <Search className="w-4 h-4" />
        </div>
        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Buscar por nombre, código o problema..."
          className="w-full pl-10 pr-4 py-2.5 bg-slate-900 border border-slate-800 rounded-xl text-slate-100 placeholder-slate-500 text-sm focus:outline-hidden focus:border-indigo-500"
        />
      </div>

      {/* Kanban Board */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {columns.map((col) => {
          const Icon = col.icon;
          const items = filterOrders(ordersData[col.key]);

          return (
            <div key={col.key} className="bg-slate-900/60 border border-slate-800/80 rounded-2xl flex flex-col min-h-[500px] overflow-hidden">
              {/* Column Header */}
              <div className="p-4 border-b border-slate-800/80 flex items-center justify-between bg-slate-900/80">
                <div className="flex items-center gap-2.5">
                  <Icon className="w-5 h-5 text-slate-400" />
                  <h3 className="font-bold text-slate-200 text-sm">{col.title}</h3>
                </div>
                <span className={`px-2.5 py-0.5 rounded-full text-xs font-semibold border ${col.statusBadge}`}>
                  {items.length}
                </span>
              </div>

              {/* Items List */}
              <div className="p-3 flex-1 space-y-3 overflow-y-auto">
                {loading ? (
                  <div className="py-8 text-center text-slate-500 text-xs">Cargando...</div>
                ) : items.length === 0 ? (
                  <div className="py-12 text-center text-slate-500 text-xs italic">
                    Sin registros
                  </div>
                ) : (
                  items.map((order) => {
                    const hasActiveLink = Boolean(publicLinksMap[order.id]);

                    return (
                      <div 
                        key={order.id}
                        className="bg-slate-900 border border-slate-800 rounded-xl p-4 space-y-3 hover:border-slate-700 transition-all shadow-xs group"
                      >
                        <div className="flex items-start justify-between gap-2">
                          <div className="flex items-center gap-2">
                            <span className="text-xs font-mono font-bold text-indigo-400">
                              #{order.id}
                            </span>
                            {hasActiveLink && (
                              <span 
                                className="inline-flex items-center gap-1 text-[10px] font-bold text-emerald-400 bg-emerald-500/10 border border-emerald-500/20 px-2 py-0.5 rounded-full" 
                                title="Esta orden tiene un link público establecido y activo"
                              >
                                <Link2 className="w-3 h-3" />
                                Link Activo
                              </span>
                            )}
                          </div>
                          <span className="text-[10px] text-slate-500 font-medium">
                            {order.entry_date}
                          </span>
                        </div>

                        <h4 className="font-semibold text-slate-100 text-sm line-clamp-1">
                          {order.name}
                        </h4>

                        <p className="text-xs text-slate-400 line-clamp-2 leading-relaxed">
                          {order.description_trouble || 'Sin descripción adicional'}
                        </p>

                        <div className="pt-2 border-t border-slate-800/60 flex items-center justify-between text-xs">
                          <div className="flex items-center gap-3">
                            <button
                              onClick={() => setSelectedOrder(order)}
                              className="flex items-center gap-1.5 text-indigo-400 hover:text-indigo-300 font-medium cursor-pointer"
                            >
                              <Eye className="w-3.5 h-3.5" />
                              <span>Ver Detalle</span>
                            </button>

                            <button
                              onClick={() => setSharingOrder(order)}
                              title={hasActiveLink ? "Ver y compartir enlace ya establecido" : "Generar enlace público de seguimiento"}
                              className={`flex items-center gap-1 font-medium transition-colors cursor-pointer ${
                                hasActiveLink 
                                  ? "text-emerald-400 hover:text-emerald-300 font-semibold" 
                                  : "text-slate-400 hover:text-emerald-400"
                              }`}
                            >
                              {hasActiveLink ? <Link2 className="w-3.5 h-3.5" /> : <Share2 className="w-3.5 h-3.5" />}
                              <span>{hasActiveLink ? "Link Activo" : "Compartir"}</span>
                            </button>
                          </div>

                          {order.status === 0 || order.status === '0' ? (
                            <button
                              onClick={() => handleCancelOrder(order.id)}
                              title="Cancelar orden"
                              className="p-1 text-slate-500 hover:text-rose-400 rounded-lg hover:bg-rose-500/10 transition-colors cursor-pointer"
                            >
                              <Ban className="w-3.5 h-3.5" />
                            </button>
                          ) : null}
                        </div>
                      </div>
                    );
                  })
                )}
              </div>
            </div>
          );
        })}
      </div>

      {/* Create Order Modal */}
      <CreateOrderModal 
        isOpen={modalOpen} 
        onClose={() => setModalOpen(false)}
        onOrderCreated={fetchOrders}
      />

      {/* View Detail Modal */}
      {selectedOrder && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-xs">
          <div className="bg-slate-900 border border-slate-800 rounded-2xl w-full max-w-lg overflow-hidden shadow-2xl p-6 space-y-4">
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <h3 className="font-bold text-slate-100 text-lg">Orden #{selectedOrder.id}</h3>
              <button 
                onClick={() => setSelectedOrder(null)}
                className="text-slate-400 hover:text-slate-200"
              >
                ✕
              </button>
            </div>

            <div className="space-y-3 text-sm">
              <div>
                <span className="text-xs text-slate-400 uppercase font-semibold block">Título</span>
                <p className="text-slate-200 font-medium">{selectedOrder.name}</p>
              </div>

              <div>
                <span className="text-xs text-slate-400 uppercase font-semibold block">Fecha de Registro</span>
                <p className="text-slate-300">{selectedOrder.entry_date}</p>
              </div>

              <div>
                <span className="text-xs text-slate-400 uppercase font-semibold block">Descripción del Problema</span>
                <p className="text-slate-300 bg-slate-950 p-3 rounded-xl border border-slate-800 mt-1">
                  {selectedOrder.description_trouble || 'Sin información'}
                </p>
              </div>

              <div className="grid grid-cols-2 gap-2 text-xs">
                <div className="bg-slate-950 p-3 rounded-xl border border-slate-800">
                  <span className="text-slate-500 uppercase font-semibold block">ID Equipo</span>
                  <span className="font-mono text-indigo-400 font-bold">{selectedOrder.equipment_id || 'N/A'}</span>
                </div>
                <div className="bg-slate-950 p-3 rounded-xl border border-slate-800">
                  <span className="text-slate-500 uppercase font-semibold block">ID Seguimiento</span>
                  <span className="font-mono text-indigo-400 font-bold">{selectedOrder.follow_up_id || 'N/A'}</span>
                </div>
              </div>
            </div>


          

            <div className="pt-4 border-t border-slate-800 flex justify-between items-center">
              <button
                onClick={() => {
                  setSharingOrder(selectedOrder);
                }}
                className={`flex items-center gap-2 px-3.5 py-2 text-white rounded-xl text-xs font-semibold cursor-pointer shadow-lg transition-all ${
                  publicLinksMap[selectedOrder.id]
                    ? 'bg-emerald-600 hover:bg-emerald-500 shadow-emerald-600/30'
                    : 'bg-indigo-600 hover:bg-indigo-500 shadow-indigo-600/30'
                }`}
              >
                {publicLinksMap[selectedOrder.id] ? <Link2 className="w-4 h-4" /> : <Share2 className="w-4 h-4" />}
                <span>{publicLinksMap[selectedOrder.id] ? "Ver Enlace Activo" : "Establecer Enlace Público"}</span>
              </button>

              <button
                onClick={() => setSelectedOrder(null)}
                className="px-4 py-2 bg-slate-800 hover:bg-slate-700 text-slate-200 rounded-xl text-sm font-semibold cursor-pointer"
              >
                Cerrar
              </button>
            </div>

          </div>
        </div>
      )}

      {/* Share Order Link Modal */}
      <ShareOrderModal 
        order={sharingOrder} 
        existingLink={sharingOrder ? publicLinksMap[sharingOrder.id] : null}
        isOpen={Boolean(sharingOrder)} 
        onClose={() => setSharingOrder(null)} 
        onLinkUpdated={(newLink) => {
          setPublicLinksMap((prev) => ({
            ...prev,
            [newLink.order_id]: newLink,
          }));
        }}
        onLinkRevoked={(orderId) => {
          setPublicLinksMap((prev) => {
            const next = { ...prev };
            delete next[orderId];
            return next;
          });
        }}
      />
    </div>
  );
}
