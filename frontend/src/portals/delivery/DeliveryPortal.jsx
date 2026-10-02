import React, { useState, useEffect } from 'react';
import { 
  Truck, Navigation, PhoneCall, CheckCircle2, 
  MapPin, Pill, Clock, ShieldCheck
} from 'lucide-react';
import { CatalystClient } from '../../services/catalystClient';
import GPSTrackerMap from '../../components/GPSTrackerMap';

export default function DeliveryPortal() {
  const [orders, setOrders] = useState([]);
  const [otpInput, setOtpInput] = useState('');
  const [activeOrder, setActiveOrder] = useState(null);

  useEffect(() => {
    loadDeliveryData();
  }, []);

  const loadDeliveryData = async () => {
    const ords = await CatalystClient.getTable('MedicineOrders');
    setOrders(ords);
    if (ords.length > 0) setActiveOrder(ords[0]);
  };

  const handleVerifyOTP = async () => {
    if (otpInput.trim() !== '4921') {
      alert("Invalid OTP code. Ask patient for 4-digit security PIN (Test OTP: 4921).");
      return;
    }
    if (activeOrder) {
      await CatalystClient.updateRow('MedicineOrders', activeOrder.id, { status: 'Delivered (Proof Verified)' });
      loadDeliveryData();
      alert("Delivery completed! Proof of Delivery registered to Zoho Catalyst DataStore.");
    }
  };

  return (
    <div className="space-y-6">
      
      {/* Delivery Header */}
      <div className="glass-card bg-gradient-to-r from-emerald-950 via-teal-900 to-slate-900 text-white p-6 md:p-8 rounded-3xl shadow-xl flex flex-col md:flex-row items-start md:items-center justify-between gap-4 border border-slate-800">
        <div>
          <div className="flex items-center gap-2 mb-2">
            <span className="badge-glass-success text-xs font-bold">Express Medicine Courier</span>
            <span className="text-xs text-teal-200 font-mono">Vehicle: Electric Scooter #42</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-black tracking-tight">Rider David Chen</h1>
          <p className="text-xs md:text-sm text-teal-100">MediQuick Pharmacy Express Delivery Logistics</p>
        </div>
      </div>

      {/* Main Delivery Console */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        <div className="lg:col-span-2 space-y-6">
          <GPSTrackerMap 
            type="delivery"
            title="Live Medicine Delivery GPS Navigation Route"
            driverName="David Chen (You)"
            vehicleNo="Electric Scooter #42"
            etaMinutes={14}
          />
        </div>

        {/* Active Delivery Order & OTP Proof Verification */}
        <div className="glass-card p-5 space-y-4">
          <h3 className="font-extrabold text-slate-900 text-xs uppercase tracking-wider flex items-center gap-2 border-b border-slate-100 pb-3">
            <Pill className="w-4 h-4 text-emerald-600" /> Active Order & Proof of Delivery
          </h3>

          {activeOrder ? (
            <div className="space-y-4 text-xs font-medium">
              <div className="p-3 bg-emerald-50 rounded-2xl border border-emerald-200">
                <div className="font-extrabold text-emerald-900">Customer: {activeOrder.patientName}</div>
                <div className="text-[11px] text-emerald-800 mt-1 font-mono">
                  Items: {activeOrder.items.join(', ')}
                </div>
                <div className="text-[11px] text-slate-600 mt-1">📍 Address: {activeOrder.address}</div>
              </div>

              {/* OTP Form */}
              <div className="p-4 bg-slate-100/70 rounded-2xl border border-slate-200 space-y-3">
                <div className="font-extrabold text-slate-800 text-[11px] uppercase flex items-center gap-1">
                  <ShieldCheck className="w-4 h-4 text-sky-600" /> Enter 4-Digit OTP Code
                </div>
                <p className="text-[11px] text-slate-500">Ask patient for security PIN (Test OTP: 4921).</p>
                <input
                  type="text"
                  maxLength={4}
                  value={otpInput}
                  onChange={(e) => setOtpInput(e.target.value)}
                  placeholder="OTP (4921)"
                  className="w-full p-2.5 rounded-xl border border-slate-300 text-center font-mono font-bold text-lg tracking-widest glass-input"
                />
                <button
                  onClick={handleVerifyOTP}
                  className="w-full py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs shadow-md transition-colors"
                >
                  Verify OTP & Complete Delivery
                </button>
              </div>

            </div>
          ) : (
            <div className="text-slate-400 text-xs">No active delivery selected.</div>
          )}
        </div>

      </div>

    </div>
  );
}
