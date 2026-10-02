import React, { useState } from 'react';
import { 
  HeartPulse, Mic, Eye, Volume2, Shield, 
  Search, Bell, ChevronDown, CheckCircle2, AlertTriangle,
  User, Settings, Globe, Zap
} from 'lucide-react';
import { CatalystClient } from '../services/catalystClient';

export default function Navbar({ 
  currentRole, 
  onRoleChange, 
  onOpenVoiceModal, 
  onOpenQRModal, 
  onTriggerSOS,
  highContrast,
  setHighContrast,
  largeText,
  setLargeText
}) {
  const [roleDropdownOpen, setRoleDropdownOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [showMcpDrawer, setShowMcpDrawer] = useState(false);

  const roles = [
    { id: 'patient', label: 'Patient Portal', desc: 'Bookings, Records, Orders & SOS' },
    { id: 'doctor', label: 'Doctor Portal', desc: 'Consultations & E-Prescriptions' },
    { id: 'hospital', label: 'Hospital Admin', desc: 'Bed Management & ER Dispatch' },
    { id: 'pharmacy', label: 'Pharmacy Hub', desc: 'Drug Inventory & Fulfillment' },
    { id: 'laboratory', label: 'Diagnostic Lab', desc: 'Test Catalog & Reports' },
    { id: 'ambulance', label: 'Ambulance Driver', desc: 'Emergency SOS Navigation' },
    { id: 'delivery', label: 'Delivery Partner', desc: 'Medicine Pickup & Route Tracking' },
    { id: 'admin', label: 'System Admin', desc: 'Platform Analytics & Credentials' }
  ];

  const currentRoleObj = roles.find(r => r.id === currentRole) || roles[0];

  const handleSelectRole = (roleId) => {
    onRoleChange(roleId);
    CatalystClient.setRole(roleId);
    setRoleDropdownOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 bg-white/80 backdrop-blur-xl border-b border-slate-200/80 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 gap-4">
          
          {/* Brand Logo & Zoho MCP Cloud Server Status */}
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-emerald-500 to-teal-400 flex items-center justify-center shadow-lg shadow-emerald-500/25 text-white">
              <HeartPulse className="w-6 h-6 animate-pulse" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="font-black text-xl tracking-tight text-slate-900">
                  nova<span className="text-emerald-600">ai</span>
                </span>
                <span 
                  onClick={() => setShowMcpDrawer(!showMcpDrawer)}
                  className="badge-glass-sky text-xs flex items-center gap-1 font-semibold cursor-pointer hover:bg-sky-100 transition-colors"
                  title="Zoho MCP Server Active: https://novaai-care-60082858840.zohomcp.in"
                >
                  <Zap className="w-3 h-3 text-emerald-500 animate-bounce" /> Zoho MCP Connected
                </span>
              </div>
            </div>
          </div>

          {/* Center Search Input */}
          <div className="hidden md:flex flex-1 max-w-md mx-4 relative">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search anything (doctors, medicines, lab reports)..."
              className="w-full pl-10 pr-4 py-2 text-xs font-medium rounded-2xl bg-slate-100/80 border border-slate-200 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:bg-white transition-all"
            />
          </div>

          {/* Right Action Bar */}
          <div className="flex items-center gap-3">
            
            {/* Quick Role Switcher Dropdown */}
            <div className="relative">
              <button
                onClick={() => setRoleDropdownOpen(!roleDropdownOpen)}
                className="flex items-center gap-2 px-3 py-1.5 rounded-xl border border-slate-200 bg-white/80 hover:bg-white transition-colors text-xs font-bold text-slate-700 shadow-sm"
              >
                <User className="w-4 h-4 text-emerald-600" />
                <span className="hidden sm:inline">{currentRoleObj.label}</span>
                <ChevronDown className="w-3.5 h-3.5 text-slate-400" />
              </button>

              {roleDropdownOpen && (
                <div className="absolute right-0 mt-2 w-72 bg-white/95 backdrop-blur-2xl rounded-2xl shadow-2xl border border-slate-200 py-2 z-50 animate-in fade-in slide-in-from-top-2">
                  <div className="px-4 py-2 border-b border-slate-100 text-[10px] font-bold uppercase text-slate-400 tracking-wider">
                    Switch Workspace Role
                  </div>
                  <div className="max-h-80 overflow-y-auto py-1">
                    {roles.map((r) => (
                      <button
                        key={r.id}
                        onClick={() => handleSelectRole(r.id)}
                        className={`w-full text-left px-4 py-2.5 flex items-start gap-3 hover:bg-emerald-50 transition-colors ${
                          currentRole === r.id ? 'bg-emerald-50/80 border-l-4 border-emerald-600 font-bold' : ''
                        }`}
                      >
                        <div>
                          <div className="text-xs font-bold text-slate-900 flex items-center gap-1.5">
                            {r.label}
                            {currentRole === r.id && <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />}
                          </div>
                          <div className="text-[11px] text-slate-500">{r.desc}</div>
                        </div>
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Voice AI Assistant Button */}
            <button
              onClick={onOpenVoiceModal}
              className="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-600 hover:to-teal-700 text-white font-bold text-xs shadow-md shadow-emerald-500/20 transition-all hover:scale-105"
            >
              <Mic className="w-4 h-4" />
              <span className="hidden sm:inline">NovaCare AI Voice</span>
            </button>

            {/* Notification Bell */}
            <button 
              onClick={() => alert("Notifications: 1 New Lab Report ready from BioTech Diagnostics")}
              className="p-2 rounded-xl bg-white/80 border border-slate-200 text-slate-600 hover:text-emerald-600 hover:bg-white relative transition-colors"
            >
              <Bell className="w-4 h-4" />
              <span className="w-2 h-2 rounded-full bg-red-500 absolute top-1.5 right-1.5 animate-ping"></span>
            </button>

            {/* Emergency SOS Button */}
            <button
              onClick={onTriggerSOS}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-red-500 hover:bg-red-600 text-white font-bold text-xs shadow-md shadow-red-500/30 transition-transform hover:scale-105 animate-pulse"
            >
              <AlertTriangle className="w-4 h-4" />
              <span>SOS</span>
            </button>

            {/* Accessibility Controls */}
            <div className="flex items-center border-l border-slate-200 pl-3 gap-1">
              <button
                onClick={() => setHighContrast(!highContrast)}
                className={`p-2 rounded-xl text-slate-600 hover:bg-slate-100 transition-colors ${
                  highContrast ? 'bg-slate-900 text-yellow-400' : ''
                }`}
                title="Toggle High Contrast Mode"
              >
                <Eye className="w-4 h-4" />
              </button>
              
              <button
                onClick={() => setLargeText(!largeText)}
                className={`p-2 rounded-xl text-slate-600 hover:bg-slate-100 font-extrabold text-xs transition-colors ${
                  largeText ? 'bg-emerald-100 text-emerald-800' : ''
                }`}
                title="Toggle Large Text Elder Mode"
              >
                A+
              </button>
            </div>

          </div>
        </div>
      </div>

      {/* Zoho MCP Server Drawer */}
      {showMcpDrawer && (
        <div className="bg-slate-900 text-white px-6 py-3 border-b border-slate-800 flex items-center justify-between text-xs animate-in slide-in-from-top-1">
          <div className="flex items-center gap-3">
            <Zap className="w-4 h-4 text-emerald-400 animate-spin" />
            <div>
              <span className="font-extrabold text-emerald-400">Zoho Model Context Protocol (MCP) Server Active: </span>
              <span className="font-mono text-slate-300">https://novaai-care-60082858840.zohomcp.in/mcp/2fdca.../message</span>
            </div>
          </div>
          <div className="flex items-center gap-2 font-bold text-[11px]">
            <span className="bg-emerald-500/20 text-emerald-300 px-2 py-0.5 rounded-full border border-emerald-500/40">5 Active Server Tools</span>
            <button onClick={() => setShowMcpDrawer(false)} className="text-slate-400 hover:text-white px-2">✕</button>
          </div>
        </div>
      )}
    </header>
  );
}
