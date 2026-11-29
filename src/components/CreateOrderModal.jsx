import React, { useState } from 'react';
import { X, ClipboardList, User, HardDrive, AlertCircle, CheckCircle } from 'lucide-react';
import api from '../api/axios';

export default function CreateOrderModal({ isOpen, onClose, onOrderCreated }) {
  const [step, setStep] = useState(1);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [fieldErrors, setFieldErrors] = useState({});

  const [formData, setFormData] = useState({
    name: '',
    description: '',
    customer: {
      firstname: '',
      lastname: '',
      phone: '',
      email: '',
      address: '',
    },
    equipment: {
      name: '',
      codeEquipment: '',
      typeEquipment: '',
      brand: '',
      model: '',
    },
  });

  if (!isOpen) return null;

  const handleOrderChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleCustomerChange = (e) => {
    setFormData({
      ...formData,
      customer: { ...formData.customer, [e.target.name]: e.target.value },
    });
  };

  const handleEquipmentChange = (e) => {
    setFormData({
      ...formData,
      equipment: { ...formData.equipment, [e.target.name]: e.target.value },
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setFieldErrors({});
    setLoading(true);

    try {
      const res = await api.post('/orders/create', formData);
      if (res.data.success || res.status === 201) {
        onOrderCreated();
        onClose();
      }
    } catch (err) {
      if (err.response?.data?.errors) {
        setFieldErrors(err.response.data.errors);
      } else {
        setError(err.response?.data?.message || 'Error al guardar la orden de servicio');
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-xs overflow-y-auto">
      <div className="bg-slate-900 border border-slate-800 rounded-2xl w-full max-w-2xl overflow-hidden shadow-2xl my-8">
        {/* Header */}
        <div className="px-6 py-4 border-b border-slate-800 flex items-center justify-between bg-slate-900/50">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-indigo-600/20 text-indigo-400 rounded-xl border border-indigo-500/30">
              <ClipboardList className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-bold text-slate-100">Nueva Orden de Servicio</h3>
              <p className="text-xs text-slate-400">Paso {step} de 3</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="text-slate-400 hover:text-slate-200 p-1.5 rounded-lg hover:bg-slate-800 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Step Indicator Bar */}
        <div className="px-6 pt-4 flex items-center justify-between border-b border-slate-800/60 pb-3 bg-slate-950/40">
          <div 
            onClick={() => setStep(1)} 
            className={`flex items-center gap-2 text-xs font-semibold cursor-pointer ${step === 1 ? 'text-indigo-400' : 'text-slate-500'}`}
          >
            <span className={`w-5 h-5 rounded-full flex items-center justify-center text-xs ${step === 1 ? 'bg-indigo-600 text-white' : 'bg-slate-800'}`}>1</span>
            Detalles Orden
          </div>
          <div className="h-px bg-slate-800 flex-1 mx-3" />
          <div 
            onClick={() => setStep(2)} 
            className={`flex items-center gap-2 text-xs font-semibold cursor-pointer ${step === 2 ? 'text-indigo-400' : 'text-slate-500'}`}
          >
            <span className={`w-5 h-5 rounded-full flex items-center justify-center text-xs ${step === 2 ? 'bg-indigo-600 text-white' : 'bg-slate-800'}`}>2</span>
            Cliente
          </div>
          <div className="h-px bg-slate-800 flex-1 mx-3" />
          <div 
            onClick={() => setStep(3)} 
            className={`flex items-center gap-2 text-xs font-semibold cursor-pointer ${step === 3 ? 'text-indigo-400' : 'text-slate-500'}`}
          >
            <span className={`w-5 h-5 rounded-full flex items-center justify-center text-xs ${step === 3 ? 'bg-indigo-600 text-white' : 'bg-slate-800'}`}>3</span>
            Equipo
          </div>
        </div>

        {/* Form Body */}
        <form onSubmit={handleSubmit} className="p-6 space-y-6">
          {error && (
            <div className="p-4 rounded-xl bg-rose-500/10 border border-rose-500/20 text-rose-300 text-sm flex items-center gap-3">
              <AlertCircle className="w-5 h-5 shrink-0" />
              <span>{error}</span>
            </div>
          )}

          {/* STEP 1: ORDER INFO */}
          {step === 1 && (
            <div className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-2">
                  Título / Nombre de la Orden *
                </label>
                <input
                  type="text"
                  name="name"
                  required
                  value={formData.name}
                  onChange={handleOrderChange}
                  placeholder="Ej: Mantenimiento Preventivo Servidor"
                  className="w-full px-4 py-2.5 bg-slate-950 border border-slate-800 rounded-xl text-slate-100 text-sm focus:outline-hidden focus:border-indigo-500"
                />
                {fieldErrors.name && <p className="text-xs text-rose-400 mt-1">{fieldErrors.name[0]}</p>}
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-2">
                  Descripción del Problema / Falla
                </label>
                <textarea
                  name="description"
                  rows={4}
                  value={formData.description}
                  onChange={handleOrderChange}
                  placeholder="Detalla los síntomas o solicitudes reportadas por el cliente..."
                  className="w-full px-4 py-2.5 bg-slate-950 border border-slate-800 rounded-xl text-slate-100 text-sm focus:outline-hidden focus:border-indigo-500"
                />
                {fieldErrors.description && <p className="text-xs text-rose-400 mt-1">{fieldErrors.description[0]}</p>}
              </div>
            </div>
          )}

          {/* STEP 2: CUSTOMER INFO */}
          {step === 2 && (
            <div className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-2">Nombre Cliente *</label>
                  <input
                    type="text"
                    name="firstname"
                    required
                    value={formData.customer.firstname}
                    onChange={handleCustomerChange}
                    placeholder="Juan"
                    className="w-full px-4 py-2.5 bg-slate-950 border border-slate-800 rounded-xl text-slate-100 text-sm focus:outline-hidden focus:border-indigo-500"
                  />
                  {fieldErrors['customer.firstname'] && <p className="text-xs text-rose-400 mt-1">{fieldErrors['customer.firstname'][0]}</p>}
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-2">Apellido Cliente *</label>
                  <input
                    type="text"
                    name="lastname"
                    required
                    value={formData.customer.lastname}
                    onChange={handleCustomerChange}
                    placeholder="Rodríguez"
                    className="w-full px-4 py-2.5 bg-slate-950 border border-slate-800 rounded-xl text-slate-100 text-sm focus:outline-hidden focus:border-indigo-500"
                  />
                  {fieldErrors['customer.lastname'] && <p className="text-xs text-rose-400 mt-1">{fieldErrors['customer.lastname'][0]}</p>}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-2">Teléfono *</label>
                  <input
                    type="text"
                    name="phone"
                    required
                    value={formData.customer.phone}
                    onChange={handleCustomerChange}
                    placeholder="0987654321"
                    className="w-full px-4 py-2.5 bg-slate-950 border border-slate-800 rounded-xl text-slate-100 text-sm focus:outline-hidden focus:border-indigo-500"
                  />
                  {fieldErrors['customer.phone'] && <p className="text-xs text-rose-400 mt-1">{fieldErrors['customer.phone'][0]}</p>}
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-2">Correo Electrónico *</label>
                  <input
                    type="email"
                    name="email"
                    required
                    value={formData.customer.email}
                    onChange={handleCustomerChange}
                    placeholder="cliente@correo.com"
                    className="w-full px-4 py-2.5 bg-slate-950 border border-slate-800 rounded-xl text-slate-100 text-sm focus:outline-hidden focus:border-indigo-500"
                  />
                  {fieldErrors['customer.email'] && <p className="text-xs text-rose-400 mt-1">{fieldErrors['customer.email'][0]}</p>}
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-2">Dirección *</label>
                <input
                  type="text"
                  name="address"
                  required
                  value={formData.customer.address}
                  onChange={handleCustomerChange}
                  placeholder="Av. Amazonas y Eloy Alfaro"
                  className="w-full px-4 py-2.5 bg-slate-950 border border-slate-800 rounded-xl text-slate-100 text-sm focus:outline-hidden focus:border-indigo-500"
                />
                {fieldErrors['customer.address'] && <p className="text-xs text-rose-400 mt-1">{fieldErrors['customer.address'][0]}</p>}
              </div>
            </div>
          )}

          {/* STEP 3: EQUIPMENT INFO */}
          {step === 3 && (
            <div className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-2">Nombre Equipo *</label>
                  <input
                    type="text"
                    name="name"
                    required
                    value={formData.equipment.name}
                    onChange={handleEquipmentChange}
                    placeholder="Laptop HP ProBook"
                    className="w-full px-4 py-2.5 bg-slate-950 border border-slate-800 rounded-xl text-slate-100 text-sm focus:outline-hidden focus:border-indigo-500"
                  />
                  {fieldErrors['equipment.name'] && <p className="text-xs text-rose-400 mt-1">{fieldErrors['equipment.name'][0]}</p>}
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-2">Código / N° Serie *</label>
                  <input
                    type="text"
                    name="codeEquipment"
                    required
                    value={formData.equipment.codeEquipment}
                    onChange={handleEquipmentChange}
                    placeholder="SN-8823-XYZ"
                    className="w-full px-4 py-2.5 bg-slate-950 border border-slate-800 rounded-xl text-slate-100 text-sm focus:outline-hidden focus:border-indigo-500"
                  />
                  {fieldErrors['equipment.codeEquipment'] && <p className="text-xs text-rose-400 mt-1">{fieldErrors['equipment.codeEquipment'][0]}</p>}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-2">Tipo de Equipo *</label>
                  <input
                    type="text"
                    name="typeEquipment"
                    required
                    value={formData.equipment.typeEquipment}
                    onChange={handleEquipmentChange}
                    placeholder="Laptop / Imposora"
                    className="w-full px-4 py-2.5 bg-slate-950 border border-slate-800 rounded-xl text-slate-100 text-sm focus:outline-hidden focus:border-indigo-500"
                  />
                  {fieldErrors['equipment.typeEquipment'] && <p className="text-xs text-rose-400 mt-1">{fieldErrors['equipment.typeEquipment'][0]}</p>}
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-2">Marca *</label>
                  <input
                    type="text"
                    name="brand"
                    required
                    value={formData.equipment.brand}
                    onChange={handleEquipmentChange}
                    placeholder="HP / Dell / Apple"
                    className="w-full px-4 py-2.5 bg-slate-950 border border-slate-800 rounded-xl text-slate-100 text-sm focus:outline-hidden focus:border-indigo-500"
                  />
                  {fieldErrors['equipment.brand'] && <p className="text-xs text-rose-400 mt-1">{fieldErrors['equipment.brand'][0]}</p>}
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-2">Modelo *</label>
                  <input
                    type="text"
                    name="model"
                    required
                    value={formData.equipment.model}
                    onChange={handleEquipmentChange}
                    placeholder="G7 450"
                    className="w-full px-4 py-2.5 bg-slate-950 border border-slate-800 rounded-xl text-slate-100 text-sm focus:outline-hidden focus:border-indigo-500"
                  />
                  {fieldErrors['equipment.model'] && <p className="text-xs text-rose-400 mt-1">{fieldErrors['equipment.model'][0]}</p>}
                </div>
              </div>
            </div>
          )}

          {/* Footer Controls */}
          <div className="pt-4 border-t border-slate-800 flex items-center justify-between">
            {step > 1 ? (
              <button
                type="button"
                onClick={() => setStep(step - 1)}
                className="px-4 py-2 bg-slate-800 hover:bg-slate-700 text-slate-200 font-semibold rounded-xl text-sm transition-colors cursor-pointer"
              >
                Atrás
              </button>
            ) : <div />}

            {step < 3 ? (
              <button
                type="button"
                onClick={() => setStep(step + 1)}
                className="px-5 py-2.5 bg-indigo-600 hover:bg-indigo-500 text-white font-semibold rounded-xl text-sm transition-colors cursor-pointer shadow-lg shadow-indigo-600/30"
              >
                Siguiente Paso
              </button>
            ) : (
              <button
                type="submit"
                disabled={loading}
                className="flex items-center gap-2 px-6 py-2.5 bg-emerald-600 hover:bg-emerald-500 text-white font-semibold rounded-xl text-sm transition-colors cursor-pointer shadow-lg shadow-emerald-600/30 disabled:opacity-50"
              >
                {loading ? (
                  <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                ) : (
                  <>
                    <CheckCircle className="w-4 h-4" />
                    Crear Orden
                  </>
                )}
              </button>
            )}
          </div>
        </form>
      </div>
    </div>
  );
}
