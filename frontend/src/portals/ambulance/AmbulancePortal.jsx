import React, { useState, useEffect } from 'react';
import { 
  ShieldAlert, Navigation, PhoneCall, Heart, 
  CheckCircle2, Clock, MapPin, User, AlertTriangle
} from 'lucide-react';
import { CatalystClient } from '../../services/catalystClient';
import GPSTrackerMap from '../../components/GPSTrackerMap';

export default function AmbulancePortal() {
  const [sosAlerts, setSosAlerts] = useState([]);

  useEffect(() => {
    loadAmbulanceData();
  }, []);

  const loadAmbulanceData = async () => {
    const alerts = await CatalystClient.getTable('SOS_Alerts');
    setSosAlerts(alerts);
  };

  return (
    <div className="space-y-6">
      
      {/* Driver Header */}
      <div className="glass-card bg-gradient-to-r from-red-950 via-slate-950 to-red-900 text-white p-6 md:p-8 rounded-3xl shadow-xl flex flex-col md:flex-row items-start md:items-center justify-between gap-4 border border-slate-800">
        <div>
          <div className="flex items-center gap-2 mb-2">
            <span className="px-3 py-1 bg-red-600 rounded-full text-xs font-extrabold animate-pulse">
              🚨 ALS EMERGENCY AMBULANCE ON-DUTY
            </span>
            <span className="text-xs text-slate-300 font-mono">Unit: AMB-BOSTON-911</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-black tracking-tight">Driver Marcus Vance</h1>
          <p className="text-xs md:text-sm text-slate-300">St. Jude Memorial Hospital Emergency Dispatch Network</p>
        </div>

        <a
          href="tel:+15550192"
          className="px-4 py-2.5 rounded-2xl bg-white text-slate-900 hover:bg-slate-100 font-bold text-xs shadow-md flex items-center gap-2 transition-all hover:scale-105"
        >
          <PhoneCall className="w-4 h-4 text-red-600" /> Call ER Dispatcher
        </a>
      </div>

      {/* Navigation Console */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Turn-by-Turn GPS Map Visualizer */}
        <div className="lg:col-span-2">
          <GPSTrackerMap 
            type="ambulance"
            title="Emergency SOS Turn-by-Turn GPS Navigation"
            driverName="Marcus Vance (You)"
            vehicleNo="AMB-BOSTON-911"
            etaMinutes={6}
          />
        </div>

        {/* Emergency Patient Vitals Brief */}
        <div className="glass-card p-5 space-y-4">
          <h3 className="font-extrabold text-slate-900 text-sm flex items-center gap-2 border-b border-slate-100 pb-3">
            <AlertTriangle className="w-4 h-4 text-red-600 animate-bounce" /> Emergency Dispatch Brief
          </h3>

          <div className="space-y-3 text-xs font-medium">
            <div className="p-3 bg-red-50 rounded-2xl border border-red-200">
              <div className="font-extrabold text-red-900">Patient: Eleanor Vance (Age 64)</div>
              <div className="text-[11px] text-red-800 font-bold mt-1">
                ⚠️ Symptoms: Severe Chest Discomfort & Shortness of Breath
              </div>
            </div>

            <div className="p-3 bg-slate-100/70 rounded-2xl border border-slate-200 space-y-1">
              <div className="font-extrabold text-slate-900">📍 Destination Address</div>
              <div className="text-slate-600 font-mono text-[11px]">42 Maple Street, Boston, MA</div>
              <div className="text-emerald-700 font-bold mt-1 text-[11px]">Optimal Route via Beacon St Turnpike (6 mins)</div>
            </div>

            <div className="p-3 bg-slate-100/70 rounded-2xl border border-slate-200 space-y-1">
              <div className="font-extrabold text-slate-900">🩸 Vitals & Allergies</div>
              <div className="text-slate-600 text-[11px]">Blood Group: O+ • Allergy: Penicillin</div>
              <div className="text-slate-600 text-[11px]">Primary Doctor: Dr. Aris Thorne (On-Call)</div>
            </div>

            <button
              onClick={() => alert("Notifying ER Receiving Bay to prepare Oxygen & Defibrillator...")}
              className="w-full py-3 rounded-2xl bg-red-600 hover:bg-red-700 text-white font-bold text-xs shadow-md transition-colors"
            >
              Alert Hospital ER Trauma Bay
            </button>
          </div>
        </div>

      </div>

    </div>
  );
}
