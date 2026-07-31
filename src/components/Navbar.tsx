import React, { useState } from 'react';
import {
  Sprout,
  Scan,
  MessageSquare,
  History,
  CloudSun,
  BookOpen,
  AlertTriangle,
  User as UserIcon,
  Globe,
  Bell,
  LogOut,
  MapPin,
  Sparkles,
  Maximize2,
  Building2,
  Settings
} from 'lucide-react';
import { UserProfile, WeatherData } from '../types';
import { TRANSLATIONS } from '../data/translations';

interface NavbarProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  user: UserProfile | null;
  onOpenAuth: () => void;
  onSignOut: () => void;
  weather: WeatherData | null;
  currentLanguage: string;
  setLanguage: (lang: string) => void;
  unreadNotificationsCount: number;
  onOpenNotifications: () => void;
  onOpenProfileModal?: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  activeTab,
  setActiveTab,
  user,
  onOpenAuth,
  onSignOut,
  weather,
  currentLanguage,
  setLanguage,
  unreadNotificationsCount,
  onOpenNotifications,
  onOpenProfileModal
}) => {
  const [showProfileMenu, setShowProfileMenu] = useState(false);
  const t = TRANSLATIONS[currentLanguage] || TRANSLATIONS.English;

  const navItems = [
    { id: 'scan', label: t.navScan, icon: Scan },
    { id: 'assistant', label: t.navAssistant, icon: MessageSquare },
    { id: 'history', label: t.navHistory, icon: History },
    { id: 'weather', label: t.navWeather, icon: CloudSun },
    { id: 'database', label: t.navDatabase, icon: BookOpen },
    { id: 'outbreaks', label: t.navOutbreaks, icon: AlertTriangle }
  ];

  const languages = ['English', 'Hindi', 'Tamil', 'Spanish', 'Swahili', 'French', 'Portuguese'];

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md text-slate-800 border-b border-emerald-100 shadow-sm">
      <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between min-h-[4.25rem] py-2 gap-2 sm:gap-4">
          {/* Brand Logo */}
          <div
            className="flex items-center gap-2.5 cursor-pointer group shrink-0"
            onClick={() => setActiveTab('scan')}
          >
            <div className="w-10 h-10 rounded-xl bg-emerald-600 flex items-center justify-center text-white shadow-sm group-hover:bg-emerald-700 transition-all shrink-0">
              <Sprout className="w-6 h-6 text-white" />
            </div>
            <div className="flex flex-col justify-center">
              <div className="flex items-center gap-1.5 leading-none">
                <span className="font-bold text-lg sm:text-xl tracking-tight text-slate-800">
                  AgriScan <span className="text-emerald-600">AI</span>
                </span>
                <span className="px-1.5 py-0.5 text-[9px] sm:text-[10px] font-bold uppercase tracking-wider bg-emerald-50 text-emerald-700 border border-emerald-100 rounded-md flex items-center gap-0.5">
                  <Sparkles className="w-2.5 h-2.5 text-emerald-600" /> AI
                </span>
              </div>
              <p className="text-[10px] sm:text-[11px] text-slate-500 font-medium hidden sm:block mt-0.5 leading-tight">
                Precision Crop Diagnostic & Advisor Platform
              </p>
            </div>
          </div>

          {/* Desktop Nav Links (Ultra-wide 2xl screens) */}
          <nav className="hidden 2xl:flex items-center gap-1 bg-slate-50 p-1 rounded-2xl border border-emerald-100 shrink">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => setActiveTab(item.id)}
                  className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold transition-all whitespace-nowrap ${
                    isActive
                      ? 'bg-emerald-600 text-white shadow-sm'
                      : 'text-slate-600 hover:text-emerald-700 hover:bg-emerald-50/70'
                  }`}
                >
                  <Icon className={`w-3.5 h-3.5 shrink-0 ${isActive ? 'text-white' : 'text-slate-400 group-hover:text-emerald-600'}`} />
                  <span className="whitespace-nowrap">{item.label}</span>
                </button>
              );
            })}
          </nav>

          {/* Right Header Tools: Weather Pill, Lang, Notifications, Auth */}
          <div className="flex items-center gap-1.5 sm:gap-2.5 shrink-0 ml-auto">
            {/* Live Weather Quick Badge */}
            {weather && (
              <div
                onClick={() => setActiveTab('weather')}
                className="hidden lg:flex items-center gap-2 px-3 py-1.5 bg-emerald-50 rounded-full border border-emerald-100 text-xs text-slate-700 cursor-pointer hover:border-emerald-300 transition-colors shrink-0"
                title="Click for full weather & risk forecast"
              >
                <CloudSun className="w-4 h-4 text-emerald-600 shrink-0" />
                <div className="text-[11px] leading-tight font-medium whitespace-nowrap">
                  <span className="font-bold text-slate-800">{weather.temperature}°C</span>
                  <span className="text-slate-500 ml-1">({weather.humidity}%)</span>
                </div>
                <div className={`px-1.5 py-0.5 rounded-full text-[9px] font-bold uppercase shrink-0 ${
                  weather.diseaseRisk === 'High' ? 'bg-red-500 text-white' : 'bg-emerald-600 text-white'
                }`}>
                  Risk: {weather.diseaseRisk}
                </div>
              </div>
            )}

            {/* Language Dropdown */}
            <div className="relative shrink-0">
              <div className="flex items-center gap-1 bg-slate-50 border border-emerald-100 rounded-xl px-2.5 py-1.5 text-xs text-slate-700">
                <Globe className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                <select
                  value={currentLanguage}
                  onChange={(e) => setLanguage(e.target.value)}
                  className="bg-transparent text-slate-800 text-xs font-medium focus:outline-none cursor-pointer"
                >
                  {languages.map((lang) => (
                    <option key={lang} value={lang} className="bg-white text-slate-800">
                      {lang}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* Notification Bell */}
            <button
              onClick={onOpenNotifications}
              className="relative p-2 rounded-xl bg-slate-50 hover:bg-emerald-50 text-slate-600 hover:text-emerald-700 transition-colors border border-emerald-100 shrink-0"
              aria-label="Notifications"
            >
              <Bell className="w-4 h-4" />
              {unreadNotificationsCount > 0 && (
                <span className="absolute -top-1 -right-1 w-4 h-4 bg-red-500 text-white text-[10px] font-extrabold rounded-full flex items-center justify-center animate-pulse">
                  {unreadNotificationsCount}
                </span>
              )}
            </button>

            {/* User Profile / Auth Button */}
            {user && user.email ? (
              <div className="relative shrink-0">
                <button
                  onClick={() => setShowProfileMenu(!showProfileMenu)}
                  className="flex items-center gap-2 p-1 px-2 rounded-xl bg-slate-50 border border-emerald-100 hover:border-emerald-300 transition-colors"
                >
                  <div className="w-7 h-7 rounded-lg bg-emerald-600 text-white font-bold flex items-center justify-center text-xs shadow-sm shrink-0">
                    {user.displayName ? user.displayName.charAt(0).toUpperCase() : 'F'}
                  </div>
                  <span className="text-xs font-semibold text-slate-700 max-w-[100px] truncate hidden sm:inline-block">
                    {user.displayName || 'Farmer'}
                  </span>
                </button>

                {/* Profile Popup */}
                {showProfileMenu && (
                  <div className="absolute right-0 mt-2 w-72 bg-white border border-emerald-100 rounded-2xl shadow-xl p-3.5 text-xs z-50 animate-in fade-in slide-in-from-top-2">
                    <div className="pb-2.5 mb-2.5 border-b border-emerald-50">
                      <div className="flex items-center justify-between">
                        <p className="font-bold text-slate-900 text-sm truncate">{user.displayName || 'Farmer'}</p>
                        <span className="px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800 font-extrabold text-[10px]">
                          {user.farmerType || 'Farmer'}
                        </span>
                      </div>
                      <p className="text-[11px] text-slate-500 truncate">{user.email}</p>
                    </div>

                    {/* Farm & Land Card Quick View */}
                    <div className="mb-2.5 p-2.5 rounded-xl bg-slate-50 border border-slate-100 space-y-1.5">
                      <div className="flex items-center justify-between text-slate-700">
                        <span className="flex items-center gap-1.5 text-[11px] font-bold text-slate-800 truncate">
                          <Building2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                          <span className="truncate">{user.farmName || 'Green Field Farm'}</span>
                        </span>
                        <span className="flex items-center gap-1 text-[10px] font-extrabold text-emerald-700 bg-emerald-50 border border-emerald-200 px-1.5 py-0.5 rounded-md shrink-0">
                          <Maximize2 className="w-3 h-3 text-emerald-600" />
                          <span>{user.farmSizeAcres ?? 5.0} Acres</span>
                        </span>
                      </div>

                      {user.soilType && (
                        <p className="text-[10px] text-slate-500 flex items-center justify-between">
                          <span>Soil & Irrigation:</span>
                          <span className="font-semibold text-slate-700 truncate max-w-[130px]">
                            {user.soilType}
                          </span>
                        </p>
                      )}

                      {user.locationName && (
                        <div className="flex items-center gap-1 text-[10px] text-slate-600 pt-0.5 border-t border-slate-200/60">
                          <MapPin className="w-3 h-3 text-emerald-600 shrink-0" />
                          <span className="truncate">{user.locationName}</span>
                        </div>
                      )}
                    </div>

                    {/* Manage Farm Profile Button */}
                    {onOpenProfileModal && (
                      <button
                        onClick={() => {
                          setShowProfileMenu(false);
                          onOpenProfileModal();
                        }}
                        className="w-full text-left px-2.5 py-2 rounded-xl bg-emerald-50 hover:bg-emerald-100 text-emerald-900 font-bold flex items-center justify-between transition-colors mb-1.5 border border-emerald-200/60"
                      >
                        <span className="flex items-center gap-2">
                          <Settings className="w-3.5 h-3.5 text-emerald-700" />
                          <span>Edit Farm & Acres Profile</span>
                        </span>
                        <span className="text-[10px] text-emerald-700 font-extrabold">→</span>
                      </button>
                    )}

                    <button
                      onClick={() => {
                        setShowProfileMenu(false);
                        setActiveTab('history');
                      }}
                      className="w-full text-left px-2.5 py-2 rounded-xl text-slate-700 hover:bg-slate-50 hover:text-emerald-800 flex items-center gap-2 transition-colors mb-1 font-medium"
                    >
                      <History className="w-3.5 h-3.5 text-emerald-600" />
                      <span>My Farm Scan History</span>
                    </button>
                    <button
                      onClick={() => {
                        setShowProfileMenu(false);
                        onOpenAuth();
                      }}
                      className="w-full text-left px-2.5 py-2 rounded-xl text-emerald-700 hover:bg-emerald-50 flex items-center gap-2 transition-colors mb-1 font-medium"
                    >
                      <UserIcon className="w-3.5 h-3.5 text-emerald-600" />
                      <span>Switch / Sign In Account</span>
                    </button>
                    <button
                      onClick={() => {
                        setShowProfileMenu(false);
                        onSignOut();
                      }}
                      className="w-full text-left px-2.5 py-2 rounded-xl text-red-600 hover:bg-red-50 flex items-center gap-2 transition-colors font-medium"
                    >
                      <LogOut className="w-3.5 h-3.5 text-red-500" />
                      <span>Sign Out</span>
                    </button>
                  </div>
                )}
              </div>
            ) : (
              <button
                onClick={onOpenAuth}
                className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold shadow-sm transition-all shrink-0 cursor-pointer"
              >
                <UserIcon className="w-4 h-4 shrink-0" />
                <span className="whitespace-nowrap">{t.loginBtn}</span>
              </button>
            )}
          </div>
        </div>

        {/* Sub-Navigation Bar (for screens under 2xl) */}
        <div className="2xl:hidden flex items-center justify-start sm:justify-center py-2 border-t border-emerald-50 overflow-x-auto gap-1 sm:gap-2">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold whitespace-nowrap transition-all shrink-0 ${
                  isActive
                    ? 'bg-emerald-600 text-white shadow-sm font-bold'
                    : 'text-slate-600 hover:text-emerald-700 hover:bg-emerald-50 bg-slate-50/80 border border-slate-100'
                }`}
              >
                <Icon className="w-3.5 h-3.5 shrink-0" />
                <span>{item.label}</span>
              </button>
            );
          })}
        </div>
      </div>
    </header>
  );
};
