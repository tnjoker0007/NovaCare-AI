import React, { useState, useEffect } from 'react';
import { 
  Calendar, FileText, Pill, ShieldCheck, Wallet, ShieldAlert, 
  Clock, Plus, Search, CheckCircle2, Download, AlertCircle, 
  MapPin, Heart, ArrowUpRight, Sparkles, Navigation, User, ChevronRight, Activity, Stethoscope, Truck, DollarSign
} from 'lucide-react';
import { CatalystClient } from '../../services/catalystClient';
import GPSTrackerMap from '../../components/GPSTrackerMap';
import HealthTrendChart from '../../components/HealthTrendChart';
import QuickActionsGrid from '../../components/QuickActionsGrid';
import { Doctor3DIllustration, LabAtHomeIllustration, InsuranceShieldGraphic } from '../../components/HealthcareIllustrations';

export default function PatientPortal({ activeTab = 'dashboard', onOpenVoiceModal, onOpenQRModal, onTriggerSOS }) {
  const [appointments, setAppointments] = useState([]);
  const [medicalRecords, setMedicalRecords] = useState([]);
  const [prescriptions, setPrescriptions] = useState([]);
  const [pharmacyInventory, setPharmacyInventory] = useState([]);
  const [labTests, setLabTests] = useState([]);
  const [claims, setClaims] = useState([]);
  const [wallet, setWallet] = useState({ balance: 780.50, transactions: [] });

  // Booking Modal State
  const [showBookingModal, setShowBookingModal] = useState(false);
  const [newDoctor, setNewDoctor] = useState('Dr. Sarah Johnson (Cardiology)');
  const [newDate, setNewDate] = useState('2026-08-05');
  const [newType, setNewType] = useState('In-Person Visit');

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    const apts = await CatalystClient.getTable('Appointments');
    const recs = await CatalystClient.getTable('MedicalRecords');
    const rxs = await CatalystClient.getTable('Prescriptions');
    const inv = await CatalystClient.getTable('PharmacyInventory');
    const labs = await CatalystClient.getTable('LabTests');
    const clms = await CatalystClient.getTable('InsuranceClaims');
    const txs = await CatalystClient.getTable('WalletTransactions');

    setAppointments(apts);
    setMedicalRecords(recs);
    setPrescriptions(rxs);
    setPharmacyInventory(inv);
    setLabTests(labs);
    setClaims(clms);
    setWallet({ balance: 780.50, transactions: txs });
  };

  const handleBookAppointment = async () => {
    const newApt = {
      patientId: 'usr-p01',
      patientName: 'Eleanor Vance',
      doctorId: 'usr-d01',
      doctorName: newDoctor.split(' (')[0],
      specialty: newDoctor.split(' (')[1]?.replace(')', '') || 'General',
      date: newDate,
      time: '10:30 AM',
      status: 'Confirmed',
      type: newType,
      notes: 'Scheduled via Patient Portal'
    };
    await CatalystClient.insertRow('Appointments', newApt);
    setShowBookingModal(false);
    loadData();
  };

  // --- Sub-View Renderers Based on Active Tab ---
  
  // 1. Appointments Tab View
  if (activeTab === 'appointments') {
    return (
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-2xl font-black text-slate-900">Doctor Appointments</h2>
            <p className="text-xs text-slate-500 font-medium">Manage upcoming consultations and tele-health video visits.</p>
          </div>
          <button
            onClick={() => setShowBookingModal(true)}
            className="px-4 py-2.5 rounded-2xl bg-gradient-to-r from-sky-600 to-emerald-600 hover:from-sky-700 hover:to-emerald-700 text-white font-bold text-xs shadow-md flex items-center gap-2"
          >
            <Plus className="w-4 h-4" /> Book Consultation
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {appointments.map((apt) => (
            <div key={apt.id} className="glass-card p-5 space-y-3 border border-slate-200">
              <div className="flex justify-between items-start">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-2xl bg-sky-50 text-sky-600 border border-sky-100 flex items-center justify-center font-bold text-lg">
                    🩺
                  </div>
                  <div>
                    <h4 className="font-extrabold text-base text-slate-900">{apt.doctorName}</h4>
                    <p className="text-xs font-bold text-sky-600">{apt.specialty}</p>
                  </div>
                </div>
                <span className="badge-glass-success text-[10px]">{apt.status}</span>
              </div>

              <div className="p-3 rounded-xl bg-slate-50 border border-slate-200/80 flex items-center justify-between text-xs font-bold text-slate-700">
                <span>📅 {apt.date} at {apt.time}</span>
                <span className="text-emerald-700">{apt.type}</span>
              </div>

              <p className="text-xs text-slate-600 leading-relaxed font-medium">{apt.notes}</p>

              <div className="flex gap-2 pt-2 border-t border-slate-100">
                <button onClick={() => alert("Joining HD Telehealth Video Room...")} className="flex-1 py-2 rounded-xl bg-sky-600 hover:bg-sky-700 text-white font-bold text-xs">
                  Join Telehealth
                </button>
                <button onClick={() => alert("Reschedule request sent to clinic")} className="px-3 py-2 rounded-xl border border-slate-200 text-slate-700 font-bold text-xs">
                  Reschedule
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  // 2. Doctors Roster View
  if (activeTab === 'doctors') {
    return (
      <div className="space-y-6">
        <div>
          <h2 className="text-2xl font-black text-slate-900">Find Specialists & Doctors</h2>
          <p className="text-xs text-slate-500 font-medium">Top-rated certified specialists available for online and OPD consultations.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            { name: 'Dr. Aris Thorne', spec: 'Cardiology', exp: '14 Yrs Exp', rating: '4.9 ★', hosp: 'St. Jude Memorial' },
            { name: 'Dr. Elena Rostova', spec: 'Neurology', exp: '11 Yrs Exp', rating: '4.8 ★', hosp: 'Boston General' },
            { name: 'Dr. Sarah Johnson', spec: 'General Medicine', exp: '9 Yrs Exp', rating: '4.9 ★', hosp: 'St. Jude Memorial' }
          ].map((doc, idx) => (
            <div key={idx} className="glass-card glass-card-hover p-6 space-y-4 text-center">
              <div className="w-16 h-16 rounded-full bg-gradient-to-tr from-sky-500 to-emerald-400 text-white mx-auto flex items-center justify-center font-bold text-2xl shadow-md">
                👨‍⚕️
              </div>
              <div>
                <h3 className="font-extrabold text-base text-slate-900">{doc.name}</h3>
                <p className="text-xs font-bold text-sky-600">{doc.spec}</p>
                <p className="text-[11px] text-slate-500 font-medium">{doc.hosp} • {doc.exp}</p>
              </div>
              <span className="badge-glass-sky text-xs">{doc.rating} Rating</span>
              <button onClick={() => setShowBookingModal(true)} className="w-full py-2.5 rounded-2xl bg-gradient-to-r from-sky-600 to-emerald-600 text-white font-bold text-xs shadow-md">
                Book Consultation
              </button>
            </div>
          ))}
        </div>
      </div>
    );
  }

  // 3. Medical Records & Lab PDF View
  if (activeTab === 'records') {
    return (
      <div className="space-y-6">
        <div>
          <h2 className="text-2xl font-black text-slate-900">Medical Records & Reports</h2>
          <p className="text-xs text-slate-500 font-medium">Encrypted diagnostic lab reports, cardiac ECG scans, and doctor prescriptions.</p>
        </div>

        <div className="space-y-4">
          {medicalRecords.map((rec) => (
            <div key={rec.id} className="glass-card p-5 flex flex-col md:flex-row items-start md:items-center justify-between gap-4 border border-slate-200">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-2xl bg-sky-50 text-sky-600 border border-sky-100 flex items-center justify-center font-bold text-lg">
                  📑
                </div>
                <div>
                  <h4 className="font-extrabold text-base text-slate-900">{rec.title}</h4>
                  <p className="text-xs text-slate-500 font-medium">{rec.provider} • Date: {rec.date}</p>
                  <p className="text-xs text-slate-700 font-bold mt-1">{rec.summary}</p>
                </div>
              </div>

              <div className="flex gap-2">
                <span className="badge-glass-success text-[10px] self-center">HIPAA Verified</span>
                <button onClick={() => alert(`Downloading official PDF for ${rec.title}...`)} className="px-4 py-2 rounded-xl bg-sky-600 hover:bg-sky-700 text-white font-bold text-xs flex items-center gap-1.5 shadow-sm">
                  <Download className="w-3.5 h-3.5" /> Download PDF
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  // 4. Pharmacy & Medicine Store View
  if (activeTab === 'pharmacy') {
    return (
      <div className="space-y-6">
        <div className="flex justify-between items-center">
          <div>
            <h2 className="text-2xl font-black text-slate-900">Medicine Store & Inventory</h2>
            <p className="text-xs text-slate-500 font-medium">Order genuine prescribed and OTC medicines with 15-min express delivery.</p>
          </div>
          <span className="badge-glass-success text-xs">MediQuick Hub Active</span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {pharmacyInventory.map((item) => (
            <div key={item.id} className="glass-card p-5 space-y-3 border border-slate-200">
              <div className="flex justify-between items-start">
                <span className="text-2xl">💊</span>
                <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${item.rxRequired ? 'bg-amber-100 text-amber-800' : 'bg-emerald-100 text-emerald-800'}`}>
                  {item.rxRequired ? 'Prescription Required' : 'OTC Available'}
                </span>
              </div>
              <div>
                <h3 className="font-extrabold text-base text-slate-900">{item.name}</h3>
                <p className="text-xs text-slate-500 font-medium">{item.category}</p>
              </div>
              <div className="flex justify-between items-center border-t border-slate-100 pt-2 text-xs font-bold">
                <span className="text-emerald-600 text-base">${item.unitPrice.toFixed(2)}</span>
                <span className="text-slate-500">Stock: {item.stock}</span>
              </div>
              <button onClick={() => alert(`Added ${item.name} to cart. Processing order with MediQuick...`)} className="w-full py-2.5 rounded-2xl bg-gradient-to-r from-sky-600 to-emerald-600 text-white font-bold text-xs shadow-md">
                Order Medicine Now
              </button>
            </div>
          ))}
        </div>
      </div>
    );
  }

  // 5. Laboratory Test Catalog View
  if (activeTab === 'laboratory') {
    return (
      <div className="space-y-6">
        <div>
          <h2 className="text-2xl font-black text-slate-900">Diagnostic Tests & Home Samples</h2>
          <p className="text-xs text-slate-500 font-medium">Book lab sample collection at your doorstep with 12-hour digital report turnaround.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {labTests.map((lab) => (
            <div key={lab.id} className="glass-card p-5 space-y-3 border border-slate-200">
              <div className="flex justify-between items-start">
                <span className="text-2xl">🧪</span>
                <span className="badge-glass-sky text-[10px]">{lab.TurnaroundTime}</span>
              </div>
              <div>
                <h3 className="font-extrabold text-base text-slate-900">{lab.testName}</h3>
                <p className="text-xs text-slate-500 font-medium">{lab.category} • Fasting: {lab.fastingRequired ? 'Required' : 'None'}</p>
              </div>
              <div className="flex justify-between items-center border-t border-slate-100 pt-2 text-xs font-bold">
                <span className="text-emerald-600 text-base">${lab.price.toFixed(2)}</span>
                <span className="text-sky-600">Home Collection</span>
              </div>
              <button onClick={() => alert(`Booked Home Phlebotomist for ${lab.testName}. Partner BioTech Diagnostic will contact you.`)} className="w-full py-2.5 rounded-2xl bg-gradient-to-r from-sky-600 to-emerald-600 text-white font-bold text-xs shadow-md">
                Book Home Sample
              </button>
            </div>
          ))}
        </div>
      </div>
    );
  }

  // 6. Insurance View
  if (activeTab === 'insurance') {
    return (
      <div className="space-y-6">
        <div>
          <h2 className="text-2xl font-black text-slate-900">Insurance Policies & Claims</h2>
          <p className="text-xs text-slate-500 font-medium">Automated cashless pre-authorization and instant claim settlements.</p>
        </div>

        {claims.map((clm) => (
          <div key={clm.id} className="glass-card p-6 space-y-4 border border-slate-200">
            <div className="flex justify-between items-start">
              <div>
                <span className="badge-glass-sky text-xs">Policy #{clm.policyNo}</span>
                <h3 className="text-lg font-black text-slate-900 mt-1">{clm.provider}</h3>
                <p className="text-xs text-slate-500 font-medium">{clm.coverageType} • Submitted: {clm.dateSubmitted}</p>
              </div>
              <span className="badge-glass-success text-xs font-bold">{clm.status}</span>
            </div>

            <div className="grid grid-cols-2 gap-4 p-3 rounded-2xl bg-slate-50 border border-slate-200 text-xs font-bold">
              <div>
                <span className="text-slate-400 block text-[10px]">CLAIMED AMOUNT</span>
                <span className="text-slate-900 text-base">${clm.claimAmount.toFixed(2)}</span>
              </div>
              <div>
                <span className="text-slate-400 block text-[10px]">APPROVED PAYOUT</span>
                <span className="text-emerald-600 text-base">${clm.approvedAmount.toFixed(2)}</span>
              </div>
            </div>

            <button onClick={() => alert("Downloading Insurance Cashless Clearance Certificate...")} className="px-4 py-2 rounded-xl bg-sky-600 text-white font-bold text-xs shadow-sm">
              Download Cashless Approval Certificate
            </button>
          </div>
        ))}
      </div>
    );
  }

  // 7. Emergency & Ambulance Live GPS Navigation
  if (activeTab === 'emergency' || activeTab === 'ambulance') {
    return (
      <div className="space-y-6">
        <div className="flex justify-between items-center">
          <div>
            <h2 className="text-2xl font-black text-slate-900">Emergency SOS & Live GPS Telemetry</h2>
            <p className="text-xs text-slate-500 font-medium">Real-time OpenStreetMap ambulance tracking with paramedic call link.</p>
          </div>
          <button onClick={onTriggerSOS} className="px-4 py-2 bg-red-600 hover:bg-red-700 text-white font-bold text-xs rounded-xl shadow-lg animate-pulse">
            🚨 Trigger Emergency SOS
          </button>
        </div>

        <GPSTrackerMap 
          type="ambulance"
          title="Emergency SOS Ambulance GPS Route"
          driverName="Driver Marcus Vance (AMB-911)"
          vehicleNo="Advanced Life Support Unit #01"
          etaMinutes={6}
        />
      </div>
    );
  }

  // 8. Express Delivery Tracking
  if (activeTab === 'delivery') {
    return (
      <div className="space-y-6">
        <div>
          <h2 className="text-2xl font-black text-slate-900">Express Medicine Delivery Tracker</h2>
          <p className="text-xs text-slate-500 font-medium">Live rider GPS telemetry with 4-digit security PIN verification.</p>
        </div>

        <GPSTrackerMap 
          type="delivery"
          title="Live Rider Telemetry Navigation"
          driverName="Rider David Chen"
          vehicleNo="Electric Scooter #42"
          etaMinutes={14}
        />
      </div>
    );
  }

  // 9. Wallet & Payments View
  if (activeTab === 'wallet') {
    return (
      <div className="space-y-6">
        <div className="glass-card p-6 bg-gradient-to-r from-sky-600 to-emerald-600 text-white rounded-3xl space-y-3">
          <div className="text-xs font-bold text-sky-100 uppercase tracking-wider">Health Wallet Balance</div>
          <div className="text-4xl font-black">${wallet.balance.toFixed(2)}</div>
          <p className="text-xs text-emerald-100 font-medium">Zoho Catalyst Pay Instant Cashless Settlement Active</p>
        </div>

        <div className="glass-card p-6 space-y-4 border border-slate-200">
          <h3 className="text-base font-bold text-slate-900">Recent Wallet Transactions</h3>
          <div className="space-y-3">
            {wallet.transactions.map((tx) => (
              <div key={tx.id} className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200/80 flex justify-between items-center text-xs font-bold">
                <div>
                  <div className="text-slate-900">{tx.description}</div>
                  <div className="text-slate-400 text-[10px]">{tx.date}</div>
                </div>
                <span className={tx.type === 'Credit' ? 'text-emerald-600 text-sm' : 'text-red-600 text-sm'}>
                  {tx.type === 'Credit' ? '+' : '-'}${tx.amount.toFixed(2)}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  // Default Dashboard Overview View (When activeTab === 'dashboard')
  return (
    <div className="space-y-6">
      
      {/* Hero Banner with 3D Doctor Illustration */}
      <div className="glass-card bg-gradient-to-r from-emerald-500/10 via-teal-500/10 to-sky-500/10 border border-emerald-100 p-6 md:p-8 rounded-3xl shadow-sm relative overflow-hidden flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="space-y-2 max-w-xl">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-white/80 backdrop-blur-md rounded-full text-xs font-bold text-emerald-700 border border-emerald-200">
            <span>✨ Welcome back, Eleanor Vance! 👋</span>
          </div>
          <h1 className="text-2xl md:text-3xl font-black text-slate-900 tracking-tight">
            Here's your health overview for today
          </h1>
          <p className="text-slate-600 text-xs md:text-sm leading-relaxed font-medium">
            Your vitals are synchronized with Zoho Catalyst Cloud DataStore. 1 upcoming doctor consultation and 1 active medicine order.
          </p>

          <div className="flex items-center gap-3 pt-2">
            <button
              onClick={onOpenQRModal}
              className="px-4 py-2.5 rounded-2xl bg-white/90 hover:bg-white text-emerald-800 font-bold text-xs shadow-sm border border-emerald-200 transition-all hover:scale-105 flex items-center gap-2"
            >
              💳 Universal QR Card
            </button>
            <button
              onClick={onOpenVoiceModal}
              className="px-4 py-2.5 rounded-2xl bg-gradient-to-r from-sky-600 to-emerald-600 hover:from-sky-700 hover:to-emerald-700 text-white font-bold text-xs shadow-md transition-all hover:scale-105 flex items-center gap-2"
            >
              <Sparkles className="w-4 h-4" /> NovaCare AI Voice
            </button>
          </div>
        </div>

        {/* 3D Doctor Illustration Asset */}
        <Doctor3DIllustration className="w-48 h-48 md:w-56 md:h-56" />
      </div>

      {/* 4 Quick Stat Cards Grid */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        
        {/* Card 1: Appointments */}
        <div className="glass-card glass-card-hover p-5 space-y-2">
          <div className="flex items-center justify-between text-slate-400">
            <span className="text-[11px] font-bold uppercase tracking-wider">Appointments</span>
            <div className="w-8 h-8 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center">
              <Calendar className="w-4 h-4" />
            </div>
          </div>
          <div className="text-3xl font-black text-slate-900">{appointments.length || 2}</div>
          <div className="text-xs text-emerald-600 font-bold">Upcoming</div>
        </div>

        {/* Card 2: Medications */}
        <div className="glass-card glass-card-hover p-5 space-y-2">
          <div className="flex items-center justify-between text-slate-400">
            <span className="text-[11px] font-bold uppercase tracking-wider">Medications</span>
            <div className="w-8 h-8 rounded-xl bg-sky-50 text-sky-600 flex items-center justify-center">
              <Pill className="w-4 h-4" />
            </div>
          </div>
          <div className="text-3xl font-black text-slate-900">3</div>
          <div className="text-xs text-sky-600 font-bold">Due Today</div>
        </div>

        {/* Card 3: Lab Reports */}
        <div className="glass-card glass-card-hover p-5 space-y-2">
          <div className="flex items-center justify-between text-slate-400">
            <span className="text-[11px] font-bold uppercase tracking-wider">Lab Reports</span>
            <div className="w-8 h-8 rounded-xl bg-teal-50 text-teal-600 flex items-center justify-center">
              <Activity className="w-4 h-4" />
            </div>
          </div>
          <div className="text-3xl font-black text-slate-900">{medicalRecords.length || 2}</div>
          <div className="text-xs text-teal-600 font-bold">Verified PDF</div>
        </div>

        {/* Card 4: Health Score */}
        <div className="glass-card glass-card-hover p-5 space-y-2">
          <div className="flex items-center justify-between text-slate-400">
            <span className="text-[11px] font-bold uppercase tracking-wider">Health Score</span>
            <div className="w-8 h-8 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center">
              <Heart className="w-4 h-4" />
            </div>
          </div>
          <div className="text-3xl font-black text-slate-900">82%</div>
          <div className="text-xs text-emerald-600 font-bold">Good</div>
        </div>

      </div>

      {/* Main Dashboard Rows */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Left Column: Upcoming Appointment + Bezier Chart */}
        <div className="lg:col-span-2 space-y-6">
          
          {/* Upcoming Appointment Card */}
          <div className="glass-card p-6 space-y-4">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <h3 className="text-base font-bold text-slate-900">Upcoming Appointment</h3>
              <button 
                onClick={() => setShowBookingModal(true)}
                className="text-xs font-bold text-emerald-600 hover:text-emerald-700 flex items-center gap-1"
              >
                Book New <ChevronRight className="w-4 h-4" />
              </button>
            </div>

            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
              <div className="flex items-center gap-4">
                <div className="w-14 h-14 rounded-2xl bg-gradient-to-tr from-sky-500 to-emerald-400 text-white flex items-center justify-center font-bold text-xl shadow-md">
                  👩‍⚕️
                </div>
                <div>
                  <h4 className="font-extrabold text-base text-slate-900">Dr. Aris Thorne</h4>
                  <p className="text-xs text-slate-500 font-medium">Cardiologist • St. Jude Hospital</p>
                  <div className="flex items-center gap-4 mt-2 text-xs font-bold text-slate-700">
                    <span>📅 31 July 2026</span>
                    <span>⏰ 10:30 AM</span>
                  </div>
                </div>
              </div>

              <button 
                onClick={() => alert("Joining HD Telehealth Video Room...")}
                className="w-full sm:w-auto px-4 py-2.5 rounded-2xl bg-emerald-50 text-emerald-700 hover:bg-emerald-100 font-bold text-xs border border-emerald-200 transition-colors"
              >
                Join Video Room
              </button>
            </div>
          </div>

          {/* Interactive Bezier Area Trend Chart */}
          <HealthTrendChart />

          {/* Quick Actions Grid */}
          <QuickActionsGrid 
            onBookDoctor={() => setShowBookingModal(true)}
            onOrderMedicines={() => alert("Opening Medicine Catalog...")}
            onLabTest={() => alert("Booking Home Sample Collection...")}
            onTriggerSOS={onTriggerSOS}
          />
        </div>

        {/* Right Column: Recent Reports + Lab Promo + Delivery Tracking */}
        <div className="space-y-6">
          
          {/* Recent Reports Widget */}
          <div className="glass-card p-6 space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-base font-bold text-slate-900">Recent Reports</h3>
              <button onClick={() => alert("Viewing all records...")} className="text-xs font-bold text-emerald-600 hover:text-emerald-700">View All</button>
            </div>

            <div className="space-y-3">
              <div className="p-3 rounded-2xl bg-white/80 border border-slate-200/80 flex items-center justify-between hover:bg-white transition-colors cursor-pointer">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-sky-50 text-sky-600 flex items-center justify-center">
                    <FileText className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-xs font-bold text-slate-900">Lipid Profile Report</div>
                    <div className="text-[11px] text-slate-400">15 July 2026</div>
                  </div>
                </div>
                <ChevronRight className="w-4 h-4 text-slate-400" />
              </div>

              <div className="p-3 rounded-2xl bg-white/80 border border-slate-200/80 flex items-center justify-between hover:bg-white transition-colors cursor-pointer">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center">
                    <Heart className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-xs font-bold text-slate-900">Cardiac Echocardiogram</div>
                    <div className="text-[11px] text-slate-400">10 June 2026</div>
                  </div>
                </div>
                <ChevronRight className="w-4 h-4 text-slate-400" />
              </div>
            </div>
          </div>

          {/* Express Delivery Tracking */}
          <GPSTrackerMap 
            type="delivery"
            title="Live Medicine Delivery Tracking"
            driverName="Rider David Chen"
            vehicleNo="Electric Scooter #42"
            etaMinutes={14}
          />

        </div>

      </div>

      {/* Appointment Booking Modal */}
      {showBookingModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-md">
          <div className="glass-card bg-white p-6 w-full max-w-md shadow-2xl border border-slate-200">
            <h3 className="text-lg font-bold text-slate-900 mb-4">Book Doctor Consultation</h3>
            
            <div className="space-y-4 text-xs font-semibold">
              <div>
                <label className="block text-slate-700 mb-1">Select Doctor & Specialty</label>
                <select 
                  value={newDoctor} 
                  onChange={(e) => setNewDoctor(e.target.value)}
                  className="w-full p-3 rounded-xl border border-slate-200 glass-input font-bold"
                >
                  <option>Dr. Sarah Johnson (Cardiology)</option>
                  <option>Dr. Aris Thorne (Cardiology)</option>
                  <option>Dr. Elena Rostova (Neurology)</option>
                </select>
              </div>

              <div>
                <label className="block text-slate-700 mb-1">Preferred Date</label>
                <input 
                  type="date" 
                  value={newDate}
                  onChange={(e) => setNewDate(e.target.value)}
                  className="w-full p-3 rounded-xl border border-slate-200 glass-input font-bold"
                />
              </div>

              <div>
                <label className="block text-slate-700 mb-1">Consultation Mode</label>
                <select 
                  value={newType}
                  onChange={(e) => setNewType(e.target.value)}
                  className="w-full p-3 rounded-xl border border-slate-200 glass-input font-bold"
                >
                  <option>In-Person Visit</option>
                  <option>HD Telehealth Video Room</option>
                </select>
              </div>
            </div>

            <div className="flex gap-3 mt-6">
              <button 
                onClick={() => setShowBookingModal(false)}
                className="flex-1 py-2.5 rounded-xl border border-slate-300 font-bold text-slate-700 text-xs"
              >
                Cancel
              </button>
              <button 
                onClick={handleBookAppointment}
                className="flex-1 py-2.5 rounded-xl bg-gradient-to-r from-sky-600 to-emerald-600 text-white font-bold text-xs shadow-md"
              >
                Confirm Appointment
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}
