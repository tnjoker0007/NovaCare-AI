import React from 'react';
import { 
  UserCheck, Stethoscope, Building2, Pill, Activity, 
  Navigation, Truck, ShieldCheck, Shield, ArrowLeft, ArrowRight, Lock
} from 'lucide-react';

export default function PortalSelection({ onSelectCategory, onBackToLanding }) {

  const categories = [
    {
      id: 'patient',
      title: '👤 Patient Portal',
      subtitle: 'Personal Health Records, Orders & Emergency SOS',
      desc: 'Book doctor appointments, view medical records timeline, scannable QR card, medicine store & live delivery tracking.',
      badge: 'Self-Registration Enabled',
      badgeColor: 'badge-glass-success',
      icon: UserCheck,
      actionText: 'Access Patient Portal',
      targetRole: 'patient'
    },
    {
      id: 'healthcare',
      title: '👨‍⚕️ Healthcare Professionals',
      subtitle: 'Clinical & Hospital Infrastructure Workspaces',
      desc: 'Dedicated portals for Doctors (E-Prescriptions), Hospitals (ICU Beds & ER Dispatch), Diagnostic Labs, and Pharmacies.',
      badge: 'Admin Verified Access',
      badgeColor: 'badge-glass-sky',
      icon: Stethoscope,
      actionText: 'Select Healthcare Role',
      roles: [
        { id: 'doctor', name: 'Doctor Consultation', icon: Stethoscope },
        { id: 'hospital', name: 'Hospital ER & Beds', icon: Building2 },
        { id: 'pharmacy', name: 'Pharmacy Inventory', icon: Pill },
        { id: 'laboratory', name: 'Diagnostic Lab', icon: Activity }
      ]
    },
    {
      id: 'emergency',
      title: '🚑 Emergency & Logistics',
      subtitle: 'Live OpenStreetMap GPS Tracking Units',
      desc: 'Real-time turn-by-turn navigation for Ambulance Drivers and Medicine Delivery Partners with OTP verification.',
      badge: 'Verified Units Only',
      badgeColor: 'badge-glass-sky',
      icon: Navigation,
      actionText: 'Select Emergency Unit',
      roles: [
        { id: 'ambulance', name: 'Ambulance Driver', icon: Navigation },
        { id: 'delivery', name: 'Delivery Partner', icon: Truck }
      ]
    },
    {
      id: 'admin',
      title: '⚙️ Administrator & Insurance',
      subtitle: 'System Control & Claims Clearance',
      desc: 'Platform analytics, provider credential approvals queue, Zoho Catalyst cloud infrastructure monitor, and insurance claims clearance.',
      badge: 'Restricted Access',
      badgeColor: 'badge-glass-sky',
      icon: Shield,
      actionText: 'Select Admin Workspace',
      roles: [
        { id: 'admin', name: 'System Administrator', icon: Shield },
        { id: 'insurance', name: 'Insurance Provider', icon: ShieldCheck }
      ]
    }
  ];

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 p-4 md:p-8 space-y-8">
      
      {/* Top Header */}
      <div className="max-w-6xl mx-auto flex items-center justify-between">
        <button
          onClick={onBackToLanding}
          className="flex items-center gap-2 px-3.5 py-2 rounded-2xl bg-white border border-slate-200 text-slate-700 hover:text-sky-600 font-bold text-xs shadow-sm transition-all"
        >
          <ArrowLeft className="w-4 h-4" /> Back to Landing Page
        </button>

        <div className="text-right">
          <div className="text-xs font-black text-slate-900">novaai Ecosystem</div>
          <div className="text-[10px] text-sky-600 font-bold">Portal Selection Matrix</div>
        </div>
      </div>

      {/* Hero Heading */}
      <div className="max-w-3xl mx-auto text-center space-y-3">
        <div className="inline-flex items-center gap-2 px-3 py-1 bg-sky-50 text-sky-700 rounded-full text-xs font-extrabold border border-sky-200">
          <span>Choose Your Workspace Role</span>
        </div>
        <h1 className="text-3xl md:text-4xl font-black text-slate-900 tracking-tight">
          Select Your Portal Entry Category
        </h1>
        <p className="text-xs md:text-sm text-slate-500 font-medium">
          Select your verified access portal below to log in or register. Each portal provides tailored clinical or administrative workflows.
        </p>
      </div>

      {/* 4 Category Selection Grid */}
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-6">
        {categories.map((cat) => {
          const MainIcon = cat.icon;
          return (
            <div key={cat.id} className="glass-card glass-card-hover p-6 flex flex-col justify-between space-y-5 border border-slate-200/80">
              
              <div className="space-y-3">
                <div className="flex justify-between items-start">
                  <div className="w-12 h-12 rounded-2xl bg-sky-50 text-sky-600 border border-sky-100 flex items-center justify-center font-bold text-xl">
                    <MainIcon className="w-6 h-6" />
                  </div>
                  <span className={`${cat.badgeColor} text-[10px]`}>{cat.badge}</span>
                </div>

                <h3 className="text-xl font-black text-slate-900">{cat.title}</h3>
                <p className="text-xs font-bold text-sky-600">{cat.subtitle}</p>
                <p className="text-xs text-slate-600 leading-relaxed font-medium">{cat.desc}</p>
              </div>

              {/* Sub-Roles Grid if applicable */}
              {cat.roles ? (
                <div className="space-y-2 pt-2 border-t border-slate-100">
                  <div className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Select Role Workspace</div>
                  <div className="grid grid-cols-2 gap-2">
                    {cat.roles.map((r) => {
                      const RoleIcon = r.icon;
                      return (
                        <button
                          key={r.id}
                          onClick={() => onSelectCategory(r.id)}
                          className="flex items-center gap-2 p-2.5 rounded-xl bg-white/90 border border-slate-200/80 hover:bg-sky-50 hover:border-sky-300 text-xs font-bold text-slate-800 transition-all text-left group"
                        >
                          <RoleIcon className="w-4 h-4 text-sky-600 group-hover:scale-110 transition-transform" />
                          <span>{r.name}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              ) : (
                <button
                  onClick={() => onSelectCategory(cat.targetRole)}
                  className="w-full py-3 rounded-2xl bg-gradient-to-r from-sky-500 to-emerald-500 hover:from-sky-600 hover:to-emerald-600 text-white font-bold text-xs shadow-md flex items-center justify-center gap-2 transition-all hover:scale-[1.02]"
                >
                  <span>{cat.actionText}</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              )}

            </div>
          );
        })}
      </div>

    </div>
  );
}
