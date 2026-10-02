import React from 'react';
import { TrendingUp, Activity, BarChart2, PieChart, DollarSign } from 'lucide-react';

// 1. Appointments Bar Chart
export function AppointmentsBarChart() {
  const data = [
    { day: 'Mon', count: 18 },
    { day: 'Tue', count: 26 },
    { day: 'Wed', count: 32 },
    { day: 'Thu', count: 22 },
    { day: 'Fri', count: 38 },
    { day: 'Sat', count: 14 },
    { day: 'Sun', count: 8 }
  ];
  const max = 40;

  return (
    <div className="glass-card p-5 space-y-3">
      <div className="flex items-center justify-between">
        <div>
          <div className="text-[10px] font-bold text-emerald-600 uppercase tracking-wider">Weekly Schedule</div>
          <h4 className="text-sm font-extrabold text-slate-900">Appointments Volume</h4>
        </div>
        <BarChart2 className="w-5 h-5 text-emerald-600" />
      </div>

      <div className="flex items-end justify-between h-32 pt-4 px-2">
        {data.map((item, i) => {
          const heightPct = (item.count / max) * 100;
          return (
            <div key={i} className="flex flex-col items-center gap-1 group">
              <span className="text-[10px] font-bold text-slate-500 opacity-0 group-hover:opacity-100 transition-opacity">
                {item.count}
              </span>
              <div className="w-6 bg-slate-100 rounded-t-lg h-24 flex items-end overflow-hidden">
                <div 
                  className="w-full bg-gradient-to-t from-emerald-500 to-teal-400 rounded-t-lg transition-all duration-500 group-hover:brightness-110"
                  style={{ height: `${heightPct}%` }}
                ></div>
              </div>
              <span className="text-[10px] font-semibold text-slate-400">{item.day}</span>
            </div>
          );
        })}
      </div>
    </div>
  );
}

// 2. Revenue & Insurance Payouts Area Chart
export function RevenueAreaChart() {
  return (
    <div className="glass-card p-5 space-y-3">
      <div className="flex items-center justify-between">
        <div>
          <div className="text-[10px] font-bold text-sky-600 uppercase tracking-wider">Financial Overview</div>
          <h4 className="text-sm font-extrabold text-slate-900">Revenue & Claims Payout</h4>
        </div>
        <DollarSign className="w-5 h-5 text-sky-600" />
      </div>

      <div className="relative h-32 w-full pt-2">
        <svg className="w-full h-full overflow-visible" viewBox="0 0 300 120">
          <defs>
            <linearGradient id="revGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#4FC3F7" stopOpacity="0.4" />
              <stop offset="100%" stopColor="#4FC3F7" stopOpacity="0.0" />
            </linearGradient>
          </defs>
          <path d="M 10 90 Q 75 50 150 70 T 290 20 L 290 110 L 10 110 Z" fill="url(#revGrad)" />
          <path d="M 10 90 Q 75 50 150 70 T 290 20" fill="none" stroke="#0284C7" strokeWidth="3" strokeLinecap="round" />
          <circle cx="290" cy="20" r="4" fill="#FFFFFF" stroke="#0284C7" strokeWidth="3" />
        </svg>
        <div className="flex justify-between text-[10px] font-bold text-slate-400 pt-1">
          <span>Q1</span>
          <span>Q2</span>
          <span>Q3</span>
          <span>Q4</span>
        </div>
      </div>
    </div>
  );
}

// 3. Bed & ICU Occupancy Donut Gauge Chart
export function OccupancyDonutChart({ available = 18, total = 120 }) {
  const occupied = total - available;
  const pct = Math.round((occupied / total) * 100);

  return (
    <div className="glass-card p-5 flex items-center justify-between">
      <div>
        <div className="text-[10px] font-bold text-emerald-600 uppercase tracking-wider">Capacity Gauge</div>
        <h4 className="text-sm font-extrabold text-slate-900">Bed Occupancy</h4>
        <p className="text-xs text-slate-500 font-medium mt-1">{available} Beds Available</p>
      </div>

      {/* SVG Donut Circle */}
      <div className="relative w-20 h-20 flex items-center justify-center">
        <svg className="w-full h-full transform -rotate-90" viewBox="0 0 36 36">
          <path
            d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
            fill="none"
            stroke="#E2E8F0"
            strokeWidth="3.8"
          />
          <path
            d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
            fill="none"
            stroke="#4CAF50"
            strokeWidth="3.8"
            strokeDasharray={`${pct}, 100`}
          />
        </svg>
        <span className="absolute font-black text-xs text-slate-900">{pct}%</span>
      </div>
    </div>
  );
}
