import React, { useState } from 'react';
import {
  BookOpen,
  Search,
  Filter,
  Bug,
  Droplets,
  Leaf,
  Shield,
  ChevronRight,
  Sprout,
  Loader2
} from 'lucide-react';
import { DISEASE_DATABASE, POPULAR_CROPS } from '../data/diseases';
import { DiseaseDatabaseItem } from '../types';
import {
  TRANSLATIONS,
  translateCropName,
  translateCategory,
  translateDiseaseName,
  translateText
} from '../data/translations';

interface DiseaseDatabaseProps {
  currentLanguage?: string;
}

// Optimized Image Loader Component with Skeleton & Error Fallback
const OptimizedDiseaseImage: React.FC<{
  src: string;
  alt: string;
  className?: string;
  cropName?: string;
}> = ({ src, alt, className = 'w-full h-full object-cover', cropName }) => {
  const [isLoaded, setIsLoaded] = useState(false);
  const [isError, setIsError] = useState(false);

  return (
    <div className="relative w-full h-full bg-emerald-950 overflow-hidden flex items-center justify-center">
      {/* Shimmer / Skeleton Loader */}
      {!isLoaded && !isError && (
        <div className="absolute inset-0 bg-slate-800 animate-pulse flex flex-col items-center justify-center gap-2 text-emerald-400/50">
          <Loader2 className="w-6 h-6 animate-spin text-emerald-500" />
          <span className="text-[10px] font-semibold tracking-wider uppercase text-emerald-400/70">
            Loading Disease Specimen...
          </span>
        </div>
      )}

      {/* Error Fallback */}
      {isError ? (
        <div className="w-full h-full bg-gradient-to-br from-emerald-900 to-teal-950 flex flex-col items-center justify-center p-4 text-center">
          <div className="w-12 h-12 rounded-2xl bg-emerald-800/60 flex items-center justify-center text-emerald-300 mb-2 border border-emerald-700/50">
            <Sprout className="w-6 h-6" />
          </div>
          <p className="text-xs font-bold text-white">{cropName || 'Crop Disease'}</p>
          <span className="text-[10px] text-emerald-300/80 mt-0.5">Field Pathology Specimen</span>
        </div>
      ) : (
        <img
          src={src}
          alt={alt}
          loading="lazy"
          decoding="async"
          onLoad={() => setIsLoaded(true)}
          onError={() => setIsError(true)}
          className={`${className} transition-opacity duration-300 ${
            isLoaded ? 'opacity-100' : 'opacity-0'
          }`}
          referrerPolicy="no-referrer"
        />
      )}
    </div>
  );
};

