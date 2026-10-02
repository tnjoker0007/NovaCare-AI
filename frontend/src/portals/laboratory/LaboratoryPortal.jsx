import React, { useState, useEffect } from 'react';
import { 
  Activity, FileText, Navigation, CheckCircle2, 
  Upload, Plus, Search, ShieldCheck
} from 'lucide-react';
import { CatalystClient } from '../../services/catalystClient';
import { LabAtHomeIllustration } from '../../components/HealthcareIllustrations';

export default function LaboratoryPortal() {
  const [labTests, setLabTests] = useState([]);
  const [reports, setReports] = useState([]);
  const [showGeneratorModal, setShowGeneratorModal] = useState(false);

  const [patientName, setPatientName] = useState('Eleanor Vance');
  const [testName, setTestName] = useState('HbA1c Diabetes Profile');
  const [reportResult, setReportResult] = useState('HbA1c: 5.6% (Normal Range), Fasting Blood Glucose: 94 mg/dL');

  useEffect(() => {
    loadLabData();
  }, []);

  const loadLabData = async () => {
    const tests = await CatalystClient.getTable('LabTests');
    const recs = await CatalystClient.getTable('MedicalRecords');
    setLabTests(tests);
    setReports(recs);
  };

  const handleGenerateReport = async () => {
    const newReport = {
      patientId: 'usr-p01',
      title: testName,
      date: new Date().toISOString().split('T')[0],
      provider: 'BioTech Diagnostics Lab',
      type: 'Lab Report',
      summary: reportResult,
      fileUrl: '#',
      verified: true
    };
    await CatalystClient.insertRow('MedicalRecords', newReport);
    setShowGeneratorModal(false);
    loadLabData();
    alert(`Digital Lab Report generated & encrypted to Catalyst FileStore!`);
  };

  return (
    <div className="space-y-6">
      
      {/* Lab Header */}
      <div className="glass-card bg-gradient-to-r from-teal-950 via-emerald-900 to-slate-900 text-white p-6 md:p-8 rounded-3xl shadow-xl flex flex-col md:flex-row items-start md:items-center justify-between gap-4 border border-slate-800">
        <div>
          <div className="flex items-center gap-2 mb-2">
            <span className="badge-glass-success text-xs font-bold">CAP & CLIA Accredited</span>
            <span className="text-xs text-teal-200 font-mono">Lab ID: LAB-BIOTECH-01</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-black tracking-tight">BioTech Diagnostics Laboratory</h1>
          <p className="text-xs md:text-sm text-teal-100">Automated Digital Diagnostic Reports & Home Phlebotomy Dispatch</p>
        </div>

        <button
          onClick={() => setShowGeneratorModal(true)}
          className="px-4 py-2.5 rounded-2xl bg-white text-emerald-900 font-bold text-xs shadow-md hover:bg-emerald-50 transition-all flex items-center gap-2"
        >
          <Plus className="w-4 h-4" /> Generate Lab Report
        </button>
      </div>

      {/* Test Catalog Grid */}
      <div className="glass-card p-6 space-y-4">
        <h3 className="text-base font-bold text-slate-900 flex items-center gap-2">
          <Activity className="w-5 h-5 text-emerald-600" /> Active Diagnostic Test Catalog
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {labTests.map((t) => (
            <div key={t.id} className="p-4 rounded-2xl border border-slate-200/80 bg-white/80 space-y-2 hover:shadow-md transition-shadow">
              <div className="flex justify-between font-extrabold text-slate-900 text-xs">
                <span>{t.testName}</span>
                <span className="text-emerald-600 font-mono">${t.price.toFixed(2)}</span>
              </div>
              <div className="text-[11px] text-slate-500">{t.category} • Turnaround: {t.TurnaroundTime}</div>
              <div className="text-[10px] text-emerald-800 font-bold bg-emerald-50 px-2 py-0.5 rounded-md w-max border border-emerald-200">
                {t.fastingRequired ? '⚠️ Fasting 10 Hours Required' : '✓ No Fasting Needed'}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Published Reports Queue */}
      <div className="glass-card p-6 space-y-4">
        <h3 className="text-base font-bold text-slate-900 flex items-center gap-2">
          <FileText className="w-5 h-5 text-emerald-600" /> Encrypted Lab Reports Queue (Catalyst FileStore)
        </h3>

        <div className="space-y-3">
          {reports.map((rep) => (
            <div key={rep.id} className="p-4 rounded-2xl border border-slate-200/80 bg-white/80 flex items-center justify-between">
              <div>
                <div className="font-extrabold text-slate-900 text-xs">{rep.title} • {rep.date}</div>
                <div className="text-[11px] text-slate-600 font-mono mt-0.5">{rep.summary}</div>
              </div>
              <span className="badge-glass-success flex items-center gap-1 text-[11px]">
                <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" /> Verified PDF
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Modal Generate Lab Report */}
      {showGeneratorModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-md">
          <div className="glass-card bg-white p-6 w-full max-w-md shadow-2xl border border-slate-200 space-y-4">
            <h3 className="text-lg font-bold text-slate-900">Publish Digital Lab Report</h3>
            
            <div className="space-y-3 text-xs font-semibold">
              <div>
                <label className="block text-slate-700 mb-1">Patient Name</label>
                <input type="text" value={patientName} onChange={(e) => setPatientName(e.target.value)} className="w-full p-2.5 rounded-xl border border-slate-200 glass-input font-bold" />
              </div>
              <div>
                <label className="block text-slate-700 mb-1">Diagnostic Test</label>
                <input type="text" value={testName} onChange={(e) => setTestName(e.target.value)} className="w-full p-2.5 rounded-xl border border-slate-200 glass-input font-bold" />
              </div>
              <div>
                <label className="block text-slate-700 mb-1">Lab Results Summary</label>
                <textarea rows={3} value={reportResult} onChange={(e) => setReportResult(e.target.value)} className="w-full p-2.5 rounded-xl border border-slate-200 glass-input text-xs font-medium" />
              </div>
            </div>

            <div className="flex gap-3 pt-2">
              <button onClick={() => setShowGeneratorModal(false)} className="flex-1 py-2.5 rounded-xl border border-slate-300 font-bold text-slate-700 text-xs">Cancel</button>
              <button onClick={handleGenerateReport} className="flex-1 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs shadow-md">Encrypt & Publish</button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}
