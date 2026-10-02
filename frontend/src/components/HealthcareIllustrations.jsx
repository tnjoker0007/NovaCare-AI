import React from 'react';

// 1. 3D Doctor Hero Illustration (Matching mockup image!)
export function Doctor3DIllustration({ className = "w-48 h-48" }) {
  return (
    <div className={`relative flex items-center justify-center ${className}`}>
      {/* Ambient Glow Background */}
      <div className="absolute inset-0 bg-gradient-to-tr from-emerald-400/30 to-sky-400/30 rounded-full blur-2xl transform scale-110"></div>

      {/* Floating 3D Micro Badges */}
      <div className="absolute -top-2 -left-2 bg-white/90 backdrop-blur-md p-2 rounded-2xl shadow-lg border border-emerald-100 animate-bounce" style={{ animationDuration: '4s' }}>
        <span className="text-xl">❤️</span>
      </div>
      <div className="absolute top-1/2 -right-3 bg-white/90 backdrop-blur-md p-2 rounded-2xl shadow-lg border border-sky-100 animate-bounce" style={{ animationDuration: '5s' }}>
        <span className="text-xl">💊</span>
      </div>

      {/* Vector 3D Doctor Graphic SVG */}
      <svg className="w-full h-full drop-shadow-xl" viewBox="0 0 200 200" fill="none">
        <circle cx="100" cy="100" r="90" fill="url(#doc_bg_grad)" opacity="0.15" />
        <path d="M 60 180 C 60 135 140 135 140 180" fill="#4CAF50" opacity="0.9" />
        {/* Lab Coat */}
        <path d="M 75 145 L 100 185 L 125 145 L 140 185 L 60 185 Z" fill="#FFFFFF" />
        {/* Stethoscope */}
        <path d="M 82 135 C 82 160 118 160 118 135" stroke="#0284C7" strokeWidth="4" strokeLinecap="round" />
        <circle cx="100" cy="162" r="5" fill="#4FC3F7" />
        {/* Head & Hair */}
        <circle cx="100" cy="95" r="32" fill="#FFD1B3" />
        <path d="M 70 95 C 70 65 130 65 130 95 C 130 80 70 80 70 95 Z" fill="#1F2937" />
        {/* Face Features */}
        <circle cx="90" cy="95" r="3" fill="#1F2937" />
        <circle cx="110" cy="95" r="3" fill="#1F2937" />
        <path d="M 92 108 Q 100 115 108 108" fill="none" stroke="#E57373" strokeWidth="2.5" strokeLinecap="round" />
        {/* Glasses */}
        <rect x="82" y="88" width="16" height="12" rx="4" stroke="#0284C7" strokeWidth="2" fill="none" />
        <rect x="102" y="88" width="16" height="12" rx="4" stroke="#0284C7" strokeWidth="2" fill="none" />
        <line x1="98" y1="94" x2="102" y2="94" stroke="#0284C7" strokeWidth="2" />
        {/* Digital Tablet */}
        <rect x="120" y="125" width="40" height="50" rx="6" fill="#1F2937" stroke="#4CAF50" strokeWidth="2" transform="rotate(-10 140 150)" />
        <rect x="124" y="130" width="32" height="40" rx="3" fill="#0284C7" opacity="0.8" transform="rotate(-10 140 150)" />

        <defs>
          <linearGradient id="doc_bg_grad" x1="0" y1="0" x2="200" y2="200">
            <stop offset="0%" stopColor="#4CAF50" />
            <stop offset="100%" stopColor="#26C6DA" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
}

// 2. 3D Glowing AI Assistant Orb Graphic
export function AIOrbVisualizer({ className = "w-16 h-16" }) {
  return (
    <div className={`relative flex items-center justify-center ${className}`}>
      {/* Outer Pulse Rings */}
      <div className="absolute inset-0 rounded-full bg-gradient-to-tr from-emerald-400 to-teal-300 opacity-40 animate-ping"></div>
      <div className="absolute inset-1 rounded-full bg-gradient-to-tr from-sky-400 to-emerald-400 opacity-60 animate-pulse"></div>

      {/* Core Glowing Orb */}
      <div className="relative w-full h-full rounded-full bg-gradient-to-tr from-emerald-600 via-teal-500 to-sky-400 p-1 shadow-lg shadow-emerald-500/50 flex items-center justify-center">
        <div className="w-full h-full rounded-full bg-slate-950 flex items-center justify-center overflow-hidden relative">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-emerald-400/40 via-teal-500/20 to-transparent animate-spin" style={{ animationDuration: '8s' }}></div>
          {/* Eyes / Face Indicator */}
          <div className="flex items-center gap-2 relative z-10">
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse"></span>
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse"></span>
          </div>
        </div>
      </div>
    </div>
  );
}

// 3. Lab Test at Home Illustration
export function LabAtHomeIllustration({ className = "w-36 h-28" }) {
  return (
    <div className={`relative flex items-center justify-center ${className}`}>
      <svg className="w-full h-full" viewBox="0 0 160 120" fill="none">
        <rect x="10" y="20" width="140" height="85" rx="16" fill="url(#lab_grad)" opacity="0.15" />
        <circle cx="50" cy="60" r="25" fill="#4FC3F7" opacity="0.3" />
        <circle cx="110" cy="60" r="25" fill="#4CAF50" opacity="0.3" />
        {/* Test Tube Graphic */}
        <rect x="73" y="35" width="14" height="45" rx="7" fill="#FFFFFF" stroke="#0284C7" strokeWidth="2.5" />
        <path d="M 74 55 Q 80 60 86 55 L 86 73 C 86 76 80 79 74 76 Z" fill="#4CAF50" />
        <line x1="70" y1="35" x2="90" y2="35" stroke="#0284C7" strokeWidth="3" strokeLinecap="round" />
        {/* Checkmark */}
        <circle cx="120" cy="40" r="12" fill="#4CAF50" />
        <path d="M 114 40 L 118 44 L 126 36" stroke="#FFFFFF" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
        <defs>
          <linearGradient id="lab_grad" x1="0" y1="0" x2="160" y2="120">
            <stop offset="0%" stopColor="#4FC3F7" />
            <stop offset="100%" stopColor="#4CAF50" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
}

// 4. Ambulance 3D Graphic
export function Ambulance3DGraphic({ className = "w-32 h-20" }) {
  return (
    <div className={`relative flex items-center justify-center ${className}`}>
      <svg className="w-full h-full" viewBox="0 0 140 80" fill="none">
        {/* Ambulance Body */}
        <rect x="10" y="25" width="85" height="40" rx="8" fill="#FFFFFF" stroke="#E2E8F0" strokeWidth="2" />
        <path d="M 95 38 L 115 38 L 125 50 L 125 65 L 95 65 Z" fill="#FFFFFF" stroke="#E2E8F0" strokeWidth="2" />
        {/* Red Emergency Stripe */}
        <rect x="10" y="42" width="115" height="8" fill="#EF5350" />
        <path d="M 45 44 H 55 M 50 39 V 49" stroke="#FFFFFF" strokeWidth="3" strokeLinecap="round" />
        {/* Wheels */}
        <circle cx="35" cy="65" r="10" fill="#1F2937" />
        <circle cx="35" cy="65" r="4" fill="#94A3B8" />
        <circle cx="105" cy="65" r="10" fill="#1F2937" />
        <circle cx="105" cy="65" r="4" fill="#94A3B8" />
        {/* Siren Light */}
        <rect x="40" y="18" width="12" height="7" rx="3" fill="#EF5350" className="animate-pulse" />
      </svg>
    </div>
  );
}

// 5. Insurance Shield Graphic
export function InsuranceShieldGraphic({ className = "w-28 h-20" }) {
  return (
    <div className={`relative flex items-center justify-center ${className}`}>
      <svg className="w-full h-full" viewBox="0 0 100 100" fill="none">
        <path d="M 50 10 L 85 25 V 50 C 85 75 50 90 50 90 C 50 90 15 75 15 50 V 25 Z" fill="#4FC3F7" opacity="0.2" />
        <path d="M 50 15 L 80 28 V 50 C 80 70 50 83 50 83 C 50 83 20 70 20 50 V 28 Z" fill="#0284C7" stroke="#FFFFFF" strokeWidth="2" />
        <path d="M 38 50 L 46 58 L 62 42" stroke="#FFFFFF" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </div>
  );
}
