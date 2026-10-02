import React, { useState, useEffect } from 'react';
import { 
  Navigation, PhoneCall, ShieldCheck, Clock, MapPin, 
  Truck, AlertTriangle, CheckCircle2, User, RefreshCw, Key, Globe
} from 'lucide-react';
import { MapContainer, TileLayer, Marker, Popup, Polyline } from 'react-leaflet';
import L from 'leaflet';

// Custom Leaflet Icons for Vehicle & Destination
const createCustomIcon = (emoji, bgColor) => {
  return L.divIcon({
    className: 'custom-leaflet-marker',
    html: `
      <div style="
        background-color: ${bgColor};
        width: 40px;
        height: 40px;
        border-radius: 50%;
        display: flex;
        align-items: center;
        justify-content: center;
        font-size: 22px;
        box-shadow: 0 4px 12px rgba(0,0,0,0.3);
        border: 2px solid white;
        animation: pulse 2s infinite;
      ">
        ${emoji}
      </div>
    `,
    iconSize: [40, 40],
    iconAnchor: [20, 20]
  });
};

const ambulanceIcon = createCustomIcon('🚑', '#EF5350');
const deliveryIcon = createCustomIcon('🛵', '#10B981');
const destinationIcon = createCustomIcon('📍', '#0284C7');

// India Preset Locations
const INDIA_CITIES = {
  chennai: {
    name: 'Chennai, Tamil Nadu (India)',
    start: [13.0604, 80.2496], // Apollo Hospital Greams Rd, Chennai
    end: [13.0827, 80.2707],   // Chennai Central / Anna Salai
    address: 'Apollo Specialty Hospital, Greams Road, Chennai, Tamil Nadu'
  },
  bengaluru: {
    name: 'Bengaluru, Karnataka (India)',
    start: [12.9716, 77.5946], // Manipal Hospital, Bengaluru
    end: [12.9784, 77.6408],   // Indiranagar, Bengaluru
    address: 'Manipal Hospital, HAL Airport Road, Bengaluru, Karnataka'
  },
  mumbai: {
    name: 'Mumbai, Maharashtra (India)',
    start: [19.0544, 72.8402], // Lilavati Hospital Bandra, Mumbai
    end: [19.0176, 72.8561],   // Dadar / BKC Metro Hub
    address: 'Lilavati Hospital & Research Centre, Bandra West, Mumbai'
  },
  delhi: {
    name: 'New Delhi (NCR, India)',
    start: [28.5672, 77.2100], // AIIMS Hospital, New Delhi
    end: [28.6139, 77.2090],   // Connaught Place, New Delhi
    address: 'AIIMS Hospital Emergency Trauma Center, Ansari Nagar, New Delhi'
  }
};

