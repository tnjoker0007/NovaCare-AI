import React, { useState, useEffect } from 'react';
import { 
  Building2, ShieldAlert, Users, Bed, CheckCircle2, 
  AlertTriangle, PhoneCall, Wallet, ShieldCheck, Activity
} from 'lucide-react';
import { CatalystClient } from '../../services/catalystClient';
import { OccupancyDonutChart } from '../../components/AnalyticsCharts';

export default function HospitalPortal({ onTriggerSOS }) {
  const [sosAlerts, setSosAlerts] = useState([]);
  const [claims, setClaims] = useState([]);
  const [bedStatus, setBedStatus] = useState({ available: 18, total: 120, icuAvailable: 4 });

  useEffect(() => {
    loadHospitalData();
  }, []);

  const loadHospitalData = async () => {
    const alerts = await CatalystClient.getTable('SOS_Alerts');
    const clms = await CatalystClient.getTable('InsuranceClaims');
    setSosAlerts(alerts);
    setClaims(clms);
  };

  const handleVerifyClaim = async (claimId) => {
    await CatalystClient.updateRow('InsuranceClaims', claimId, { status: 'Verified & Settled by Hospital' });
    loadHospitalData();
    alert("Insurance claim verified and settled with StarCare Health!");
  };

  return (
    <div className="space-y-6">
      
      {/* Hospital Header */}
      <div className="glass-card bg-gradient-to-r from-teal-900 via-emerald-950 to-slate-900 text-white p-6 md:p-8 rounded-3xl shadow-xl flex flex-col md:flex-row items-start md:items-center justify-between gap-4 border border-slate-800">
        <div>
          <div className="flex items-center gap-2 mb-2">
            <span className="badge-glass-success text-xs font-bold">Level 1 Trauma Emergency Center</span>
            <span className="text-xs text-teal-200 font-mono">Hospital ID: HOSP-BOSTON-01</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-black tracking-tight">St. Jude Memorial Hospital</h1>
          <p className="text-xs md:text-sm text-teal-100">Central ER Dispatch & Insurance Claims Clearance Hub</p>
        </div>

        <button
          onClick={onTriggerSOS}
          className="px-4 py-2.5 rounded-2xl bg-red-600 hover:bg-red-700 text-white font-bold text-xs shadow-lg shadow-red-600/40 animate-pulse flex items-center gap-2"
        >
          <ShieldAlert className="w-4 h-4" /> Dispatch Emergency Ambulance
        </button>
      </div>

      {/* Bed Occupancy & Capacity Gauge */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <OccupancyDonutChart available={bedStatus.available} total={bedStatus.total} />

        <div className="glass-card p-5 flex items-center gap-4">
          <div className="w-12 h-12 rounded-2xl bg-red-50 text-red-600 flex items-center justify-center">
            <Activity className="w-6 h-6" />
          </div>
          <div>
            <div className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">ICU Beds Free</div>
            <div className="text-2xl font-black text-slate-900">{bedStatus.icuAvailable} Beds</div>
            <div className="text-xs text-red-600 font-bold">High Priority Reserve</div>
          </div>
        </div>

        <div className="glass-card p-5 flex items-center gap-4">
          <div className="w-12 h-12 rounded-2xl bg-sky-50 text-sky-600 flex items-center justify-center">
            <ShieldCheck className="w-6 h-6" />
          </div>
          <div>
            <div className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">On-Call Specialists</div>
            <div className="text-2xl font-black text-slate-900">14 Doctors</div>
            <div className="text-xs text-sky-600 font-bold">Cardiology, ER, Neuro</div>
          </div>
        </div>
      </div>

      {/* Active ER SOS Dispatch Center */}
      <div className="glass-card p-6 space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="text-base font-bold text-slate-900 flex items-center gap-2">
            <ShieldAlert className="w-5 h-5 text-red-600" /> Active Emergency SOS Dispatch Center
          </h3>
          <span className="badge-glass-danger">{sosAlerts.length} Active Dispatches</span>
        </div>

        <div className="space-y-3">
          {sosAlerts.map((sos) => (
            <div key={sos.id} className="p-4 rounded-2xl border border-red-200 bg-red-50/50 flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
              <div>
                <div className="flex items-center gap-2">
                  <span className="font-extrabold text-slate-900 text-sm">{sos.patientName}</span>
                  <span className="px-2.5 py-0.5 bg-red-600 text-white font-bold text-[10px] rounded-full">
                    ETA: {sos.etaMinutes} MINS
                  </span>
                </div>
                <div className="text-xs text-red-800 font-bold mt-1">
                  🚨 Symptoms: {sos.condition}
                </div>
                <div className="text-[11px] text-slate-600 mt-0.5 font-medium">
                  📍 Pickup: {sos.location} • Vehicle: {sos.ambulanceAssigned}
                </div>
              </div>

              <button 
                onClick={() => alert(`Connecting ER Triage Call with Ambulance Driver Marcus Vance...`)}
                className="px-3.5 py-2 rounded-xl bg-red-600 hover:bg-red-700 text-white font-bold text-xs shadow-sm flex items-center gap-1.5"
              >
                <PhoneCall className="w-4 h-4" /> Patch Call to Driver
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* Insurance Clearance */}
      <div className="glass-card p-6 space-y-4">
        <h3 className="text-base font-bold text-slate-900 flex items-center gap-2">
          <ShieldCheck className="w-5 h-5 text-sky-600" /> Direct Insurance Pre-Authorization Clearance Queue
        </h3>

        <div className="space-y-3">
          {claims.map((clm) => (
            <div key={clm.id} className="p-4 rounded-2xl border border-slate-200/80 bg-white/80 flex items-center justify-between">
              <div>
                <div className="font-bold text-slate-900 text-xs">{clm.patientName} ({clm.policyNo})</div>
                <div className="text-[11px] text-slate-500">{clm.coverageType} • Claimed: ${clm.claimAmount.toFixed(2)}</div>
                <div className="text-[11px] font-bold text-emerald-600 mt-0.5">
                  Status: {clm.status} (Payout: ${clm.approvedAmount.toFixed(2)})
                </div>
              </div>

              <button
                onClick={() => handleVerifyClaim(clm.id)}
                className="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs shadow-sm flex items-center gap-1.5"
              >
                <CheckCircle2 className="w-4 h-4" /> Clear Settlement
              </button>
            </div>
          ))}
        </div>
      </div>

    </div>
  );
}
