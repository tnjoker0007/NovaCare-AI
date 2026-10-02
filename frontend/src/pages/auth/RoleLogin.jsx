import React, { useState } from 'react';
import { 
  Stethoscope, Building2, Pill, Activity, Navigation, 
  Truck, ShieldCheck, Shield, ArrowLeft, ArrowRight, 
  Lock, Mail, Phone, Info, CheckCircle2, Key, Award, Sparkles
} from 'lucide-react';
import { CatalystClient } from '../../services/catalystClient';

export default function RoleLogin({ initialRole = 'doctor', onLoginSuccess, onBackToSelection }) {
  const [selectedRole, setSelectedRole] = useState(initialRole);
  const [loginMethod, setLoginMethod] = useState('email');
  
  // Credentials start blank
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [phone, setPhone] = useState('');
  const [otpSent, setOtpSent] = useState(false);
  const [otpCode, setOtpCode] = useState('');

  const roleConfigs = {
    admin: { label: 'System Admin', icon: Shield, email: 'admin@novaai.com', pass: 'admin123', desc: 'Platform Analytics, Provider Approvals & Catalyst Logs' },
    doctor: { label: 'Doctor Portal', icon: Stethoscope, email: 'doctor@novaai.com', pass: 'doctor123', desc: 'Patient Consultations, E-Prescriptions & Telehealth' },
    ambulance: { label: 'Ambulance Driver', icon: Navigation, email: 'ambulance@novaai.com', pass: 'ambulance123', desc: 'Emergency SOS & OpenStreetMap GPS Navigation' },
    hospital: { label: 'Hospital Admin', icon: Building2, email: 'hospital@novaai.com', pass: 'hospital123', desc: 'ICU Bed Management & ER Triage Call Center' },
    pharmacy: { label: 'Pharmacy Hub', icon: Pill, email: 'pharmacy@novaai.com', pass: 'pharmacy123', desc: 'Drug Inventory & Express Courier Dispatch' },
    laboratory: { label: 'Diagnostic Lab', icon: Activity, email: 'lab@novaai.com', pass: 'lab123', desc: 'Diagnostic Catalog & Digital PDF Generator' },
    delivery: { label: 'Delivery Partner', icon: Truck, email: 'delivery@novaai.com', pass: 'delivery123', desc: 'Medicine Pickup & 4-Digit Security OTP' },
    insurance: { label: 'Insurance Provider', icon: ShieldCheck, email: 'insurance@novaai.com', pass: 'insurance123', desc: 'Pre-Authorization & Direct Claims Clearance' }
  };

  const currentConfig = roleConfigs[selectedRole] || roleConfigs.doctor;
  const RoleIcon = currentConfig.icon;

  const handleQuickDemoSelect = (roleId) => {
    const config = roleConfigs[roleId];
    setSelectedRole(roleId);
    setEmail(config.email);
    setPassword(config.pass);
    CatalystClient.setRole(roleId);
    onLoginSuccess(roleId);
  };

  const handleRoleSelect = (rId) => {
    setSelectedRole(rId);
    setEmail('');
    setPassword('');
  };

  const handleSendOTP = () => {
    if (!phone.trim()) {
      alert("Please enter registered phone number.");
      return;
    }
    setOtpSent(true);
    alert(`📲 OTP sent via Catalyst Push Notification pipeline to ${phone}.\nUse Test OTP: 889421`);
  };

  const handleLoginSubmit = (e) => {
    e.preventDefault();
    if (loginMethod === 'phone') {
      if (otpCode !== '889421' && otpCode !== '123456') {
        alert("Invalid OTP Code. Please use Test OTP: 889421");
        return;
      }
    } else {
      const config = roleConfigs[selectedRole];
      const inputEmail = email.trim().toLowerCase();
      const expectedEmail = config.email.toLowerCase();

      if (inputEmail !== expectedEmail || password !== config.pass) {
        alert(`❌ Invalid Credentials for ${config.label}!\n\nTarget Portal: ${config.label}\nExpected Email: ${config.email}\nExpected Password: ${config.pass}\n\nPlease click "Auto-Fill ${selectedRole.toUpperCase()} Demo Credentials" or use valid showcase credentials.`);
        return;
      }
    }

    CatalystClient.setRole(selectedRole);
    onLoginSuccess(selectedRole);
  };

  return (
    <div className="min-h-screen bg-slate-50 flex items-center justify-center p-4">
      <div className="glass-card bg-white w-full max-w-lg shadow-2xl border border-slate-200 overflow-hidden">
        
        {/* Top Header Bar */}
        <div className="bg-gradient-to-r from-sky-600 via-teal-600 to-emerald-600 text-white p-6 relative">
          <div className="flex items-center justify-between relative z-10">
            <button
              onClick={onBackToSelection}
              className="p-1.5 rounded-xl bg-white/20 hover:bg-white/30 text-white transition-colors flex items-center gap-1 text-xs font-bold"
            >
              <ArrowLeft className="w-4 h-4" /> Portals
            </button>
            <span className="bg-white/20 text-white text-[10px] px-2.5 py-0.5 rounded-full font-bold uppercase backdrop-blur-md">
              Strict Provider Validation
            </span>
          </div>

          <div className="mt-4 relative z-10 space-y-1">
            <div className="w-12 h-12 rounded-2xl bg-white text-sky-700 flex items-center justify-center font-black text-xl shadow-md mb-2">
              <RoleIcon className="w-6 h-6" />
            </div>
            <h2 className="text-2xl font-black text-white">{currentConfig.label} Sign In</h2>
            <p className="text-xs text-sky-100 font-medium">{currentConfig.desc}</p>
          </div>
        </div>

        {/* PROMINENT SHOWCASE DEMO ACCOUNTS BAR */}
        <div className="p-4 bg-sky-50/70 border-b border-sky-100 space-y-2">
          <div className="flex items-center justify-between text-[11px] font-extrabold uppercase tracking-wider text-sky-800">
            <span className="flex items-center gap-1.5">
              <Sparkles className="w-4 h-4 text-sky-600" /> Showcase 1-Click Demo Logins
            </span>
            <span className="text-sky-600 font-mono">Instant Access</span>
          </div>

          <div className="grid grid-cols-3 gap-2">
            <button
              type="button"
              onClick={() => handleQuickDemoSelect('admin')}
              className="p-2.5 rounded-xl bg-white hover:bg-sky-100 border border-sky-200 text-left transition-all group shadow-sm"
            >
              <div className="flex items-center gap-1.5 text-xs font-black text-slate-900 group-hover:text-sky-700">
                <Shield className="w-3.5 h-3.5 text-sky-600" /> Admin
              </div>
              <div className="text-[10px] text-slate-500 font-mono">admin@novaai.com</div>
            </button>

            <button
              type="button"
              onClick={() => handleQuickDemoSelect('doctor')}
              className="p-2.5 rounded-xl bg-white hover:bg-emerald-100 border border-emerald-200 text-left transition-all group shadow-sm"
            >
              <div className="flex items-center gap-1.5 text-xs font-black text-slate-900 group-hover:text-emerald-700">
                <Stethoscope className="w-3.5 h-3.5 text-emerald-600" /> Doctor
              </div>
              <div className="text-[10px] text-slate-500 font-mono">doctor@novaai.com</div>
            </button>

            <button
              type="button"
              onClick={() => handleQuickDemoSelect('ambulance')}
              className="p-2.5 rounded-xl bg-white hover:bg-sky-100 border border-sky-200 text-left transition-all group shadow-sm"
            >
              <div className="flex items-center gap-1.5 text-xs font-black text-slate-900 group-hover:text-sky-700">
                <Navigation className="w-3.5 h-3.5 text-sky-600" /> Ambulance
              </div>
              <div className="text-[10px] text-slate-500 font-mono">ambulance@novaai.com</div>
            </button>
          </div>
        </div>

        {/* Role Selector Grid */}
        <div className="p-4 bg-slate-50 border-b border-slate-200">
          <div className="text-[10px] font-extrabold uppercase tracking-wider text-slate-400 mb-2">Switch Target Workspace Role</div>
          <div className="grid grid-cols-4 gap-1.5">
            {Object.keys(roleConfigs).map((rId) => {
              const r = roleConfigs[rId];
              const Icon = r.icon;
              const isSel = selectedRole === rId;
              return (
                <button
                  key={rId}
                  type="button"
                  onClick={() => handleRoleSelect(rId)}
                  className={`p-2 rounded-xl border flex flex-col items-center gap-1 transition-all ${
                    isSel 
                      ? 'bg-sky-600 text-white border-sky-600 shadow-md font-bold' 
                      : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-100'
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  <span className="text-[9px] capitalize truncate w-full text-center">{rId}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Form Body */}
        <div className="p-6 space-y-5">

          {/* Admin Verification Notice */}
          <div className="bg-sky-50 border border-sky-200 rounded-2xl p-3.5 flex items-start gap-3 text-xs text-sky-900">
            <Info className="w-4 h-4 text-sky-600 shrink-0 mt-0.5" />
            <div>
              <div className="font-bold">Strict Role Access Control</div>
              <div className="text-[11px] text-sky-800 leading-tight mt-0.5">
                Signing in as <strong>{currentConfig.label}</strong> requires valid credentials ({currentConfig.email} / {currentConfig.pass}).
              </div>
            </div>
          </div>

          {/* Login Form */}
          <form onSubmit={handleLoginSubmit} className="space-y-4">
            
            {/* Method Switcher: Email vs Phone */}
            <div className="flex items-center justify-between text-xs font-semibold text-slate-500 border-b border-slate-100 pb-2">
              <span>Sign In Method:</span>
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => setLoginMethod('email')}
                  className={`px-2.5 py-1 rounded-lg text-[11px] font-bold ${loginMethod === 'email' ? 'bg-sky-100 text-sky-800' : 'bg-slate-100'}`}
                >
                  📧 Email
                </button>
                <button
                  type="button"
                  onClick={() => setLoginMethod('phone')}
                  className={`px-2.5 py-1 rounded-lg text-[11px] font-bold ${loginMethod === 'phone' ? 'bg-sky-100 text-sky-800' : 'bg-slate-100'}`}
                >
                  📲 Phone OTP
                </button>
              </div>
            </div>

            {loginMethod === 'email' ? (
              <>
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Email Address</label>
                  <div className="relative">
                    <Mail className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder={`e.g. ${currentConfig.email}`}
                      className="w-full pl-10 pr-4 py-2.5 rounded-xl glass-input text-xs font-medium"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Password</label>
                  <div className="relative">
                    <Lock className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                    <input
                      type="password"
                      required
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder="••••••••"
                      className="w-full pl-10 pr-4 py-2.5 rounded-xl glass-input text-xs font-medium"
                    />
                  </div>
                </div>
              </>
            ) : (
              <>
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Registered Phone Number</label>
                  <div className="flex gap-2">
                    <input
                      type="tel"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+1 555-0192"
                      className="flex-1 px-4 py-2.5 rounded-xl glass-input text-xs font-medium"
                    />
                    <button
                      type="button"
                      onClick={handleSendOTP}
                      className="px-3.5 py-2.5 rounded-xl bg-sky-100 text-sky-800 font-bold text-xs hover:bg-sky-200"
                    >
                      {otpSent ? 'Resend' : 'Send OTP'}
                    </button>
                  </div>
                </div>

                {otpSent && (
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">Enter 6-Digit OTP (Test: 889421)</label>
                    <input
                      type="text"
                      required
                      maxLength={6}
                      value={otpCode}
                      onChange={(e) => setOtpCode(e.target.value)}
                      placeholder="889421"
                      className="w-full p-2.5 rounded-xl border border-sky-300 text-center font-mono font-bold text-base tracking-widest glass-input"
                    />
                  </div>
                )}
              </>
            )}

            <button
              type="submit"
              className="w-full py-3.5 rounded-2xl bg-gradient-to-r from-sky-600 to-emerald-600 hover:from-sky-700 hover:to-emerald-700 text-white font-bold text-xs shadow-md transition-all flex items-center justify-center gap-2"
            >
              <span>Sign In as {currentConfig.label}</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </form>

          {/* Fill Demo Link */}
          <div className="pt-2 border-t border-slate-100 flex items-center justify-between">
            <button
              type="button"
              onClick={() => { setEmail(currentConfig.email); setPassword(currentConfig.pass); }}
              className="text-[11px] font-bold text-sky-600 hover:underline flex items-center gap-1"
            >
              ⚡ Auto-Fill {selectedRole.toUpperCase()} Demo Credentials
            </button>
            <span className="text-[10px] text-slate-400 font-mono">Zoho Catalyst Auth</span>
          </div>

        </div>

      </div>
    </div>
  );
}
