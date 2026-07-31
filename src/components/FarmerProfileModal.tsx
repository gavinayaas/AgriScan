import React, { useState } from 'react';
import {
  X,
  User,
  Building2,
  Maximize2,
  Droplets,
  Layers,
  MapPin,
  Sprout,
  Save,
  CheckCircle2,
  ShieldCheck,
  Tag,
  RefreshCw
} from 'lucide-react';
import { doc, setDoc } from 'firebase/firestore';
import { db } from '../firebase';
import { UserProfile } from '../types';
import { detectCurrentLocation } from '../utils/locationHelper';

interface FarmerProfileModalProps {
  isOpen: boolean;
  onClose: () => void;
  user: UserProfile | null;
  onSaveProfile: (updated: UserProfile) => void;
  scansCount?: number;
}

const AVAILABLE_CROPS = [
  'Tomato',
  'Rice (Paddy)',
  'Potato',
  'Wheat',
  'Maize (Corn)',
  'Cotton',
  'Sugarcane',
  'Banana',
  'Chilly',
  'Groundnut',
  'Onion',
  'Turmeric'
];

const SOIL_TYPES = [
  'Black Cotton Soil',
  'Red Loamy Soil',
  'Alluvial Soil',
  'Sandy Loam Soil',
  'Clay Loam Soil',
  'Laterite Soil'
];

const IRRIGATION_TYPES = [
  'Drip Irrigation System',
  'Canal / Borewell Surface Irrigation',
  'Sprinkler Irrigation System',
  'Rainfed Farming'
];

const FARMER_TYPES = [
  'Organic Farmer',
  'Commercial Crop Grower',
  'Smallholder / Family Farmer',
  'Agri-Entrepreneur'
];

