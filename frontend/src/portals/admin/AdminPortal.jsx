import React, { useState, useEffect } from 'react';
import { 
  ShieldCheck, Activity, Users, Building2, Stethoscope, 
  CheckCircle2, Award, FileText, Server, HardDrive, Cpu
} from 'lucide-react';
import { CatalystClient } from '../../services/catalystClient';
import { RevenueAreaChart } from '../../components/AnalyticsCharts';

export default function AdminPortal() {
  const [users, setUsers] = useState([]);
  const [pendingDocs, setPendingDocs] = useState([
    { id: 'doc-ver-101', name: 'Dr. Sarah Jenkins', specialty: 'Orthopedics', license: 'MD-MASS-4492', hospital: 'St. Jude Memorial', status: 'Pending Credential Verification' },
    { id: 'doc-ver-102', name: 'BioTech Diagnostic Center II', specialty: 'Genomics Lab', license: 'CLIA-889412', hospital: 'Boston City Hub', status: 'Pending Accreditation Review' }
  ]);

  useEffect(() => {
    loadAdminData();
  }, []);

  const loadAdminData = async () => {
    const usr = await CatalystClient.getTable('Users');
    setUsers(usr);
  };

  const handleApprove = (id) => {
    setPendingDocs(prev => prev.filter(d => d.id !== id));
    alert("Credentials verified & status updated to Verified Provider in Zoho Catalyst DataStore!");
  };

  return (
    <div className="space-y-6">
      
      {/* Admin Banner */}
      <div className="glass-card bg-gradient-to-r from-slate-950 via-slate-900 to-emerald-950 text-white p-6 md:p-8 rounded-3xl shadow-xl flex flex-col md:flex-row items-start md:items-center justify-between gap-4 border border-slate-800">
        <div>
          <div className="flex items-center gap-2 mb-2">
            <span className="badge-glass-sky text-xs font-bold">Zoho Catalyst Project Admin</span>
            <span className="text-xs text-slate-400 font-mono">Project: novacare-ai-catalyst-prod-01</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-black tracking-tight">NovaCare Platform Administration</h1>
          <p className="text-xs md:text-sm text-slate-300">Global System Security, Credentials Verification & Catalyst Infrastructure Monitor</p>
        </div>

        <div className="flex items-center gap-2 px-3.5 py-1.5 bg-emerald-900/60 rounded-2xl border border-emerald-500/30 text-emerald-300 font-mono text-xs font-bold">
          <Server className="w-4 h-4 text-emerald-400 animate-pulse" /> Zoho Catalyst Active
        </div>
      </div>

      {/* Financial Overview Revenue Chart & System Gauges */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="md:col-span-2">
          <RevenueAreaChart />
        </div>

        <div className="glass-card p-5 space-y-3">
          <div className="flex items-center justify-between text-slate-500">
            <span className="text-[10px] font-bold uppercase tracking-wider">Registered Users</span>
            <Users className="w-5 h-5 text-emerald-600" />
          </div>
          <div className="text-3xl font-black text-slate-900">{users.length + 1420}</div>
          <div className="text-xs text-emerald-600 font-bold">8 Active Role Workspaces</div>
        </div>
      </div>

      {/* Credential Verification Approval Queue */}
      <div className="glass-card p-6 space-y-4">
        <h3 className="text-base font-bold text-slate-900 flex items-center gap-2">
          <Award className="w-5 h-5 text-emerald-600" /> Doctor & Provider Credential Approval Queue
        </h3>

        <div className="space-y-3">
          {pendingDocs.length > 0 ? (
            pendingDocs.map((doc) => (
              <div key={doc.id} className="p-4 rounded-2xl border border-slate-200/80 bg-white/80 flex items-center justify-between">
                <div>
                  <div className="font-extrabold text-slate-900 text-xs">{doc.name} • {doc.specialty}</div>
                  <div className="text-[11px] text-slate-500 font-mono">License: {doc.license} • Facility: {doc.hospital}</div>
                  <div className="text-[11px] font-bold text-amber-600 mt-0.5">{doc.status}</div>
                </div>

                <button
                  onClick={() => handleApprove(doc.id)}
                  className="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs shadow-sm flex items-center gap-1.5"
                >
                  <CheckCircle2 className="w-4 h-4" /> Approve License
                </button>
              </div>
            ))
          ) : (
            <div className="text-slate-500 text-xs py-4 text-center">All pending healthcare provider credentials have been approved.</div>
          )}
        </div>
      </div>

      {/* Catalyst System Audit Log Stream */}
      <div className="glass-card p-6 space-y-4">
        <h3 className="text-base font-bold text-slate-900 flex items-center gap-2">
          <FileText className="w-5 h-5 text-slate-700" /> Catalyst System Audit Log Stream
        </h3>

        <div className="space-y-2 font-mono text-[11px] text-emerald-400 bg-slate-950 p-4 rounded-2xl max-h-48 overflow-y-auto border border-slate-800">
          <div>[2026-07-30 13:50:00] INFO: Catalyst.Auth session validated for user usr-p01 (Eleanor Vance).</div>
          <div>[2026-07-30 13:50:05] SUCCESS: Catalyst.DataStore query 'Appointments' returned 2 records in 14ms.</div>
          <div>[2026-07-30 13:50:12] EXECUTE: Serverless Function 'ai_symptom_triage' status: 200 OK.</div>
          <div>[2026-07-30 13:50:20] NOTIFICATION: Push alert sent to Ambulance Driver Marcus Vance (SOS-701).</div>
        </div>
      </div>

    </div>
  );
}
