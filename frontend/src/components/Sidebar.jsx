import React from 'react';
import { 
  LayoutDashboard, Calendar, FileText, Pill, Activity, 
  Truck, Navigation, ShieldCheck, Wallet, ShieldAlert, 
  Settings, User, Stethoscope, Building2, HelpCircle, LogOut
} from 'lucide-react';

export default function Sidebar({ currentRole, activeTab, setActiveTab }) {

  const menuConfig = {
    patient: [
      { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
      { id: 'appointments', label: 'Appointments', icon: Calendar },
      { id: 'doctors', label: 'Doctors', icon: Stethoscope },
      { id: 'records', label: 'Medical Records', icon: FileText },
      { id: 'pharmacy', label: 'Pharmacy', icon: Pill },
      { id: 'laboratory', label: 'Laboratory', icon: Activity },
      { id: 'insurance', label: 'Insurance', icon: ShieldCheck },
      { id: 'emergency', label: 'Emergency', icon: ShieldAlert },
      { id: 'ambulance', label: 'Ambulance', icon: Navigation },
      { id: 'delivery', label: 'Medicine Delivery', icon: Truck },
      { id: 'wallet', label: 'Payments & Wallet', icon: Wallet }
    ],
    doctor: [
      { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
      { id: 'appointments', label: 'Appointments', icon: Calendar },
      { id: 'prescriptions', label: 'E-Prescriptions', icon: Pill },
      { id: 'records', label: 'Patient Records', icon: FileText },
      { id: 'telehealth', label: 'Tele-Consultation', icon: Stethoscope }
    ],
    hospital: [
      { id: 'dashboard', label: 'Hospital Overview', icon: LayoutDashboard },
      { id: 'beds', label: 'Bed & ICU Availability', icon: Building2 },
      { id: 'doctors', label: 'Doctor Staff Roster', icon: Stethoscope },
      { id: 'emergency', label: 'ER & SOS Dispatch', icon: ShieldAlert },
      { id: 'billing', label: 'Billing & Insurance', icon: Wallet }
    ],
    pharmacy: [
      { id: 'dashboard', label: 'Pharmacy Overview', icon: LayoutDashboard },
      { id: 'inventory', label: 'Drug Inventory', icon: Pill },
      { id: 'orders', label: 'Prescription Orders', icon: FileText },
      { id: 'dispatch', label: 'Delivery Dispatcher', icon: Truck }
    ],
    laboratory: [
      { id: 'dashboard', label: 'Lab Overview', icon: LayoutDashboard },
      { id: 'tests', label: 'Test Catalog', icon: Activity },
      { id: 'samples', label: 'Home Samples', icon: Navigation },
      { id: 'reports', label: 'Report Generator', icon: FileText }
    ],
    ambulance: [
      { id: 'dashboard', label: 'Ambulance Console', icon: LayoutDashboard },
      { id: 'sos_alerts', label: 'Active SOS Alerts', icon: ShieldAlert },
      { id: 'navigation', label: 'Live GPS Navigation', icon: Navigation }
    ],
    delivery: [
      { id: 'dashboard', label: 'Courier Dashboard', icon: LayoutDashboard },
      { id: 'pickups', label: 'Medicine Pickups', icon: Pill },
      { id: 'route_nav', label: 'Live Delivery Route', icon: Navigation }
    ],
    admin: [
      { id: 'dashboard', label: 'Platform Analytics', icon: LayoutDashboard },
      { id: 'verifications', label: 'Credential Approvals', icon: ShieldCheck },
      { id: 'catalyst_monitor', label: 'Catalyst Cloud Monitor', icon: Building2 },
      { id: 'audit_logs', label: 'System Audit Logs', icon: FileText }
    ]
  };

  const navItems = menuConfig[currentRole] || menuConfig.patient;

  return (
    <aside className="w-64 glass-card p-4 flex flex-col justify-between hidden md:flex min-h-[calc(100vh-6rem)]">
      <div className="space-y-6">
        
        {/* Workspace Active Header */}
        <div className="px-3 py-2.5 bg-gradient-to-r from-emerald-50 to-teal-50 rounded-2xl border border-emerald-100/80 flex items-center gap-3">
          <div className="w-8 h-8 rounded-xl bg-emerald-600 text-white flex items-center justify-center font-bold text-xs shadow-sm">
            {currentRole.slice(0, 2).toUpperCase()}
          </div>
          <div>
            <div className="text-[10px] font-bold text-emerald-800 uppercase tracking-wider">Active Portal</div>
            <div className="text-xs font-extrabold text-slate-900 capitalize">{currentRole} Workspace</div>
          </div>
        </div>

        {/* Navigation Menu */}
        <nav className="space-y-1">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-2xl font-bold text-xs transition-all ${
                  isActive
                    ? 'bg-gradient-to-r from-emerald-500 to-teal-600 text-white shadow-md shadow-emerald-500/20'
                    : 'text-slate-600 hover:bg-white hover:text-slate-900'
                }`}
              >
                <Icon className={`w-4 h-4 ${isActive ? 'text-white' : 'text-slate-400'}`} />
                <span>{item.label}</span>
              </button>
            );
          })}
        </nav>

      </div>

      {/* Footer Settings & Catalyst Status */}
      <div className="space-y-2 pt-4 border-t border-slate-200/80">
        <button 
          onClick={() => alert("Settings panel opened")}
          className="w-full flex items-center gap-3 px-3.5 py-2 rounded-xl text-slate-600 hover:bg-white text-xs font-semibold"
        >
          <Settings className="w-4 h-4 text-slate-400" /> Settings
        </button>

        <div className="p-3 rounded-2xl bg-slate-100/70 border border-slate-200 text-[11px] text-slate-500">
          <div className="flex items-center justify-between font-bold text-slate-700 mb-0.5">
            <span>Zoho Catalyst Engine</span>
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-ping"></span>
          </div>
          <span>Encrypted Cloud Pipeline</span>
        </div>
      </div>
    </aside>
  );
}
