import React, { useState } from 'react';
import { TrendingUp, Activity, Calendar } from 'lucide-react';

export default function HealthTrendChart() {
  const [selectedRange, setSelectedRange] = useState('This Year');

  // Chart Coordinates for Smooth Bezier Curve (Jan to Jun)
  // Points: Jan(20,130), Feb(80,140), Mar(140,110), Apr(200,90), May(260,70), Jun(320,40)
  const points = [
    { month: 'Jan', val: 62, x: 30, y: 130 },
    { month: 'Feb', val: 68, x: 90, y: 115 },
    { month: 'Mar', val: 74, x: 150, y: 95 },
    { month: 'Apr', val: 78, x: 210, y: 80 },
    { month: 'May', val: 80, x: 270, y: 70 },
    { month: 'Jun', val: 82, x: 330, y: 40 }
  ];

  return (
    <div className="glass-card p-6 space-y-4">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <div className="flex items-center gap-2 text-xs font-bold text-emerald-600 uppercase tracking-wider">
            <Activity className="w-4 h-4" /> Vitals Analytics
          </div>
          <h3 className="text-lg font-black text-slate-900">Health Overview</h3>
        </div>

        <div className="flex items-center gap-2">
          <select 
            value={selectedRange}
            onChange={(e) => setSelectedRange(e.target.value)}
            className="px-3 py-1.5 rounded-xl border border-slate-200 bg-white/80 text-xs font-bold text-slate-700 outline-none cursor-pointer hover:bg-white"
          >
            <option>This Year</option>
            <option>Last 6 Months</option>
            <option>Last 30 Days</option>
          </select>
        </div>
      </div>

      {/* SVG Bezier Area & Line Chart */}
      <div className="relative h-48 w-full pt-4">
        <svg className="w-full h-full overflow-visible" viewBox="0 0 360 160">
          <defs>
            {/* Area Gradient Fill */}
            <linearGradient id="healthGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#4CAF50" stopOpacity="0.35" />
              <stop offset="100%" stopColor="#4CAF50" stopOpacity="0.0" />
            </linearGradient>
          </defs>

          {/* Background Grid Lines */}
          <line x1="20" y1="30" x2="340" y2="30" stroke="#E8EEF3" strokeDasharray="4 4" />
          <line x1="20" y1="80" x2="340" y2="80" stroke="#E8EEF3" strokeDasharray="4 4" />
          <line x1="20" y1="130" x2="340" y2="130" stroke="#E8EEF3" strokeDasharray="4 4" />

          {/* Area Fill Curve */}
          <path 
            d="M 30 130 Q 90 115 150 95 T 270 70 T 330 40 L 330 150 L 30 150 Z" 
            fill="url(#healthGrad)" 
          />

          {/* Smooth Bezier Line Stroke */}
          <path 
            d="M 30 130 Q 90 115 150 95 T 270 70 T 330 40" 
            fill="none" 
            stroke="#4CAF50" 
            strokeWidth="4" 
            strokeLinecap="round" 
          />

          {/* Data Point Circles */}
          {points.map((pt, idx) => (
            <g key={idx}>
              <circle cx={pt.x} cy={pt.y} r="5" fill="#FFFFFF" stroke="#4CAF50" strokeWidth="3" className="hover:scale-125 transition-transform cursor-pointer" />
            </g>
          ))}

          {/* Peak Indicator Badge (Matching Mockup 82% Good score!) */}
          <g transform="translate(305, 10)">
            <rect x="-18" y="-12" width="50" height="22" rx="11" fill="#4CAF50" />
            <text x="7" y="3" textAnchor="middle" fill="#FFFFFF" fontSize="11" fontWeight="bold">82%</text>
          </g>
        </svg>

        {/* X-Axis Month Labels */}
        <div className="flex justify-between px-3 pt-2 text-xs font-semibold text-slate-400">
          {points.map((pt, i) => (
            <span key={i}>{pt.month}</span>
          ))}
        </div>
      </div>
    </div>
  );
}