export const DiseaseDatabase: React.FC<DiseaseDatabaseProps> = ({
  currentLanguage = 'English'
}) => {
  const t = TRANSLATIONS[currentLanguage] || TRANSLATIONS.English;
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCrop, setSelectedCrop] = useState<string>('All');
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [activeItem, setActiveItem] = useState<DiseaseDatabaseItem | null>(null);

  const categories = ['All', 'Fungal', 'Bacterial', 'Viral', 'Pest Damage'];

  const filteredDiseases = DISEASE_DATABASE.filter((item) => {
    const translatedName = translateDiseaseName(item.diseaseName, currentLanguage);
    const translatedCrop = translateCropName(item.crop, currentLanguage);

    const matchesSearch =
      item.diseaseName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      translatedName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.crop.toLowerCase().includes(searchTerm.toLowerCase()) ||
      translatedCrop.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.scientificName.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesCrop = selectedCrop === 'All' || item.crop.toLowerCase().includes(selectedCrop.toLowerCase());
    const matchesCategory = selectedCategory === 'All' || item.category === selectedCategory;

    return matchesSearch && matchesCrop && matchesCategory;
  });

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 space-y-6">
      {/* Header Banner */}
      <div className="bg-gradient-to-r from-emerald-900 via-emerald-850 to-green-950 rounded-3xl p-6 sm:p-8 text-white shadow-xl flex flex-col md:flex-row items-start md:items-center justify-between gap-6 border border-emerald-700/60">
        <div>
          <div className="flex items-center gap-2 mb-2">
            <span className="px-3 py-1 rounded-full bg-emerald-400/20 text-emerald-300 text-xs font-bold border border-emerald-500/30 flex items-center gap-1">
              <BookOpen className="w-3.5 h-3.5 text-emerald-400" />
              <span>{t.navDatabase}</span>
            </span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-white">
            {t.databaseTitle}
          </h1>
          <p className="text-xs text-emerald-200 mt-1 max-w-xl">
            {t.databaseSubtitle}
          </p>
        </div>

        <div className="px-4 py-3 bg-emerald-950/80 rounded-2xl border border-emerald-700 text-center min-w-[140px]">
          <p className="text-[10px] font-bold text-emerald-300 uppercase tracking-wider">{t.indexedPathogens}</p>
          <p className="text-2xl font-black text-white">{DISEASE_DATABASE.length}</p>
        </div>
      </div>

      {/* Search & Filter Controls */}
      <div className="bg-white p-4 rounded-2xl border border-emerald-100 shadow-sm flex flex-col sm:flex-row items-center gap-3 justify-between">
        <div className="relative w-full sm:w-80">
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder={t.searchDiseasePlaceholder}
            className="w-full py-2 pl-9 pr-3 text-xs bg-emerald-50/50 border border-emerald-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500 text-emerald-950 font-medium"
          />
          <Search className="w-4 h-4 text-emerald-600 absolute left-3 top-2.5" />
        </div>

        <div className="flex flex-wrap items-center gap-2 w-full sm:w-auto">
          {/* Dynamic Crop Dropdown */}
          <div className="flex items-center gap-1 bg-emerald-50 border border-emerald-200 rounded-xl px-2.5 py-1.5 text-xs text-emerald-900">
            <Filter className="w-3.5 h-3.5 text-emerald-600" />
            <select
              value={selectedCrop}
              onChange={(e) => setSelectedCrop(e.target.value)}
              className="bg-transparent font-medium focus:outline-none cursor-pointer"
            >
              <option value="All">{t.allCrops}</option>
              {POPULAR_CROPS.map((crop) => (
                <option key={crop} value={crop}>
                  {translateCropName(crop, currentLanguage)}
                </option>
              ))}
            </select>
          </div>

          {/* Category Dropdown */}
          <div className="flex items-center gap-1 bg-emerald-50 border border-emerald-200 rounded-xl px-2.5 py-1.5 text-xs text-emerald-900">
            <select
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              className="bg-transparent font-medium focus:outline-none cursor-pointer"
            >
              <option value="All">{t.allPathogens}</option>
              {categories.filter((c) => c !== 'All').map((c) => (
                <option key={c} value={c}>
                  {translateCategory(c, currentLanguage)}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* Diseases Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredDiseases.map((item) => (
          <div
            key={item.id}
            onClick={() => setActiveItem(item)}
            className="bg-white rounded-2xl border border-emerald-100 shadow-md hover:shadow-xl transition-all overflow-hidden flex flex-col justify-between cursor-pointer group"
          >
            <div>
              <div className="relative h-48 bg-emerald-950 overflow-hidden">
                <OptimizedDiseaseImage
                  src={item.imageUrl}
                  alt={translateDiseaseName(item.diseaseName, currentLanguage)}
                  cropName={item.crop}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent pointer-events-none" />
                
                <div className="absolute top-3 left-3 z-10">
                  <span className="px-2.5 py-1 rounded-lg bg-emerald-950/80 backdrop-blur-md text-emerald-200 text-[11px] font-bold">
                    {translateCropName(item.crop, currentLanguage)}
                  </span>
                </div>
                
                <div className="absolute top-3 right-3 z-10">
                  <span className="px-2.5 py-1 rounded-lg bg-emerald-600 text-white text-[10px] font-extrabold uppercase tracking-wider shadow-sm">
                    {translateCategory(item.category, currentLanguage)}
                  </span>
                </div>

                <div className="absolute bottom-3 left-3 right-3 text-white z-10 pointer-events-none">
                  <p className="text-[11px] italic text-emerald-300">{item.scientificName}</p>
                  <h3 className="text-base font-extrabold text-white truncate">
                    {translateDiseaseName(item.diseaseName, currentLanguage)}
                  </h3>
                </div>
              </div>

              <div className="p-4 space-y-3">
                <div className="space-y-1">
                  <p className="text-[11px] font-bold text-emerald-950">{t.primarySymptom}:</p>
                  <p className="text-xs text-emerald-800 line-clamp-2">
                    {translateText(item.symptoms[0], currentLanguage)}
                  </p>
                </div>
              </div>
            </div>

            <div className="p-4 border-t border-emerald-100 bg-emerald-50/40 flex items-center justify-between text-xs font-bold text-emerald-800 group-hover:text-emerald-950">
              <span>{t.viewDetails}</span>
              <ChevronRight className="w-4 h-4 text-emerald-600 group-hover:translate-x-1 transition-transform" />
            </div>
          </div>
        ))}
      </div>

      {filteredDiseases.length === 0 && (
        <div className="bg-white rounded-3xl p-12 text-center border border-emerald-100 space-y-3">
          <div className="w-12 h-12 rounded-2xl bg-emerald-100 text-emerald-700 flex items-center justify-center mx-auto">
            <BookOpen className="w-6 h-6" />
          </div>
          <h3 className="text-base font-extrabold text-slate-800">
            {currentLanguage === 'Tamil' ? 'நோய்கள் எதுவும் கிடைக்கவில்லை' : 'No Diseases Found'}
          </h3>
          <p className="text-xs text-slate-500 max-w-sm mx-auto">
            {currentLanguage === 'Tamil' ? 'வேறு பயிர் பெயர் அல்லது நோய் முக்கிய வார்த்தையை தேட முயற்சிக்கவும்.' : 'Try searching with a different crop name or disease keyword.'}
          </p>
        </div>
      )}

      {/* Disease Detail Modal */}
      {activeItem && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-emerald-950/80 backdrop-blur-md animate-in fade-in">
          <div className="bg-white rounded-3xl max-w-2xl w-full max-h-[85vh] overflow-y-auto p-6 sm:p-8 shadow-2xl border border-emerald-200 space-y-6 relative">
            <button
              onClick={() => setActiveItem(null)}
              className="absolute top-4 right-4 p-2 rounded-full bg-emerald-100 text-emerald-800 hover:bg-emerald-200 transition-colors font-bold text-xs z-20"
            >
              ✕ {t.closeBtn}
            </button>

            {/* Modal Image Banner */}
            <div className="relative h-56 rounded-2xl overflow-hidden border border-emerald-100">
              <OptimizedDiseaseImage
                src={activeItem.imageUrl}
                alt={translateDiseaseName(activeItem.diseaseName, currentLanguage)}
                cropName={activeItem.crop}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent pointer-events-none" />
              <div className="absolute bottom-4 left-4 right-4 text-white z-10 pointer-events-none">
                <span className="px-2.5 py-0.5 rounded-md bg-emerald-600 text-white text-[10px] font-extrabold uppercase tracking-wider mr-2">
                  {translateCategory(activeItem.category, currentLanguage)}
                </span>
                <span className="text-xs font-semibold text-emerald-200">
                  {translateCropName(activeItem.crop, currentLanguage)}
                </span>
                <h3 className="text-xl font-extrabold text-white mt-1">
                  {translateDiseaseName(activeItem.diseaseName, currentLanguage)}
                </h3>
              </div>
            </div>

            <div className="space-y-1">
              <p className="text-xs italic text-emerald-700 font-medium">
                {currentLanguage === 'Tamil' ? 'அறிவியல் பெயர்:' : 'Scientific Name:'} <span className="font-semibold">{activeItem.scientificName}</span>
              </p>
            </div>

            <div className="space-y-4 text-xs text-emerald-950">
              <div className="bg-emerald-50 p-4 rounded-2xl border border-emerald-100 space-y-2">
                <h4 className="font-bold text-emerald-900 flex items-center gap-1.5">
                  <Bug className="w-4 h-4 text-emerald-700" />
                  <span>{t.symptoms}:</span>
                </h4>
                <ul className="list-disc pl-4 space-y-1">
                  {(activeItem.symptoms || []).map((s, i) => (
                    <li key={i}>{translateText(s, currentLanguage)}</li>
                  ))}
                </ul>
              </div>

              <div className="bg-amber-50 p-4 rounded-2xl border border-amber-100 space-y-2">
                <h4 className="font-bold text-amber-950 flex items-center gap-1.5">
                  <Droplets className="w-4 h-4 text-amber-700" />
                  <span>{t.chemicalRemedies}:</span>
                </h4>
                <ul className="list-disc pl-4 space-y-1">
                  {(activeItem.chemicalTreatments || []).map((ct, i) => (
                    <li key={i}>{translateText(ct, currentLanguage)}</li>
                  ))}
                </ul>
              </div>

              <div className="bg-green-50 p-4 rounded-2xl border border-green-100 space-y-2">
                <h4 className="font-bold text-green-950 flex items-center gap-1.5">
                  <Leaf className="w-4 h-4 text-green-700" />
                  <span>{t.organicRemedies}:</span>
                </h4>
                <ul className="list-disc pl-4 space-y-1">
                  {(activeItem.organicTreatments || []).map((ot, i) => (
                    <li key={i}>{translateText(ot, currentLanguage)}</li>
                  ))}
                </ul>
              </div>

              {activeItem.prevention && activeItem.prevention.length > 0 && (
                <div className="bg-blue-50 p-4 rounded-2xl border border-blue-100 space-y-2">
                  <h4 className="font-bold text-blue-950 flex items-center gap-1.5">
                    <Shield className="w-4 h-4 text-blue-700" />
                    <span>{t.preventiveCare || 'Preventive Guidelines'}:</span>
                  </h4>
                  <ul className="list-disc pl-4 space-y-1">
                    {activeItem.prevention.map((prev, i) => (
                      <li key={i}>{translateText(prev, currentLanguage)}</li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
