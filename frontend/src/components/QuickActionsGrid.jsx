import React from 'react';
import { Calendar, Pill, Activity, Stethoscope, AlertTriangle } from 'lucide-react';

export default function QuickActionsGrid({ onBookDoctor, onOrderMedicines, onLabTest, onTriggerSOS }) {
  const actions = [
    { id: 'book', title: 'Book Appointment', icon: Calendar, color: 'bg-emerald-50 text-emerald-600 border-emerald-200', action: onBookDoctor },
    { id: 'medicines', title: 'Order Medicines', icon: Pill, color: 'bg-sky-50 text-sky-600 border-sky-200', action: onOrderMedicines },
    { id: 'lab', title: 'Lab Test at Home', icon: Activity, color: 'bg-teal-50 text-teal-600 border-teal-200', action: onLabTest },
    { id: 'consult', title: 'Consult Doctor', icon: Stethoscope, color: 'bg-emerald-50 text-emerald-700 border-emerald-200', action: onBookDoctor },
    { id: 'sos', title: 'Emergency SOS', icon: AlertTriangle, color: 'bg-red-50 text-red-600 border-red-200 animate-pulse', action: onTriggerSOS }
  ];

  return (
    <div className="glass-card p-6 space-y-4">
      <h3 className="text-base font-bold text-slate-900">Quick Actions</h3>
      <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
        {actions.map((act) => {
          const Icon = act.icon;
          return (
            <button
              key={act.id}
              onClick={act.action}
              className="flex flex-col items-center justify-center p-4 rounded-2xl bg-white/70 border border-slate-200/80 hover:bg-white hover:shadow-lg transition-all transform hover:-translate-y-1 group"
            >
              <div className={`w-12 h-12 rounded-2xl flex items-center justify-center border ${act.color} mb-3 group-hover:scale-110 transition-transform shadow-sm`}>
                <Icon className="w-6 h-6" />
              </div>
              <span className="text-xs font-bold text-slate-800 text-center leading-tight">{act.title}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
