import React, { useState } from 'react';
import LandingPage from './pages/LandingPage';
import PortalSelection from './pages/PortalSelection';
import PatientLogin from './pages/auth/PatientLogin';
import RoleLogin from './pages/auth/RoleLogin';

import Navbar from './components/Navbar';
import Sidebar from './components/Sidebar';
import NovaCareAIVoiceModal from './components/NovaCareAIVoiceModal';
import QRHealthCardModal from './components/QRHealthCardModal';
import { AIOrbVisualizer } from './components/HealthcareIllustrations';
import { AlertTriangle, Sparkles, LogOut } from 'lucide-react';

// Portals
import PatientPortal from './portals/patient/PatientPortal';
import DoctorPortal from './portals/doctor/DoctorPortal';
import HospitalPortal from './portals/hospital/HospitalPortal';
import PharmacyPortal from './portals/pharmacy/PharmacyPortal';
import LaboratoryPortal from './portals/laboratory/LaboratoryPortal';
import AmbulancePortal from './portals/ambulance/AmbulancePortal';
import DeliveryPortal from './portals/delivery/DeliveryPortal';
import AdminPortal from './portals/admin/AdminPortal';

export default function App() {
  // Navigation State: 'landing' | 'portal_select' | 'login_patient' | 'login_role' | 'dashboard'
  const [currentView, setCurrentView] = useState('landing');
  const [currentRole, setCurrentRole] = useState('patient');
  const [activeTab, setActiveTab] = useState('dashboard');
  
  // Modals
  const [voiceModalOpen, setVoiceModalOpen] = useState(false);
  const [qrModalOpen, setQrModalOpen] = useState(false);
  const [sosBannerActive, setSosBannerActive] = useState(false);

  // Accessibility Toggles
  const [highContrast, setHighContrast] = useState(false);
  const [largeText, setLargeText] = useState(false);

  const handleRoleChange = (newRole) => {
    setCurrentRole(newRole);
    setActiveTab('dashboard');
  };

  const handleLoginSuccess = (role) => {
    setCurrentRole(role);
    setActiveTab('dashboard');
    setCurrentView('dashboard');
  };

  const handleLogout = () => {
    setCurrentView('landing');
  };

  const handleTriggerSOS = () => {
    setSosBannerActive(true);
    setVoiceModalOpen(false);
    setTimeout(() => {
      alert("🚨 EMERGENCY SOS DISPATCHED!\nSt. Jude Memorial Hospital ER & Ambulance Driver Marcus Vance alerted via Zoho Catalyst Push Notification pipeline.\nETA: 6 Minutes.");
    }, 200);
  };

  return (
    <div className={`min-h-screen ${highContrast ? 'high-contrast' : ''} ${largeText ? 'large-text-mode' : ''}`}>
      
      {/* 1. PUBLIC LANDING PAGE */}
      {currentView === 'landing' && (
        <LandingPage
          onGetStarted={() => setCurrentView('portal_select')}
          onOpenVoiceModal={() => setVoiceModalOpen(true)}
          onSelectRoleLogin={(role) => {
            setCurrentRole(role);
            setCurrentView(role === 'patient' ? 'login_patient' : 'login_role');
          }}
        />
      )}

      {/* 2. PORTAL SELECTION MATRIX */}
      {currentView === 'portal_select' && (
        <PortalSelection
          onSelectCategory={(role) => {
            setCurrentRole(role);
            setCurrentView(role === 'patient' ? 'login_patient' : 'login_role');
          }}
          onBackToLanding={() => setCurrentView('landing')}
        />
      )}

      {/* 3. PATIENT LOGIN & REGISTRATION */}
      {currentView === 'login_patient' && (
        <PatientLogin
          onLoginSuccess={handleLoginSuccess}
          onBackToSelection={() => setCurrentView('portal_select')}
        />
      )}

      {/* 4. PROFESSIONAL & ADMIN ROLE LOGIN */}
      {currentView === 'login_role' && (
        <RoleLogin
          initialRole={currentRole}
          onLoginSuccess={handleLoginSuccess}
          onBackToSelection={() => setCurrentView('portal_select')}
        />
      )}

      {/* 5. ROLE DASHBOARD VIEWPORT */}
      {currentView === 'dashboard' && (
        <>
          {/* Glass Top Navbar */}
          <Navbar 
            currentRole={currentRole}
            onRoleChange={handleRoleChange}
            onOpenVoiceModal={() => setVoiceModalOpen(true)}
            onOpenQRModal={() => setQrModalOpen(true)}
            onTriggerSOS={handleTriggerSOS}
            highContrast={highContrast}
            setHighContrast={setHighContrast}
            largeText={largeText}
            setLargeText={setLargeText}
          />

          {/* Emergency SOS Active Banner */}
          {sosBannerActive && (
            <div className="bg-red-600 text-white px-4 py-3 flex items-center justify-between shadow-xl animate-pulse font-bold text-xs">
              <div className="flex items-center gap-3 max-w-7xl mx-auto w-full">
                <span className="text-xl">🚨</span>
                <div>
                  <span>EMERGENCY SOS ACTIVE: Ambulance Unit AMB-BOSTON-911 dispatched. ETA: 6 mins.</span>
                  <span className="text-[11px] text-red-200 font-mono ml-2">Location: 42 Maple Street, Boston, MA</span>
                </div>
                <button
                  onClick={() => setSosBannerActive(false)}
                  className="ml-auto px-3 py-1 bg-white/20 hover:bg-white/30 text-white rounded-lg text-xs"
                >
                  Dismiss Alert
                </button>
              </div>
            </div>
          )}

          {/* Main Workspace Layout */}
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 flex gap-6">
            
            {/* Glass Vertical Sidebar */}
            <Sidebar 
              currentRole={currentRole}
              activeTab={activeTab}
              setActiveTab={setActiveTab}
            />

            {/* Viewport Content */}
            <main className="flex-1 min-w-0">
              {currentRole === 'patient' && (
                <PatientPortal 
                  activeTab={activeTab}
                  onOpenVoiceModal={() => setVoiceModalOpen(true)}
                  onOpenQRModal={() => setQrModalOpen(true)}
                  onTriggerSOS={handleTriggerSOS}
                />
              )}

              {currentRole === 'doctor' && (
                <DoctorPortal 
                  onOpenVoiceModal={() => setVoiceModalOpen(true)}
                />
              )}

              {currentRole === 'hospital' && (
                <HospitalPortal 
                  onTriggerSOS={handleTriggerSOS}
                />
              )}

              {currentRole === 'pharmacy' && (
                <PharmacyPortal />
              )}

              {currentRole === 'laboratory' && (
                <LaboratoryPortal />
              )}

              {currentRole === 'ambulance' && (
                <AmbulancePortal />
              )}

              {currentRole === 'delivery' && (
                <DeliveryPortal />
              )}

              {currentRole === 'admin' && (
                <AdminPortal />
              )}
            </main>
          </div>
        </>
      )}

      {/* Floating NovaCare AI Assistant Orb Widget (Bottom-Right Persistent!) */}
      <div className="fixed bottom-6 right-6 z-40 flex items-center gap-3">
        
        {/* Sign Out Floating Button if in Dashboard */}
        {currentView === 'dashboard' && (
          <button
            onClick={handleLogout}
            className="px-3.5 py-3 rounded-full bg-slate-900 text-white font-bold text-xs shadow-xl flex items-center gap-2 hover:bg-slate-800 transition-transform hover:scale-105"
            title="Sign Out to Landing Page"
          >
            <LogOut className="w-4 h-4 text-emerald-400" />
            <span className="hidden sm:inline">Sign Out</span>
          </button>
        )}

        {/* Floating Emergency SOS Radar Button */}
        <button
          onClick={handleTriggerSOS}
          className="w-14 h-14 rounded-full bg-red-600 hover:bg-red-700 text-white shadow-2xl flex items-center justify-center transition-all hover:scale-110 animate-pulse-ring group"
          title="Emergency SOS Dispatcher"
        >
          <AlertTriangle className="w-6 h-6 text-white group-hover:scale-110 transition-transform" />
        </button>

        {/* Floating AI Orb Trigger */}
        <button
          onClick={() => setVoiceModalOpen(true)}
          className="glass-card bg-white/90 p-2 rounded-full shadow-2xl border border-emerald-300 flex items-center gap-3 hover:scale-105 transition-all cursor-pointer group"
          title="Launch NovaCare Voice AI Assistant"
        >
          <AIOrbVisualizer className="w-12 h-12" />
          <div className="hidden sm:block text-left pr-3">
            <div className="text-xs font-black text-slate-900 flex items-center gap-1">
              NovaCare AI <Sparkles className="w-3.5 h-3.5 text-emerald-500" />
            </div>
            <div className="text-[10px] font-bold text-emerald-600">Voice Assistant Active</div>
          </div>
        </button>
      </div>

      {/* Voice Assistant Modal */}
      <NovaCareAIVoiceModal
        isOpen={voiceModalOpen}
        onClose={() => setVoiceModalOpen(false)}
        onTriggerSOS={handleTriggerSOS}
        onNavigateTab={(tab) => setActiveTab(tab)}
      />

      {/* QR Health Card Modal */}
      <QRHealthCardModal
        isOpen={qrModalOpen}
        onClose={() => setQrModalOpen(false)}
      />

    </div>
  );
}