export const FarmerProfileModal: React.FC<FarmerProfileModalProps> = ({
  isOpen,
  onClose,
  user,
  onSaveProfile,
  scansCount = 0
}) => {
  if (!isOpen || !user) return null;

  const [displayName, setDisplayName] = useState(user.displayName || '');
  const [farmName, setFarmName] = useState(user.farmName || 'Green Field Farm');
  const [farmSizeAcres, setFarmSizeAcres] = useState<string>(
    user.farmSizeAcres ? String(user.farmSizeAcres) : '5.0'
  );
  const [soilType, setSoilType] = useState(user.soilType || SOIL_TYPES[0]);
  const [irrigationType, setIrrigationType] = useState(
    user.irrigationType || IRRIGATION_TYPES[0]
  );
  const [farmerType, setFarmerType] = useState(user.farmerType || FARMER_TYPES[0]);
  const [locationName, setLocationName] = useState(
    user.locationName || 'Central Farming District'
  );
  const [selectedCrops, setSelectedCrops] = useState<string[]>(
    user.primaryCrops && user.primaryCrops.length > 0
      ? user.primaryCrops
      : ['Tomato', 'Rice (Paddy)']
  );

  const [saving, setSaving] = useState(false);
  const [successMsg, setSuccessMsg] = useState('');
  const [detectingGps, setDetectingGps] = useState(false);

  const handleAutoLocate = async () => {
    setDetectingGps(true);
    try {
      const loc = await detectCurrentLocation();
      setLocationName(loc.city);
    } catch (err) {
      console.warn('Profile GPS locate error:', err);
    } finally {
      setDetectingGps(false);
    }
  };

  const toggleCrop = (crop: string) => {
    setSelectedCrops((prev) =>
      prev.includes(crop) ? prev.filter((c) => c !== crop) : [...prev, crop]
    );
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setSuccessMsg('');

    const sizeNum = parseFloat(farmSizeAcres) || 0;

    const updated: UserProfile = {
      ...user,
      displayName,
      farmName,
      farmSizeAcres: sizeNum,
      soilType,
      irrigationType,
      farmerType,
      locationName,
      primaryCrops: selectedCrops
    };

    try {
      if (user.uid) {
        // Save to Firestore users collection
        const userRef = doc(db, 'users', user.uid);
        await setDoc(
          userRef,
          {
            displayName,
            farmName,
            farmSizeAcres: sizeNum,
            soilType,
            irrigationType,
            farmerType,
            locationName,
            primaryCrops: selectedCrops,
            updatedAt: new Date().toISOString()
          },
          { merge: true }
        );
      }

      // Save locally
      localStorage.setItem('agri_user_profile', JSON.stringify(updated));
      onSaveProfile(updated);
      setSuccessMsg('Farm details saved successfully!');
      setTimeout(() => {
        setSuccessMsg('');
        onClose();
      }, 1200);
    } catch (err: any) {
      console.error('Error saving profile:', err);
      // Fallback save locally even if firebase errors
      localStorage.setItem('agri_user_profile', JSON.stringify(updated));
      onSaveProfile(updated);
      setSuccessMsg('Details saved locally.');
      setTimeout(() => {
        setSuccessMsg('');
        onClose();
      }, 1200);
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-in fade-in">
      <div className="relative w-full max-w-2xl bg-white rounded-3xl shadow-2xl border border-emerald-100 overflow-hidden flex flex-col max-h-[90vh]">
        {/* Header */}
        <div className="p-5 sm:p-6 bg-gradient-to-r from-emerald-800 to-teal-900 text-white flex items-center justify-between shrink-0">
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-2xl bg-white/10 backdrop-blur-md flex items-center justify-center text-emerald-300 border border-white/10">
              <Sprout className="w-6 h-6" />
            </div>
            <div>
              <h2 className="text-xl font-bold tracking-tight">Farmer & Land Profile</h2>
              <p className="text-xs text-emerald-200">
                Manage your agricultural land details, acres, soil type & crops
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-xl bg-white/10 hover:bg-white/20 text-white transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Form Body */}
        <form onSubmit={handleSave} className="flex-1 overflow-y-auto p-5 sm:p-6 space-y-6">
          {/* Top Quick Stats Banner */}
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 p-4 bg-emerald-50/60 border border-emerald-100 rounded-2xl">
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-xl bg-emerald-600 text-white flex items-center justify-center shrink-0">
                <Maximize2 className="w-4 h-4" />
              </div>
              <div>
                <p className="text-[10px] uppercase font-bold text-slate-500">Total Farm Size</p>
                <p className="text-sm font-bold text-slate-800">{farmSizeAcres || '0'} Acres</p>
              </div>
            </div>

            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-xl bg-teal-600 text-white flex items-center justify-center shrink-0">
                <Building2 className="w-4 h-4" />
              </div>
              <div>
                <p className="text-[10px] uppercase font-bold text-slate-500">Farm Title</p>
                <p className="text-sm font-bold text-slate-800 truncate">{farmName || 'My Farm'}</p>
              </div>
            </div>

            <div className="col-span-2 sm:col-span-1 flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-xl bg-emerald-700 text-white flex items-center justify-center shrink-0">
                <ShieldCheck className="w-4 h-4" />
              </div>
              <div>
                <p className="text-[10px] uppercase font-bold text-slate-500">Scans Performed</p>
                <p className="text-sm font-bold text-slate-800">{scansCount} Crop Scans</p>
              </div>
            </div>
          </div>

          {successMsg && (
            <div className="p-3.5 rounded-2xl bg-emerald-100 border border-emerald-200 text-emerald-900 text-xs font-bold flex items-center gap-2 animate-in fade-in">
              <CheckCircle2 className="w-4 h-4 text-emerald-700 shrink-0" />
              <span>{successMsg}</span>
            </div>
          )}

          {/* Section 1: Farmer & Personal Info */}
          <div className="space-y-4">
            <h3 className="text-xs font-bold uppercase tracking-wider text-emerald-800 flex items-center gap-1.5 pb-1 border-b border-slate-100">
              <User className="w-4 h-4 text-emerald-600" />
              Farmer Information
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Farmer Full Name
                </label>
                <input
                  type="text"
                  required
                  value={displayName}
                  onChange={(e) => setDisplayName(e.target.value)}
                  placeholder="e.g. Rajesh Kumar"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs text-slate-800 focus:outline-none focus:ring-2 focus:ring-emerald-500 bg-slate-50/50"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Email Address
                </label>
                <input
                  type="email"
                  disabled
                  value={user.email || 'Guest Farmer'}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs text-slate-500 bg-slate-100 cursor-not-allowed"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Farmer Role / Type
                </label>
                <select
                  value={farmerType}
                  onChange={(e) => setFarmerType(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs text-slate-800 focus:outline-none focus:ring-2 focus:ring-emerald-500 bg-slate-50/50"
                >
                  {FARMER_TYPES.map((t) => (
                    <option key={t} value={t}>
                      {t}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Farm Location / District
                </label>
                <div className="relative">
                  <MapPin className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
                  <input
                    type="text"
                    value={locationName}
                    onChange={(e) => setLocationName(e.target.value)}
                    placeholder="e.g. Coimbatore, Tamil Nadu"
                    className="w-full pl-9 pr-3.5 py-2.5 rounded-xl border border-slate-200 text-xs text-slate-800 focus:outline-none focus:ring-2 focus:ring-emerald-500 bg-slate-50/50"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Section 2: Farm & Acreage Details */}
          <div className="space-y-4">
            <h3 className="text-xs font-bold uppercase tracking-wider text-emerald-800 flex items-center gap-1.5 pb-1 border-b border-slate-100">
              <Building2 className="w-4 h-4 text-emerald-600" />
              Land & Acreage Specifications
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Farm / Estate Title
                </label>
                <input
                  type="text"
                  value={farmName}
                  onChange={(e) => setFarmName(e.target.value)}
                  placeholder="e.g. Sri Lakshmi Agro Organics"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs text-slate-800 focus:outline-none focus:ring-2 focus:ring-emerald-500 bg-slate-50/50"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Land Size (in Acres)
                </label>
                <div className="relative">
                  <Maximize2 className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
                  <input
                    type="number"
                    step="0.1"
                    min="0.1"
                    max="10000"
                    value={farmSizeAcres}
                    onChange={(e) => setFarmSizeAcres(e.target.value)}
                    placeholder="e.g. 12.5"
                    className="w-full pl-9 pr-14 py-2.5 rounded-xl border border-slate-200 text-xs text-slate-800 focus:outline-none focus:ring-2 focus:ring-emerald-500 bg-slate-50/50"
                  />
                  <span className="absolute right-3 top-2.5 text-xs font-bold text-slate-400">
                    Acres
                  </span>
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Soil Type
                </label>
                <div className="relative">
                  <Layers className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
                  <select
                    value={soilType}
                    onChange={(e) => setSoilType(e.target.value)}
                    className="w-full pl-9 pr-3.5 py-2.5 rounded-xl border border-slate-200 text-xs text-slate-800 focus:outline-none focus:ring-2 focus:ring-emerald-500 bg-slate-50/50"
                  >
                    {SOIL_TYPES.map((st) => (
                      <option key={st} value={st}>
                        {st}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Irrigation Method
                </label>
                <div className="relative">
                  <Droplets className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
                  <select
                    value={irrigationType}
                    onChange={(e) => setIrrigationType(e.target.value)}
                    className="w-full pl-9 pr-3.5 py-2.5 rounded-xl border border-slate-200 text-xs text-slate-800 focus:outline-none focus:ring-2 focus:ring-emerald-500 bg-slate-50/50"
                  >
                    {IRRIGATION_TYPES.map((it) => (
                      <option key={it} value={it}>
                        {it}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
            </div>
          </div>

          {/* Section 3: Primary Cultivated Crops */}
          <div className="space-y-2">
            <h3 className="text-xs font-bold uppercase tracking-wider text-emerald-800 flex items-center gap-1.5 pb-1 border-b border-slate-100">
              <Tag className="w-4 h-4 text-emerald-600" />
              Primary Cultivated Crops
            </h3>
            <p className="text-[11px] text-slate-500">
              Select all crops cultivated on your farm to customize AI disease alerts and recommendations.
            </p>

            <div className="flex flex-wrap gap-2 pt-1">
              {AVAILABLE_CROPS.map((crop) => {
                const isSel = selectedCrops.includes(crop);
                return (
                  <button
                    key={crop}
                    type="button"
                    onClick={() => toggleCrop(crop)}
                    className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition-all border ${
                      isSel
                        ? 'bg-emerald-600 text-white border-emerald-700 shadow-sm'
                        : 'bg-slate-50 text-slate-700 border-slate-200 hover:border-emerald-300'
                    }`}
                  >
                    {isSel ? '✓ ' : '+ '}
                    {crop}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Submit Footer Button */}
          <div className="pt-4 border-t border-slate-100 flex items-center justify-end gap-3">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2.5 rounded-xl border border-slate-200 text-slate-600 hover:bg-slate-50 text-xs font-semibold transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={saving}
              className="flex items-center gap-2 px-6 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold shadow-md hover:shadow-lg transition-all disabled:opacity-50"
            >
              <Save className="w-4 h-4" />
              <span>{saving ? 'Saving...' : 'Save Farm Profile'}</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
