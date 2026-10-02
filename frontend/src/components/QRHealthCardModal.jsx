import React from 'react';
import { X, ShieldCheck, Download, Share2, Heart, AlertCircle, Phone } from 'lucide-react';

export default function QRHealthCardModal({ isOpen, onClose, patient = {
  name: 'Eleanor Vance',
  id: 'NC-PAT-88942',
  bloodGroup: 'O+',
  age: 64,
  allergies: ['Penicillin', 'Peanuts'],
  emergencyContact: 'Marcus Vance (+1 555-0192)',
  policyNo: 'NC-INS-889421'
}}) {

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-md animate-in fade-in">
      <div className="glass-card bg-white w-full max-w-md shadow-2xl border border-slate-200 overflow-hidden flex flex-col">
        
        {/* Header */}
        <div className="bg-slate-900 text-white p-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="text-xl">💳</span>
            <div>
              <div className="font-extrabold text-base">NovaCare Universal QR Health Card</div>
              <div className="text-[11px] text-slate-400 font-mono">Zoho Catalyst DataStore Verified</div>
            </div>
          </div>
          <button onClick={onClose} className="p-1.5 rounded-xl hover:bg-slate-800 text-slate-400 hover:text-white">
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Card Body */}
        <div className="p-6 bg-gradient-to-b from-emerald-50/50 via-slate-50 to-white text-slate-800 space-y-5">
          
          {/* Card Visual */}
          <div className="bg-gradient-to-br from-emerald-700 via-teal-800 to-slate-900 text-white rounded-3xl p-5 shadow-2xl relative overflow-hidden">
            <div className="absolute top-0 right-0 -mt-4 -mr-4 w-28 h-28 bg-white/10 rounded-full blur-2xl pointer-events-none"></div>
            
            <div className="flex justify-between items-start mb-4">
              <div>
                <span className="text-[10px] font-extrabold uppercase tracking-widest text-emerald-300">Universal Health ID</span>
                <h3 className="text-lg font-black tracking-tight">{patient.name}</h3>
                <p className="text-xs text-emerald-200 font-mono">ID: {patient.id}</p>
              </div>
              <div className="px-3 py-1 bg-red-500 text-white font-black rounded-xl text-xs shadow-md">
                Blood: {patient.bloodGroup}
              </div>
            </div>

            {/* Scannable QR Code SVG */}
            <div className="flex items-center gap-4 bg-white/10 backdrop-blur-xl p-3.5 rounded-2xl border border-white/20">
              <div className="w-24 h-24 bg-white rounded-xl p-1.5 flex items-center justify-center shadow-inner">
                <svg className="w-full h-full text-slate-900" viewBox="0 0 100 100" fill="currentColor">
                  <rect x="5" y="5" width="25" height="25" fill="#000" />
                  <rect x="9" y="9" width="17" height="17" fill="#fff" />
                  <rect x="13" y="13" width="9" height="9" fill="#000" />
                  
                  <rect x="70" y="5" width="25" height="25" fill="#000" />
                  <rect x="74" y="9" width="17" height="17" fill="#fff" />
                  <rect x="78" y="13" width="9" height="9" fill="#000" />

                  <rect x="5" y="70" width="25" height="25" fill="#000" />
                  <rect x="9" y="74" width="17" height="17" fill="#fff" />
                  <rect x="13" y="78" width="9" height="9" fill="#000" />

                  <rect x="35" y="10" width="8" height="8" />
                  <rect x="48" y="10" width="8" height="8" />
                  <rect x="35" y="25" width="8" height="8" />
                  <rect x="48" y="38" width="12" height="12" />
                  <rect x="10" y="40" width="12" height="8" />
                  <rect x="70" y="45" width="12" height="12" />
                  <rect x="35" y="70" width="12" height="12" />
                  <rect x="55" y="75" width="12" height="12" />
                  <rect x="75" y="70" width="15" height="15" />
                </svg>
              </div>
              <div className="flex-1 text-xs space-y-1">
                <div className="flex items-center gap-1 text-emerald-300 font-bold">
                  <ShieldCheck className="w-4 h-4 text-emerald-400" /> Catalyst Encrypted
                </div>
                <p className="text-white/80 text-[11px] leading-tight">Scan for Paramedic ER Vitals Access.</p>
                <p className="text-[10px] text-emerald-200 font-mono">Policy: {patient.policyNo}</p>
              </div>
            </div>

            <div className="mt-3 flex justify-between items-center text-[10px] text-emerald-200 border-t border-white/10 pt-2 font-mono">
              <span>Emergency: {patient.emergencyContact}</span>
              <span>Valid thru: 2028</span>
            </div>
          </div>

          {/* Allergy Warnings */}
          <div className="bg-red-50/80 border border-red-200 rounded-2xl p-3.5 flex items-start gap-3">
            <AlertCircle className="w-5 h-5 text-red-600 mt-0.5" />
            <div>
              <div className="text-xs font-extrabold text-red-900">Critical Medical Allergies</div>
              <div className="flex gap-2 mt-1">
                {patient.allergies.map((alg, i) => (
                  <span key={i} className="px-2.5 py-0.5 bg-red-100 text-red-800 rounded-lg font-bold text-xs border border-red-300">
                    ⚠️ {alg}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Actions */}
          <div className="grid grid-cols-2 gap-3 pt-2">
            <button 
              onClick={() => alert("Downloading encrypted QR Card PDF...")}
              className="flex items-center justify-center gap-2 py-2.5 rounded-2xl bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-600 hover:to-teal-700 text-white font-bold text-xs shadow-md"
            >
              <Download className="w-4 h-4" /> Download PDF
            </button>
            <button 
              onClick={() => alert("Card access link copied.")}
              className="flex items-center justify-center gap-2 py-2.5 rounded-2xl bg-slate-100 hover:bg-slate-200 text-slate-800 font-bold text-xs border border-slate-300"
            >
              <Share2 className="w-4 h-4" /> Share Link
            </button>
          </div>

        </div>
      </div>
    </div>
  );
}
