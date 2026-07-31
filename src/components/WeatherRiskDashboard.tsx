import React, { useState, useEffect } from 'react';
import {
  CloudSun,
  Thermometer,
  Droplets,
  Wind,
  Sun,
  ShieldAlert,
  MapPin,
  RefreshCw,
  Search,
  Calendar,
  Sparkles,
  AlertTriangle,
  CheckCircle2,
  Info
} from 'lucide-react';
import { WeatherData } from '../types';
import { TRANSLATIONS } from '../data/translations';
import { detectCurrentLocation } from '../utils/locationHelper';

interface WeatherRiskDashboardProps {
  weather: WeatherData | null;
  onRefreshWeather: (lat?: number, lon?: number, city?: string) => void;
  currentLanguage: string;
}

export const WeatherRiskDashboard: React.FC<WeatherRiskDashboardProps> = ({
  weather,
  onRefreshWeather,
  currentLanguage
}) => {
  const t = TRANSLATIONS[currentLanguage] || TRANSLATIONS.English;
  const [searchCity, setSearchCity] = useState('');
  const [loadingGps, setLoadingGps] = useState(false);
  const [gpsStatusMsg, setGpsStatusMsg] = useState<string | null>(null);

  const handleDetectGps = async () => {
    setLoadingGps(true);
    setGpsStatusMsg(
      currentLanguage === 'Tamil' ? 'ஜிபிஎஸ் இருப்பிடத்தை கண்டறிகிறது...' : 'Acquiring GPS location...'
    );
    try {
      const loc = await detectCurrentLocation();
      onRefreshWeather(loc.lat, loc.lon, loc.city);
      if (loc.source === 'gps') {
        setGpsStatusMsg(
          currentLanguage === 'Tamil'
            ? `ஜிபிஎஸ் பெறப்பட்டது: ${loc.city}`
            : `GPS Acquired: ${loc.city}`
        );
      } else if (loc.source === 'ip') {
        setGpsStatusMsg(
          currentLanguage === 'Tamil'
            ? `நெட்வொர்க் மூலம் கண்டறியப்பட்டது: ${loc.city}`
            : `Located via Network: ${loc.city}`
        );
      } else {
        setGpsStatusMsg(
          currentLanguage === 'Tamil' ? `இருப்பிடம்: ${loc.city}` : `Location: ${loc.city}`
        );
      }
    } catch (err) {
      console.error('Location detection error:', err);
      setGpsStatusMsg(
        currentLanguage === 'Tamil'
          ? 'இருப்பிடத்தை பெற முடியவில்லை'
          : 'Could not detect location'
      );
    } finally {
      setLoadingGps(false);
      setTimeout(() => setGpsStatusMsg(null), 4000);
    }
  };

  const handleCitySearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchCity.trim()) {
      onRefreshWeather(undefined, undefined, searchCity.trim());
    }
  };

  if (!weather) {
    return (
      <div className="p-8 text-center bg-white rounded-3xl shadow-xl max-w-md mx-auto my-12 border border-emerald-100">
        <CloudSun className="w-12 h-12 text-emerald-600 animate-bounce mx-auto mb-3" />
        <p className="text-sm font-bold text-emerald-950">Loading real-time weather & disease risk forecast...</p>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 space-y-8">
      {/* Top Header Controls */}
      <div className="bg-white rounded-3xl p-6 sm:p-8 text-slate-800 shadow-sm flex flex-col md:flex-row items-start md:items-center justify-between gap-6 border border-emerald-50">
        <div>
          <div className="flex items-center gap-2 mb-2">
            <span className="px-3 py-1 rounded-full bg-emerald-50 text-emerald-700 text-xs font-bold border border-emerald-100 flex items-center gap-1">
              <MapPin className="w-3.5 h-3.5 text-emerald-600" />
              <span>{weather.city}</span>
            </span>
            <span className="px-3 py-1 rounded-full bg-emerald-50 text-emerald-700 text-xs font-bold border border-emerald-100">
              {t.liveSensorFeed}
            </span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-800">
            {t.weatherTitle}
          </h1>
          <p className="text-xs text-slate-500 mt-1 max-w-xl">
            {t.weatherSubtitle}
          </p>
        </div>

        {/* Location Search */}
        <div className="flex flex-col items-start md:items-end gap-2 w-full md:w-auto">
          <form onSubmit={handleCitySearch} className="relative w-full sm:w-64">
            <input
              type="text"
              value={searchCity}
              onChange={(e) => setSearchCity(e.target.value)}
              placeholder={t.searchCityPlaceholder}
              className="w-full py-2 pl-8 pr-3 text-xs bg-slate-50 border border-emerald-100 rounded-xl text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-500 font-medium"
            />
            <Search className="w-3.5 h-3.5 text-slate-400 absolute left-2.5 top-2.5" />
          </form>
        </div>
      </div>

      {/* AI Disease Risk Highlight Banner */}
      <div
        className={`rounded-3xl p-6 sm:p-8 text-white shadow-lg border relative overflow-hidden ${
          weather.diseaseRisk === 'High'
            ? 'bg-gradient-to-r from-red-900 via-rose-900 to-red-950 border-red-700'
            : weather.diseaseRisk === 'Moderate'
            ? 'bg-gradient-to-r from-amber-800 via-amber-900 to-emerald-950 border-amber-700'
            : 'bg-gradient-to-r from-emerald-800 via-green-800 to-emerald-950 border-emerald-700'
        }`}
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
          <div className="lg:col-span-8 space-y-3">
            <div className="flex items-center gap-2">
              <span className="px-3 py-1 rounded-full bg-white/20 backdrop-blur-md text-xs font-extrabold uppercase text-white flex items-center gap-1.5">
                <ShieldAlert className="w-4 h-4" />
                <span>{t.weatherRisk}: {weather.diseaseRisk}</span>
              </span>
              <span className="text-xs font-bold text-white/80">
                Risk Score: {weather.riskScore}/100
              </span>
            </div>
            <h3 className="text-xl sm:text-2xl font-extrabold text-white leading-snug">
              {weather.riskFactor}
            </h3>
            <p className="text-xs text-white/90 leading-relaxed">
              Automated Agronomic Advice: Adjust spray intervals. High moisture coupled with temperatures between 20°C and 28°C accelerates spore germination on vulnerable crops.
            </p>
          </div>

          <div className="lg:col-span-4 bg-black/25 backdrop-blur-md p-5 rounded-2xl border border-white/20 text-center space-y-2">
            <p className="text-[10px] font-bold uppercase tracking-wider text-emerald-100">
              {t.optimalSprayingWindow}
            </p>
            <p className="text-lg font-black text-emerald-300">
              06:30 AM - 09:30 AM
            </p>
            <p className="text-[11px] text-white/80">
              Wind speed &lt; 12 km/h. Minimal drift loss for fungicides & organic sprays.
            </p>
          </div>
        </div>
      </div>

      {/* Weather Metrics Grid */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
        <div className="bg-white p-5 rounded-2xl border border-emerald-100 shadow-sm space-y-2">
          <div className="flex items-center justify-between text-emerald-800">
            <span className="text-xs font-bold">{t.temperature}</span>
            <Thermometer className="w-4 h-4 text-emerald-600" />
          </div>
          <p className="text-2xl font-extrabold text-emerald-950">{weather.temperature}°C</p>
          <p className="text-[10px] text-emerald-700 font-medium">Mild crop growth range</p>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-emerald-100 shadow-sm space-y-2">
          <div className="flex items-center justify-between text-emerald-800">
            <span className="text-xs font-bold">{t.humidity}</span>
            <Droplets className="w-4 h-4 text-blue-600" />
          </div>
          <p className="text-2xl font-extrabold text-emerald-950">{weather.humidity}%</p>
          <p className="text-[10px] text-blue-700 font-medium">
            {weather.humidity > 75 ? 'High fungal threat' : 'Normal moisture level'}
          </p>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-emerald-100 shadow-sm space-y-2">
          <div className="flex items-center justify-between text-emerald-800">
            <span className="text-xs font-bold">{t.windSpeed}</span>
            <Wind className="w-4 h-4 text-emerald-600" />
          </div>
          <p className="text-2xl font-extrabold text-emerald-950">{weather.windSpeed} km/h</p>
          <p className="text-[10px] text-emerald-700 font-medium">Safe for spray operations</p>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-emerald-100 shadow-sm space-y-2">
          <div className="flex items-center justify-between text-emerald-800">
            <span className="text-xs font-bold">{t.uvIndex}</span>
            <Sun className="w-4 h-4 text-amber-500" />
          </div>
          <p className="text-2xl font-extrabold text-emerald-950">{weather.uvIndex}</p>
          <p className="text-[10px] text-amber-700 font-medium">Very High UV intensity</p>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-emerald-100 shadow-sm space-y-2">
          <div className="flex items-center justify-between text-emerald-800">
            <span className="text-xs font-bold">{t.airQuality}</span>
            <CloudSun className="w-4 h-4 text-emerald-600" />
          </div>
          <p className="text-lg font-extrabold text-emerald-950 truncate">{weather.airQuality}</p>
          <p className="text-[10px] text-emerald-700 font-medium">Favorable photosynthesis</p>
        </div>
      </div>

      {/* 5-Day Agriculture Weather Forecast */}
      <div className="bg-white p-6 sm:p-8 rounded-3xl border border-emerald-100 shadow-xl space-y-4">
        <div className="flex items-center justify-between border-b border-emerald-100 pb-3">
          <div className="flex items-center gap-2">
            <Calendar className="w-5 h-5 text-emerald-700" />
            <h3 className="text-lg font-extrabold text-emerald-950">{t.fiveDayForecast}</h3>
          </div>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3">
          {(weather.forecast || []).map((day, idx) => (
            <div
              key={idx}
              className="p-4 rounded-2xl bg-emerald-50/60 border border-emerald-100 text-center space-y-2 hover:border-emerald-300 transition-colors"
            >
              <p className="text-xs font-bold text-emerald-950">{day.date}</p>
              <CloudSun className="w-7 h-7 text-amber-500 mx-auto" />
              <div className="text-xs font-extrabold text-emerald-950">
                {day.tempMax}°C <span className="text-emerald-600 text-[11px]">/ {day.tempMin}°C</span>
              </div>
              <div className="text-[10px] text-emerald-800 font-medium flex items-center justify-center gap-1">
                <Droplets className="w-3 h-3 text-blue-500" />
                <span>{day.precipitation} mm</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
