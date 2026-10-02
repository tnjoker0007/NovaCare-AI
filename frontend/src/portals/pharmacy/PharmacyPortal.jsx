import React, { useState, useEffect } from 'react';
import { 
  Pill, Truck, CheckCircle2, AlertTriangle, 
  Plus, Search, Package, ShoppingBag, Clock
} from 'lucide-react';
import { CatalystClient } from '../../services/catalystClient';

export default function PharmacyPortal() {
  const [inventory, setInventory] = useState([]);
  const [orders, setOrders] = useState([]);
  const [showAddStockModal, setShowAddStockModal] = useState(false);

  const [drugName, setDrugName] = useState('');
  const [drugCategory, setDrugCategory] = useState('Analgesic');
  const [drugStock, setDrugStock] = useState('100');
  const [drugPrice, setDrugPrice] = useState('10.00');

  useEffect(() => {
    loadPharmacyData();
  }, []);

  const loadPharmacyData = async () => {
    const inv = await CatalystClient.getTable('PharmacyInventory');
    const ords = await CatalystClient.getTable('MedicineOrders');
    setInventory(inv);
    setOrders(ords);
  };

  const handleAddStock = async () => {
    if (!drugName.trim()) return;
    const newItem = {
      name: drugName,
      category: drugCategory,
      stock: parseInt(drugStock),
      unitPrice: parseFloat(drugPrice),
      rxRequired: true
    };
    await CatalystClient.insertRow('PharmacyInventory', newItem);
    setShowAddStockModal(false);
    loadPharmacyData();
  };

  const handleDispatchOrder = async (orderId) => {
    await CatalystClient.updateRow('MedicineOrders', orderId, { 
      status: 'Out for Delivery (Rider Dispatched)',
      deliveryDriver: 'Rider David Chen (Electric Scooter #42)'
    });
    loadPharmacyData();
    alert("Order dispatched to Delivery Partner Rider David Chen!");
  };

  return (
    <div className="space-y-6">
      
      {/* Pharmacy Banner */}
      <div className="glass-card bg-gradient-to-r from-emerald-950 via-teal-900 to-slate-900 text-white p-6 md:p-8 rounded-3xl shadow-xl flex flex-col md:flex-row items-start md:items-center justify-between gap-4 border border-slate-800">
        <div>
          <div className="flex items-center gap-2 mb-2">
            <span className="badge-glass-success text-xs font-bold">Certified Retail Pharmacy</span>
            <span className="text-xs text-teal-200 font-mono">Hub ID: PHARM-MED-04</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-black tracking-tight">MediQuick Pharmacy Hub</h1>
          <p className="text-xs md:text-sm text-teal-100">Prescription Verification & Express Home Delivery Dispatch</p>
        </div>

        <button
          onClick={() => setShowAddStockModal(true)}
          className="px-4 py-2.5 rounded-2xl bg-white text-emerald-900 font-bold text-xs shadow-md hover:bg-emerald-50 transition-all flex items-center gap-2"
        >
          <Plus className="w-4 h-4" /> Add Inventory Stock
        </button>
      </div>

      {/* Express Delivery Orders Queue */}
      <div className="glass-card p-6 space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="text-base font-bold text-slate-900 flex items-center gap-2">
            <ShoppingBag className="w-5 h-5 text-emerald-600" /> Express Medicine Delivery Orders Queue
          </h3>
          <span className="badge-glass-sky">{orders.length} Active Orders</span>
        </div>

        <div className="space-y-3">
          {orders.map((ord) => (
            <div key={ord.id} className="p-4 rounded-2xl border border-slate-200/80 bg-white/80 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
              <div>
                <div className="font-extrabold text-slate-900 text-xs">Order #{ord.id} • {ord.patientName}</div>
                <div className="text-[11px] text-slate-500 font-mono">Items: {ord.items.join(', ')} • Total: ${ord.total.toFixed(2)}</div>
                <div className="text-[11px] font-bold text-emerald-600 mt-1">
                  📍 Address: {ord.address} • Status: {ord.status}
                </div>
              </div>

              <button
                onClick={() => handleDispatchOrder(ord.id)}
                className="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs shadow-sm flex items-center gap-1.5"
              >
                <Truck className="w-4 h-4" /> Assign Rider & Dispatch
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* Inventory Table */}
      <div className="glass-card p-6 space-y-4">
        <h3 className="text-base font-bold text-slate-900 flex items-center gap-2">
          <Pill className="w-5 h-5 text-emerald-600" /> Drug Inventory & Stock Management
        </h3>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs border-collapse">
            <thead>
              <tr className="border-b border-slate-200/80 text-slate-400 font-bold uppercase tracking-wider">
                <th className="py-3 px-4">Medication Name</th>
                <th className="py-3 px-4">Category</th>
                <th className="py-3 px-4">Stock Available</th>
                <th className="py-3 px-4">Unit Price</th>
                <th className="py-3 px-4">Rx Required</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {inventory.map((item) => (
                <tr key={item.id} className="hover:bg-slate-50/80 font-medium">
                  <td className="py-3 px-4 font-bold text-slate-900">{item.name}</td>
                  <td className="py-3 px-4 text-slate-600">{item.category}</td>
                  <td className="py-3 px-4 font-mono font-bold text-slate-800">
                    {item.stock} Units
                    {item.stock < 150 && (
                      <span className="ml-2 text-[10px] text-amber-600 font-bold">⚠️ Low Stock</span>
                    )}
                  </td>
                  <td className="py-3 px-4 font-bold text-emerald-600">${item.unitPrice.toFixed(2)}</td>
                  <td className="py-3 px-4">
                    {item.rxRequired ? (
                      <span className="badge-glass-warning text-[10px]">Prescription Required</span>
                    ) : (
                      <span className="badge-glass-success text-[10px]">OTC Available</span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Modal Add Stock */}
      {showAddStockModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-md">
          <div className="glass-card bg-white p-6 w-full max-w-md shadow-2xl border border-slate-200 space-y-4">
            <h3 className="text-lg font-bold text-slate-900">Add Drug Stock</h3>
            <div className="space-y-3 text-xs font-semibold">
              <div>
                <label className="block text-slate-700 mb-1">Medication Name</label>
                <input type="text" value={drugName} onChange={(e) => setDrugName(e.target.value)} placeholder="e.g. Lipitor 10mg" className="w-full p-2.5 rounded-xl border border-slate-200 glass-input font-bold" />
              </div>
              <div>
                <label className="block text-slate-700 mb-1">Category</label>
                <select value={drugCategory} onChange={(e) => setDrugCategory(e.target.value)} className="w-full p-2.5 rounded-xl border border-slate-200 glass-input font-bold">
                  <option>Cardiovascular</option>
                  <option>Hypertension</option>
                  <option>Antibiotic</option>
                  <option>Analgesic</option>
                  <option>Supplement</option>
                </select>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-slate-700 mb-1">Quantity</label>
                  <input type="number" value={drugStock} onChange={(e) => setDrugStock(e.target.value)} className="w-full p-2.5 rounded-xl border border-slate-200 glass-input font-bold" />
                </div>
                <div>
                  <label className="block text-slate-700 mb-1">Price ($)</label>
                  <input type="number" step="0.01" value={drugPrice} onChange={(e) => setDrugPrice(e.target.value)} className="w-full p-2.5 rounded-xl border border-slate-200 glass-input font-bold" />
                </div>
              </div>
            </div>
            <div className="flex gap-3 pt-2">
              <button onClick={() => setShowAddStockModal(false)} className="flex-1 py-2.5 rounded-xl border border-slate-300 font-bold text-slate-700 text-xs">Cancel</button>
              <button onClick={handleAddStock} className="flex-1 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs shadow-md">Add to Inventory</button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}