export default function GPSTrackerMap({ 
  type = 'ambulance',
  title = 'Live Ambulance Response Tracking',
  driverName = 'Marcus Vance',
  driverPhone = '+91 98765 43210',
  vehicleNo = 'TN-01-AMB-911',
  etaMinutes = 6,
  destination = 'Apollo Specialty Hospital, Greams Road, Chennai, Tamil Nadu'
}) {
  const [selectedCityKey, setSelectedCityKey] = useState('chennai');
  const [googleMapsKey, setGoogleMapsKey] = useState(localStorage.getItem('novaai_google_maps_key') || '');
  const [showKeyInput, setShowKeyInput] = useState(false);
  const [progress, setProgress] = useState(35);

  const city = INDIA_CITIES[selectedCityKey] || INDIA_CITIES.chennai;
  const startCoords = city.start;
  const endCoords = city.end;

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress(prev => (prev >= 95 ? 35 : prev + 5));
    }, 2500);
    return () => clearInterval(interval);
  }, []);

  const handleSaveGoogleMapsKey = () => {
    if (googleMapsKey.trim()) {
      localStorage.setItem('novaai_google_maps_key', googleMapsKey.trim());
      alert('Google Maps API Key saved successfully! Live Google Satellite & Vector maps enabled.');
    } else {
      localStorage.removeItem('novaai_google_maps_key');
      alert('Removed Google Maps API Key. Reverting to OpenStreetMap India Tiles.');
    }
    setShowKeyInput(false);
  };

  // Compute interpolated vehicle position along route in India
  const currentLat = startCoords[0] + (endCoords[0] - startCoords[0]) * (progress / 100);
  const currentLng = startCoords[1] + (endCoords[1] - startCoords[1]) * (progress / 100);
  const currentCoords = [currentLat, currentLng];

  const currentIcon = type === 'ambulance' ? ambulanceIcon : deliveryIcon;

  return (
    <div className="glass-card overflow-hidden flex flex-col space-y-0 shadow-xl border border-slate-200/80">
      
      {/* Top Status Header with Indian Location Selector & Key Toggle */}
      <div className="p-4 bg-slate-900 text-white flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <div className={`p-2.5 rounded-2xl text-white ${type === 'ambulance' ? 'bg-red-600 animate-pulse' : 'bg-emerald-600'}`}>
            {type === 'ambulance' ? <AlertTriangle className="w-5 h-5" /> : <Truck className="w-5 h-5" />}
          </div>
          <div>
            <div className="font-extrabold text-sm tracking-tight flex items-center gap-2">
              {title}
              <span className="bg-white/20 text-white text-[10px] px-2 py-0.5 rounded-full font-bold uppercase">
                🇮🇳 India GPS Active
              </span>
            </div>
            <div className="text-[11px] text-slate-300 flex items-center gap-1">
              <ShieldCheck className="w-3.5 h-3.5 text-sky-400" /> 
              {googleMapsKey ? 'Google Maps JavaScript API (India)' : 'OpenStreetMap India + Catalyst Pipeline'}
            </div>
          </div>
        </div>

        <div className="flex items-center gap-3 w-full sm:w-auto justify-between sm:justify-end">
          {/* India City Switcher */}
          <select
            value={selectedCityKey}
            onChange={(e) => setSelectedCityKey(e.target.value)}
            className="bg-black/40 text-white text-xs font-bold px-2.5 py-1.5 rounded-xl border border-white/20 outline-none"
          >
            {Object.entries(INDIA_CITIES).map(([k, c]) => (
              <option key={k} value={k} className="text-slate-900">{c.name}</option>
            ))}
          </select>

          <button
            onClick={() => setShowKeyInput(!showKeyInput)}
            className="px-2.5 py-1.5 bg-white/20 hover:bg-white/30 text-white text-xs font-bold rounded-xl flex items-center gap-1"
            title="Configure Google Maps API Key"
          >
            <Key className="w-3.5 h-3.5" /> API Key
          </button>

          <div className="text-right">
            <div className="text-xl font-black text-emerald-400 font-mono tracking-tight">
              {Math.max(1, Math.round(etaMinutes * (1 - progress / 100)))} MINS
            </div>
            <div className="text-[9px] text-slate-400 font-bold uppercase tracking-wider">ETA</div>
          </div>
        </div>
      </div>

      {/* Google Maps API Key Input Drawer */}
      {showKeyInput && (
        <div className="p-3 bg-sky-50 border-b border-sky-200 flex items-center gap-2 text-xs">
          <Key className="w-4 h-4 text-sky-600 shrink-0" />
          <input
            type="password"
            value={googleMapsKey}
            onChange={(e) => setGoogleMapsKey(e.target.value)}
            placeholder="Paste Google Maps JS API Key (AIzaSy...)"
            className="flex-1 px-3 py-1.5 rounded-xl border border-sky-200 glass-input font-mono text-xs"
          />
          <button
            onClick={handleSaveGoogleMapsKey}
            className="px-3.5 py-1.5 bg-sky-600 hover:bg-sky-700 text-white font-bold rounded-xl text-xs"
          >
            Save Key
          </button>
        </div>
      )}

      {/* Interactive Map Container Centered in India */}
      <div className="relative h-72 w-full overflow-hidden">
        {googleMapsKey ? (
          /* Google Maps Embed Engine */
          <iframe
            title="Google Maps India"
            width="100%"
            height="100%"
            style={{ border: 0 }}
            loading="lazy"
            allowFullScreen
            src={`https://www.google.com/maps/embed/v1/directions?key=${googleMapsKey}&origin=${startCoords[0]},${startCoords[1]}&destination=${endCoords[0]},${endCoords[1]}&mode=driving`}
          ></iframe>
        ) : (
          /* OpenStreetMap India Engine */
          <MapContainer 
            key={selectedCityKey}
            center={[(startCoords[0] + endCoords[0]) / 2, (startCoords[1] + endCoords[1]) / 2]} 
            zoom={13} 
            scrollWheelZoom={false}
            className="w-full h-full z-0"
          >
            <TileLayer
              attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
              url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
            />

            {/* Polyline Route */}
            <Polyline 
              positions={[startCoords, endCoords]} 
              color={type === 'ambulance' ? '#EF5350' : '#10B981'} 
              weight={6} 
              dashArray="10, 10" 
            />

            {/* Vehicle Marker */}
            <Marker position={currentCoords} icon={currentIcon}>
              <Popup>
                <div className="text-xs font-bold font-sans">
                  {driverName} ({vehicleNo})<br />
                  Status: {type === 'ambulance' ? '🚨 Emergency Dispatch En Route (India)' : '🛵 Express Medicine Delivery (India)'}
                </div>
              </Popup>
            </Marker>

            {/* Destination Marker */}
            <Marker position={endCoords} icon={destinationIcon}>
              <Popup>
                <div className="text-xs font-bold font-sans">
                  📍 Destination (India):<br />{city.address}
                </div>
              </Popup>
            </Marker>
          </MapContainer>
        )}

        {/* Live GPS Signal Overlay Badge */}
        <div className="absolute top-3 left-3 z-10 bg-white/95 backdrop-blur-md px-3 py-1 rounded-full border border-slate-200 shadow-md flex items-center gap-2 text-xs font-bold text-slate-800">
          <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-ping"></span>
          <span>🇮🇳 Live Telemetry: {city.name}</span>
        </div>
      </div>

      {/* Driver Card & Progress Bar */}
      <div className="p-4 bg-slate-50/90 border-t border-slate-200/80 space-y-3">
        <div>
          <div className="flex justify-between text-xs font-bold text-slate-600 mb-1">
            <span>Route Progress ({city.name.split(' (')[0]})</span>
            <span>{progress}%</span>
          </div>
          <div className="w-full bg-slate-200 rounded-full h-2.5 overflow-hidden">
            <div 
              className={`h-full transition-all duration-500 rounded-full ${
                type === 'ambulance' ? 'bg-gradient-to-r from-amber-500 to-red-500' : 'bg-gradient-to-r from-sky-500 to-emerald-500'
              }`}
              style={{ width: `${progress}%` }}
            ></div>
          </div>
        </div>

        <div className="flex items-center justify-between bg-white/90 p-3 rounded-2xl border border-slate-200/80 shadow-sm">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-emerald-100 border border-emerald-200 flex items-center justify-center font-bold text-slate-700">
              <User className="w-5 h-5 text-emerald-700" />
            </div>
            <div>
              <div className="text-xs font-extrabold text-slate-900">{driverName}</div>
              <div className="text-[11px] text-slate-400 font-mono">{vehicleNo} • {city.name.split(',')[0]}</div>
            </div>
          </div>

          <a 
            href={`tel:${driverPhone}`}
            className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-emerald-50 text-emerald-700 hover:bg-emerald-100 font-bold text-xs border border-emerald-200 transition-all hover:scale-105"
          >
            <PhoneCall className="w-3.5 h-3.5" /> Call Driver
          </a>
        </div>
      </div>

    </div>
  );
}
