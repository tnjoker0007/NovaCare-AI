import React, { useState, useEffect } from 'react';
import { 
  Calendar, Users, Pill, FileText, Video, Stethoscope, 
  CheckCircle2, Clock, Plus, Search, ShieldCheck, VideoOff, Activity
} from 'lucide-react';
import { CatalystClient } from '../../services/catalystClient';
import { AppointmentsBarChart } from '../../components/AnalyticsCharts';

export default function DoctorPortal({ onOpenVoiceModal }) {
  const [appointments, setAppointments] = useState([]);
  const [selectedApt, setSelectedApt] = useState(null);
  const [showPrescriptionModal, setShowPrescriptionModal] = useState(false);
  const [showVideoModal, setShowVideoModal] = useState(false);

  const [medName, setMedName] = useState('Atorvastatin 20mg');
  const [dosage, setDosage] = useState('Once daily at bedtime');
  const [duration, setDuration] = useState('30 Days');

  useEffect(() => {
    loadDoctorData();
  }, []);

  const loadDoctorData = async () => {
    const apts = await CatalystClient.getTable('Appointments');
    setAppointments(apts);
    if (apts.length > 0) setSelectedApt(apts[0]);
  };

  const handleIssuePrescription = async () => {
    if (!selectedApt) return;
    const newRx = {
      patientId: selectedApt.patientId,
      doctorName: 'Dr. Aris Thorne',
      date: new Date().toISOString().split('T')[0],
      medicines: [{ name: medName, dosage: dosage, duration: duration }],
      status: 'Active',
      pharmacyAssigned: 'MediQuick Pharmacy Hub'
    };
    await CatalystClient.insertRow('Prescriptions', newRx);
    setShowPrescriptionModal(false);
    alert(`E-Prescription issued successfully for ${selectedApt.patientName} & synced to Catalyst DataStore.`);
  };

  return (
    <div className="space-y-6">
      
      {/* Doctor Header Banner */}
      <div className="glass-card bg-gradient-to-r from-slate-900 via-emerald-950 to-slate-900 text-white p-6 md:p-8 rounded-3xl shadow-xl flex flex-col md:flex-row items-start md:items-center justify-between gap-4 border border-slate-800">
        <div>
          <div className="flex items-center gap-2 mb-2">
            <span className="badge-glass-success text-xs font-bold">Doctor On-Call Duty</span>
            <span className="text-xs text-slate-300 font-mono">License: MD-MASS-9942</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-black tracking-tight">Dr. Aris Thorne, MD</h1>
          <p className="text-xs md:text-sm text-slate-300">Senior Cardiologist • St. Jude Memorial Hospital</p>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={() => setShowVideoModal(true)}
            className="px-4 py-2.5 rounded-2xl bg-emerald-500 hover:bg-emerald-600 text-white font-bold text-xs shadow-md flex items-center gap-2 transition-all hover:scale-105"
          >
            <Video className="w-4 h-4" /> Telehealth Video Room
          </button>
        </div>
      </div>

      {/* Main Layout Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Left: Schedule Roster & Analytics Chart */}
        <div className="space-y-6">
          <AppointmentsBarChart />

          <div className="glass-card p-5 space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="font-extrabold text-slate-900 text-sm flex items-center gap-2">
                <Calendar className="w-4 h-4 text-emerald-600" /> Today's Consultations
              </h3>
              <span className="badge-glass-sky">{appointments.length} Patients</span>
            </div>

            <div className="space-y-3">
              {appointments.map((apt) => (
                <div 
                  key={apt.id}
                  onClick={() => setSelectedApt(apt)}
                  className={`p-3.5 rounded-2xl border cursor-pointer transition-all ${
                    selectedApt?.id === apt.id 
                      ? 'border-emerald-500 bg-emerald-50/80 shadow-sm' 
                      : 'border-slate-200/80 bg-white/80 hover:bg-white'
                  }`}
                >
                  <div className="flex justify-between items-start mb-1">
                    <span className="font-bold text-slate-900 text-xs">{apt.patientName}</span>
                    <span className="text-[10px] font-bold text-emerald-700 bg-emerald-100 px-2 py-0.5 rounded-full">
                      {apt.time}
                    </span>
                  </div>
                  <div className="text-[11px] text-slate-500">{apt.type} • {apt.notes}</div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right: Active Patient Clinical Dashboard */}
        <div className="lg:col-span-2 space-y-6">
          {selectedApt ? (
            <div className="glass-card p-6 space-y-6">
              
              {/* Patient Header Summary Bar */}
              <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center p-4 bg-white/80 rounded-2xl border border-slate-200/80 gap-4">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-emerald-500 to-teal-400 text-white flex items-center justify-center font-bold text-lg shadow-sm">
                    {selectedApt.patientName.slice(0, 2)}
                  </div>
                  <div>
                    <h3 className="font-extrabold text-base text-slate-900">{selectedApt.patientName}</h3>
                    <p className="text-xs text-slate-500">Female, 64 Yrs • Blood: O+ • Allergy: Penicillin</p>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    onClick={() => setShowPrescriptionModal(true)}
                    className="px-3.5 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs shadow-sm flex items-center gap-1.5"
                  >
                    <Pill className="w-4 h-4" /> Issue E-Prescription
                  </button>
                  <button
                    onClick={() => setShowVideoModal(true)}
                    className="px-3.5 py-2 rounded-xl bg-sky-50 text-sky-700 hover:bg-sky-100 font-bold text-xs border border-sky-200 flex items-center gap-1.5"
                  >
                    <Video className="w-4 h-4" /> Start Tele-Consult
                  </button>
                </div>
              </div>

              {/* Clinical Notes & Vitals */}
              <div className="space-y-2">
                <h4 className="font-extrabold text-slate-900 text-xs flex items-center gap-2">
                  <Stethoscope className="w-4 h-4 text-emerald-600" /> Chief Complaints & Doctor Assessment
                </h4>
                <textarea
                  defaultValue={selectedApt.notes}
                  rows={4}
                  className="w-full p-3 rounded-2xl glass-input text-xs text-slate-800 font-medium"
                  placeholder="Record patient symptoms, blood pressure readings, and treatment protocol..."
                ></textarea>
              </div>

              {/* Linked Lab Diagnostics */}
              <div className="space-y-2">
                <h4 className="font-extrabold text-slate-900 text-xs">Linked Lab Diagnostics & Scans</h4>
                <div className="p-3.5 rounded-2xl bg-slate-100/70 border border-slate-200 text-xs space-y-2">
                  <div className="flex justify-between font-bold text-slate-800">
                    <span>Lipid Profile & Glucose Panel</span>
                    <span className="text-emerald-600">Verified by BioTech Diagnostics</span>
                  </div>
                  <p className="text-slate-600 font-mono text-[11px]">Cholesterol: 185 mg/dL, HDL: 55 mg/dL, Fasting Blood Glucose: 92 mg/dL</p>
                </div>
              </div>

            </div>
          ) : (
            <div className="glass-card p-12 text-center text-slate-400 text-xs font-semibold">
              Select a patient from the consultation schedule to open clinical chart.
            </div>
          )}
        </div>

      </div>

      {/* E-Prescription Modal */}
      {showPrescriptionModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-md">
          <div className="glass-card bg-white p-6 w-full max-w-md shadow-2xl border border-slate-200 space-y-4">
            <h3 className="text-lg font-bold text-slate-900">Issue E-Prescription</h3>
            <p className="text-xs text-slate-500">Patient: {selectedApt?.patientName} • Synchronized to Pharmacy Hub</p>

            <div className="space-y-3 text-xs font-semibold">
              <div>
                <label className="block text-slate-700 mb-1">Medication Name</label>
                <input 
                  type="text" 
                  value={medName}
                  onChange={(e) => setMedName(e.target.value)}
                  className="w-full p-2.5 rounded-xl border border-slate-200 glass-input font-bold" 
                />
              </div>
              <div>
                <label className="block text-slate-700 mb-1">Dosage Frequency</label>
                <input 
                  type="text" 
                  value={dosage}
                  onChange={(e) => setDosage(e.target.value)}
                  className="w-full p-2.5 rounded-xl border border-slate-200 glass-input font-bold" 
                />
              </div>
              <div>
                <label className="block text-slate-700 mb-1">Duration</label>
                <input 
                  type="text" 
                  value={duration}
                  onChange={(e) => setDuration(e.target.value)}
                  className="w-full p-2.5 rounded-xl border border-slate-200 glass-input font-bold" 
                />
              </div>
            </div>

            <div className="flex gap-3 pt-2">
              <button 
                onClick={() => setShowPrescriptionModal(false)}
                className="flex-1 py-2.5 rounded-xl border border-slate-300 font-bold text-slate-700 text-xs"
              >
                Cancel
              </button>
              <button 
                onClick={handleIssuePrescription}
                className="flex-1 py-2.5 rounded-xl bg-emerald-600 text-white font-bold text-xs shadow-md hover:bg-emerald-700"
              >
                Dispatch E-Prescription
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Telehealth Video Call Simulator Modal */}
      {showVideoModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/90 backdrop-blur-md">
          <div className="glass-card bg-slate-950 p-6 w-full max-w-3xl shadow-2xl border border-slate-800 text-white space-y-4">
            <div className="flex justify-between items-center border-b border-slate-800 pb-3">
              <div className="flex items-center gap-2">
                <span className="w-3 h-3 rounded-full bg-red-500 animate-ping"></span>
                <span className="font-bold text-xs">HD Telehealth Video Consultation (Live WebRTC)</span>
              </div>
              <button onClick={() => setShowVideoModal(false)} className="text-slate-400 hover:text-white text-xs">
                ✕ Close
              </button>
            </div>

            <div className="relative h-80 bg-slate-900 rounded-2xl overflow-hidden border border-slate-800 flex items-center justify-center">
              <div className="text-center space-y-2">
                <div className="w-20 h-20 rounded-full bg-emerald-600/30 border-2 border-emerald-500 text-white flex items-center justify-center text-3xl font-bold mx-auto">
                  EV
                </div>
                <div className="font-extrabold text-base">Eleanor Vance (Patient)</div>
                <div className="text-[11px] text-emerald-400 font-mono">Encrypted WebRTC Channel • 1080p 60fps</div>
              </div>

              <div className="absolute bottom-4 right-4 w-32 h-24 bg-slate-800 rounded-2xl border border-slate-600 flex items-center justify-center text-xs text-slate-300 font-bold shadow-lg">
                Dr. Aris Thorne
              </div>
            </div>

            <div className="flex items-center justify-center gap-4 pt-2">
              <button className="px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-xs font-bold text-white">🎤 Mute</button>
              <button onClick={() => setShowVideoModal(false)} className="px-6 py-2.5 rounded-2xl bg-red-600 hover:bg-red-700 text-white font-bold text-xs shadow-lg">
                End Consultation
              </button>
              <button className="px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-xs font-bold text-white">📹 Camera</button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}
