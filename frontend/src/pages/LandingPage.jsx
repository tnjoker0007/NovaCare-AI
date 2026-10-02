import React from 'react';
import { 
  HeartPulse, Shield, Sparkles, ArrowRight, Activity, 
  Pill, Navigation, Building2, Stethoscope, UserCheck, 
  CheckCircle2, Lock, Globe, PhoneCall, Mic, Award, Zap, Compass
} from 'lucide-react';
import { Doctor3DIllustration, AIOrbVisualizer, InsuranceShieldGraphic } from '../components/HealthcareIllustrations';

export default function LandingPage({ onGetStarted, onOpenVoiceModal, onSelectRoleLogin }) {
  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 font-sans selection:bg-sky-500 selection:text-white space-y-12 pb-20 overflow-x-hidden">
      
      {/* Soft Background Gradient Blobs (Sky Blue & Pale Green) */}
      <div className="fixed top-0 left-1/4 w-[500px] h-[500px] bg-sky-200/40 rounded-full blur-3xl pointer-events-none"></div>
      <div className="fixed top-1/3 right-10 w-[500px] h-[500px] bg-emerald-200/40 rounded-full blur-3xl pointer-events-none"></div>

      {/* Top Navbar - Clean White Glass */}
      <header className="sticky top-0 z-40 bg-white/90 backdrop-blur-2xl border-b border-slate-200 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
          
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-sky-500 to-emerald-400 text-white flex items-center justify-center shadow-lg shadow-sky-500/20">
              <HeartPulse className="w-6 h-6 animate-pulse" />
            </div>
            <div>
              <span className="font-black text-xl tracking-tight text-slate-900">
                nova<span className="text-sky-600">ai</span>
              </span>
              <span className="badge-glass-sky text-[10px] ml-2 font-bold">
                Zoho Catalyst Cloud
              </span>
            </div>
          </div>

          <div className="hidden md:flex items-center gap-8 text-xs font-bold text-slate-600">
            <a href="#ecosystem" className="hover:text-sky-600 transition-colors">Portals</a>
            <a href="#modules" className="hover:text-sky-600 transition-colors">Core Modules</a>
            <a href="#catalyst" className="hover:text-sky-600 transition-colors">Catalyst Engine</a>
            <a href="#security" className="hover:text-sky-600 transition-colors">HIPAA Security</a>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={() => onSelectRoleLogin('patient')}
              className="px-4 py-2 rounded-xl text-slate-700 hover:text-sky-600 font-bold text-xs transition-colors"
            >
              Sign In
            </button>
            <button
              onClick={onGetStarted}
              className="px-5 py-2.5 rounded-2xl bg-gradient-to-r from-sky-500 via-teal-500 to-emerald-500 hover:from-sky-600 hover:to-emerald-600 text-white font-black text-xs shadow-md shadow-sky-500/20 transition-all hover:scale-105 flex items-center gap-2"
            >
              Explore Portals <ArrowRight className="w-4 h-4" />
            </button>
          </div>

        </div>
      </header>

      {/* Hero Banner - Clean White & Pale Mint Backdrop */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-4">
        <div className="glass-card bg-gradient-to-br from-white via-sky-50/60 to-emerald-50/60 border border-slate-200 p-8 md:p-14 rounded-3xl shadow-xl relative overflow-hidden flex flex-col md:flex-row items-center justify-between gap-10">
          
          <div className="space-y-6 max-w-2xl relative z-10">
            
            {/* Sky Blue & Pale Green Badges */}
            <div className="flex flex-wrap items-center gap-2">
              <span className="badge-glass-sky flex items-center gap-1.5 shadow-sm">
                <Zap className="w-3.5 h-3.5 text-sky-600" /> Powered by Zoho Catalyst
              </span>
              <span className="badge-glass-success flex items-center gap-1.5 shadow-sm">
                <Award className="w-3.5 h-3.5 text-emerald-600" /> National Healthcare Ecosystem
              </span>
            </div>

            <h1 className="text-3xl md:text-5xl font-black text-slate-900 leading-tight tracking-tight">
              Intelligent Healthcare Ecosystem <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-sky-600 to-emerald-600">
                Built for Everyone, Everywhere.
              </span>
            </h1>

            <p className="text-slate-600 text-sm md:text-base leading-relaxed font-medium">
              A unified cloud platform connecting Patients, Doctors, Hospitals, Pharmacies, Diagnostic Labs, Ambulance Services, Delivery Partners, and Insurance Providers.
            </p>

            <div className="flex flex-wrap items-center gap-4 pt-2">
              <button
                onClick={onGetStarted}
                className="px-6 py-3.5 rounded-2xl bg-gradient-to-r from-sky-600 to-emerald-600 hover:from-sky-700 hover:to-emerald-700 text-white font-black text-sm shadow-xl shadow-sky-600/20 transition-all hover:scale-105 flex items-center gap-2"
              >
                Access Portal Selection <ArrowRight className="w-4 h-4" />
              </button>

              <button
                onClick={onOpenVoiceModal}
                className="px-6 py-3.5 rounded-2xl bg-white hover:bg-slate-50 text-slate-800 font-bold text-sm border border-slate-200 shadow-sm transition-all hover:scale-105 flex items-center gap-2"
              >
                <Mic className="w-4 h-4 text-emerald-600" /> Launch Voice AI Assistant
              </button>
            </div>

            {/* Quick Metrics Cards */}
            <div className="grid grid-cols-3 gap-4 pt-6 border-t border-slate-200/80 text-xs">
              <div className="p-3.5 rounded-2xl bg-white/90 border border-sky-100 shadow-sm">
                <div className="text-xl font-black text-sky-600">8 Roles</div>
                <div className="text-slate-500 font-bold">Unified Workspaces</div>
              </div>
              <div className="p-3.5 rounded-2xl bg-white/90 border border-emerald-100 shadow-sm">
                <div className="text-xl font-black text-emerald-600">99.99%</div>
                <div className="text-slate-500 font-bold">Catalyst Uptime</div>
              </div>
              <div className="p-3.5 rounded-2xl bg-white/90 border border-sky-100 shadow-sm">
                <div className="text-xl font-black text-sky-700">256-Bit</div>
                <div className="text-slate-500 font-bold">HIPAA Encryption</div>
              </div>
            </div>

          </div>

          {/* 3D Doctor Illustration & Glowing AI Orb */}
          <div className="relative flex items-center justify-center shrink-0">
            <Doctor3DIllustration className="w-64 h-64 md:w-80 md:h-80" />
            <div className="absolute -bottom-4 -left-4 bg-white/95 backdrop-blur-xl p-4 rounded-2xl shadow-xl border border-slate-200 flex items-center gap-3">
              <AIOrbVisualizer className="w-10 h-10" />
              <div>
                <div className="text-xs font-black text-slate-900">novaai Voice Assistant</div>
                <div className="text-[10px] text-emerald-600 font-bold">Multi-Language Web Speech</div>
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* Core Modules */}
      <section id="modules" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        <div className="text-center max-w-xl mx-auto space-y-2">
          <div className="text-xs font-bold uppercase tracking-wider text-sky-600">Cloud Capabilities</div>
          <h2 className="text-2xl md:text-3xl font-black text-slate-900">Core Platform Features</h2>
          <p className="text-xs text-slate-500 font-medium">Engineered with Zoho Catalyst DataStore, FileStore, and Serverless Functions.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="glass-card p-6 space-y-3 border-sky-100 hover:border-sky-300">
            <div className="w-12 h-12 rounded-2xl bg-sky-50 text-sky-600 flex items-center justify-center font-bold text-xl border border-sky-200">
              💳
            </div>
            <h3 className="text-lg font-black text-slate-900">Universal QR Health Card</h3>
            <p className="text-xs text-slate-600 leading-relaxed font-medium">Scannable emergency medical passport with blood group, allergies warning, and instant paramedic access.</p>
          </div>

          <div className="glass-card p-6 space-y-3 border-emerald-100 hover:border-emerald-300">
            <div className="w-12 h-12 rounded-2xl bg-emerald-50 text-emerald-600 flex items-center justify-center font-bold text-xl border border-emerald-200">
              🗺️
            </div>
            <h3 className="text-lg font-black text-slate-900">OpenStreetMap GPS Tracking</h3>
            <p className="text-xs text-slate-600 leading-relaxed font-medium">Uber-style live turn-by-turn navigation for Ambulances & Medicine Delivery riders with 4-digit OTP proof.</p>
          </div>

          <div className="glass-card p-6 space-y-3 border-sky-100 hover:border-sky-300">
            <div className="w-12 h-12 rounded-2xl bg-sky-50 text-sky-600 flex items-center justify-center font-bold text-xl border border-sky-200">
              🎙️
            </div>
            <h3 className="text-lg font-black text-slate-900">novaai Voice Assistant</h3>
            <p className="text-xs text-slate-600 leading-relaxed font-medium">Multi-lingual Web Speech voice navigation supporting English, Spanish, French, and Hindi for elder accessibility.</p>
          </div>
        </div>
      </section>

      {/* 8 Connected User Roles Section */}
      <section id="ecosystem" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        <div className="text-center max-w-xl mx-auto space-y-2">
          <div className="text-xs font-bold uppercase tracking-wider text-emerald-600">Portal Workspace Matrix</div>
          <h2 className="text-2xl md:text-3xl font-black text-slate-900">8 Interconnected User Roles</h2>
          <p className="text-xs text-slate-500 font-medium">Click any portal card below to enter the dedicated role workspace.</p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          {[
            { title: 'Patient', icon: UserCheck, desc: 'Records, Orders, QR Card & SOS', role: 'patient' },
            { title: 'Doctor', icon: Stethoscope, desc: 'Consultations & E-Prescriptions', role: 'doctor' },
            { title: 'Hospital', icon: Building2, desc: 'ICU Beds & ER Dispatch Center', role: 'hospital' },
            { title: 'Pharmacy', icon: Pill, desc: 'Inventory & Prescription Queue', role: 'pharmacy' },
            { title: 'Laboratory', icon: Activity, desc: 'Diagnostic Catalog & PDF Reports', role: 'laboratory' },
            { title: 'Ambulance', icon: Navigation, desc: 'Live OpenStreetMap Emergency Nav', role: 'ambulance' },
            { title: 'Delivery Partner', icon: Navigation, desc: 'Medicine Pickup & 4-Digit OTP', role: 'delivery' },
            { title: 'System Admin', icon: Shield, desc: 'Credentials Verification & Logs', role: 'admin' }
          ].map((item, idx) => {
            const Icon = item.icon;
            return (
              <div 
                key={idx}
                onClick={() => onSelectRoleLogin(item.role)}
                className="glass-card glass-card-hover p-5 space-y-3 cursor-pointer group"
              >
                <div className="w-10 h-10 rounded-2xl bg-sky-50 text-sky-600 border border-sky-100 flex items-center justify-center group-hover:scale-110 transition-transform">
                  <Icon className="w-5 h-5" />
                </div>
                <h3 className="font-black text-sm text-slate-900">{item.title}</h3>
                <p className="text-[11px] text-slate-500 font-medium leading-tight">{item.desc}</p>
                <div className="text-[11px] font-bold text-sky-600 flex items-center gap-1 group-hover:translate-x-1 transition-transform">
                  Login Portal <ArrowRight className="w-3 h-3" />
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Footer */}
      <footer className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 border-t border-slate-200/80 pt-8 flex flex-col md:flex-row justify-between items-center text-xs text-slate-500 gap-4">
        <div className="flex items-center gap-2 font-bold text-slate-800">
          <span>novaai Enterprise Ecosystem</span>
          <span>•</span>
          <span className="text-sky-600">Zoho Catalyst Cloud Engine</span>
        </div>
        <p>© 2026 novaai Platform. All rights reserved.</p>
      </footer>

    </div>
  );
}
