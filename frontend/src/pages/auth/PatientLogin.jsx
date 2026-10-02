import React, { useState } from 'react';
import { 
  UserCheck, Mail, Phone, Lock, ArrowLeft, ArrowRight, 
  Sparkles, CheckCircle2, ShieldCheck, Key, User, Calendar
} from 'lucide-react';
import { CatalystClient } from '../../services/catalystClient';

export default function PatientLogin({ onLoginSuccess, onBackToSelection }) {
  const [isRegister, setIsRegister] = useState(false);
  const [loginMethod, setLoginMethod] = useState('email');

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [phone, setPhone] = useState('');
  const [otpSent, setOtpSent] = useState(false);
  const [otpCode, setOtpCode] = useState('');

  // Self-Registration State
  const [regName, setRegName] = useState('');
  const [regEmail, setRegEmail] = useState('');
  const [regPhone, setRegPhone] = useState('');
  const [regAge, setRegAge] = useState('');
  const [regBlood, setRegBlood] = useState('O+');
  const [regPassword, setRegPassword] = useState('');

  const handleFillDemo = () => {
    setEmail('patient@novaai.com');
    setPassword('patient123');
    setPhone('+1 555-0192');
  };

  const handleSendOTP = () => {
    if (!phone.trim()) {
      alert("Please enter your phone number.");
      return;
    }
    setOtpSent(true);
    alert(`📲 OTP sent via Zoho Catalyst Push Notification pipeline to ${phone}.\nUse Test OTP: 889421`);
  };

  const handleLoginSubmit = (e) => {
    e.preventDefault();
    if (loginMethod === 'phone') {
      if (otpCode !== '889421' && otpCode !== '123456') {
        alert("Invalid OTP Code. Please use Test OTP: 889421");
        return;
      }
    } else {
      const lowerEmail = email.trim().toLowerCase();
      // Block non-patient emails from logging into Patient Portal
      if (lowerEmail.includes('doctor@') || lowerEmail.includes('hospital@') || lowerEmail.includes('admin@') || lowerEmail.includes('ambulance@') || lowerEmail.includes('pharmacy@') || lowerEmail.includes('lab@') || lowerEmail.includes('delivery@') || lowerEmail.includes('insurance@')) {
        alert(`⚠️ Notice: "${email}" is a Provider / Admin Account.\n\nPlease click "Portals" to log in via the Professional Role Portal selection.`);
        return;
      }

      // Check registered patients or demo account
      const registeredAccount = localStorage.getItem(`patient_acc_${lowerEmail}`);
      if (lowerEmail !== 'patient@novaai.com' && !registeredAccount && password !== 'patient123') {
        alert(`❌ Patient Account "${email}" Not Found.\n\nPlease click "Create Account" to self-register as a Patient, or use "Fill Demo Patient Credentials" (patient@novaai.com / patient123).`);
        return;
      }
    }

    CatalystClient.setRole('patient');
    onLoginSuccess('patient');
  };

  const handleRegisterSubmit = async (e) => {
    e.preventDefault();
    const newUser = {
      name: regName,
      email: regEmail,
      phone: regPhone,
      role: 'patient',
      age: parseInt(regAge) || 30,
      bloodGroup: regBlood
    };
    await CatalystClient.insertRow('Users', newUser);
    localStorage.setItem(`patient_acc_${regEmail.trim().toLowerCase()}`, JSON.stringify(newUser));
    alert(`Account created successfully for ${regName}! Signing in as Patient...`);
    CatalystClient.setRole('patient');
    onLoginSuccess('patient');
  };

  return (
    <div className="min-h-screen bg-slate-50 flex items-center justify-center p-4">
      <div className="glass-card bg-white w-full max-w-md shadow-2xl border border-slate-200 overflow-hidden">
        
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
              Patient Portal Only
            </span>
          </div>

          <div className="mt-4 relative z-10 space-y-1">
            <div className="w-10 h-10 rounded-2xl bg-white text-sky-700 flex items-center justify-center font-bold text-lg shadow-md mb-2">
              <UserCheck className="w-6 h-6" />
            </div>
            <h2 className="text-xl font-black">{isRegister ? 'Create Patient Account' : 'Patient Portal Sign In'}</h2>
            <p className="text-xs text-sky-100 font-medium">novaai • Verified Patient Self-Service Portal</p>
          </div>
        </div>

        {/* Form Body */}
        <div className="p-6 space-y-5">

          {/* Toggle Login vs Register */}
          <div className="flex bg-slate-100 p-1 rounded-2xl text-xs font-bold border border-slate-200">
            <button
              onClick={() => setIsRegister(false)}
              className={`flex-1 py-2 rounded-xl transition-all ${!isRegister ? 'bg-white text-sky-700 shadow-sm font-black' : 'text-slate-500'}`}
            >
              Sign In
            </button>
            <button
              onClick={() => setIsRegister(true)}
              className={`flex-1 py-2 rounded-xl transition-all ${isRegister ? 'bg-white text-sky-700 shadow-sm font-black' : 'text-slate-500'}`}
            >
              Create Account
            </button>
          </div>

          {!isRegister ? (
            /* Login Form */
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
                        placeholder="e.g. patient@novaai.com"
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
                    <label className="block text-xs font-bold text-slate-700 mb-1">Phone Number</label>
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
                className="w-full py-3 rounded-2xl bg-gradient-to-r from-sky-600 to-emerald-600 hover:from-sky-700 hover:to-emerald-700 text-white font-bold text-xs shadow-md transition-all flex items-center justify-center gap-2"
              >
                <span>Sign In to Patient Portal</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </form>
          ) : (
            /* Registration Form */
            <form onSubmit={handleRegisterSubmit} className="space-y-3 text-xs font-semibold">
              <div>
                <label className="block text-slate-700 mb-1">Full Name</label>
                <input type="text" required value={regName} onChange={(e) => setRegName(e.target.value)} placeholder="e.g. Eleanor Vance" className="w-full p-2.5 rounded-xl border border-slate-200 glass-input font-bold" />
              </div>
              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="block text-slate-700 mb-1">Email Address</label>
                  <input type="email" required value={regEmail} onChange={(e) => setRegEmail(e.target.value)} placeholder="eleanor@example.com" className="w-full p-2.5 rounded-xl border border-slate-200 glass-input font-bold" />
                </div>
                <div>
                  <label className="block text-slate-700 mb-1">Phone</label>
                  <input type="tel" required value={regPhone} onChange={(e) => setRegPhone(e.target.value)} placeholder="+1 555-0199" className="w-full p-2.5 rounded-xl border border-slate-200 glass-input font-bold" />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="block text-slate-700 mb-1">Age</label>
                  <input type="number" required value={regAge} onChange={(e) => setRegAge(e.target.value)} placeholder="64" className="w-full p-2.5 rounded-xl border border-slate-200 glass-input font-bold" />
                </div>
                <div>
                  <label className="block text-slate-700 mb-1">Blood Group</label>
                  <select value={regBlood} onChange={(e) => setRegBlood(e.target.value)} className="w-full p-2.5 rounded-xl border border-slate-200 glass-input font-bold">
                    <option>O+</option>
                    <option>A+</option>
                    <option>B+</option>
                    <option>AB+</option>
                    <option>O-</option>
                  </select>
                </div>
              </div>
              <div>
                <label className="block text-slate-700 mb-1">Create Password</label>
                <input type="password" required value={regPassword} onChange={(e) => setRegPassword(e.target.value)} placeholder="••••••••" className="w-full p-2.5 rounded-xl border border-slate-200 glass-input font-bold" />
              </div>

              <button
                type="submit"
                className="w-full py-3 rounded-2xl bg-gradient-to-r from-sky-600 to-emerald-600 hover:from-sky-700 hover:to-emerald-700 text-white font-bold text-xs shadow-md transition-all mt-2"
              >
                Create Account & Register
              </button>
            </form>
          )}

          {/* Quick Demo Fill Button */}
          <div className="pt-2 border-t border-slate-100 flex items-center justify-between">
            <button
              type="button"
              onClick={handleFillDemo}
              className="text-[11px] font-bold text-sky-600 hover:underline flex items-center gap-1"
            >
              ⚡ Fill Demo Patient Credentials
            </button>
            <span className="text-[10px] text-slate-400 font-mono">Zoho Catalyst Auth</span>
          </div>

        </div>

      </div>
    </div>
  );
}
