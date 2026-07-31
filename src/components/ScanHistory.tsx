import React, { useState } from 'react';
import {
  History,
  Calendar,
  Search,
  Download,
  Trash2,
  ExternalLink,
  Filter,
  CheckCircle,
  AlertTriangle,
  Bug,
  Leaf,
  MapPin,
  Sparkles,
  Loader2
} from 'lucide-react';
import { ScanReport } from '../types';
import { TRANSLATIONS, localizeScanReport, translateCropName } from '../data/translations';
import { exportScanReportPDF } from '../utils/pdfExporter';
import { POPULAR_CROPS } from '../data/diseases';

interface ScanHistoryProps {
  scans: ScanReport[];
  onDeleteScan?: (id?: string) => void;
  currentLanguage: string;
  onSelectScanForView: (scan: ScanReport) => void;
}

export const ScanHistory: React.FC<ScanHistoryProps> = ({
  scans,
  onDeleteScan,
  currentLanguage,
  onSelectScanForView
}) => {
  const t = TRANSLATIONS[currentLanguage] || TRANSLATIONS.English;

  const [searchTerm, setSearchTerm] = useState('');
  const [filterCrop, setFilterCrop] = useState<string>('All');
  const [filterSeverity, setFilterSeverity] = useState<string>('All');
  const [downloadingId, setDownloadingId] = useState<string | null>(null);

  const safeScans = Array.isArray(scans) ? scans : [];

  // Localize every scan item based on the currentLanguage state
  const localizedScans = safeScans.map((s) => ({
    rawScan: s,
    locScan: localizeScanReport(s, currentLanguage)
  }));

  const filteredScans = localizedScans.filter(({ locScan }) => {
    if (!locScan) return false;
    const cropName = locScan.cropName || '';
    const diseaseName = locScan.diseaseName || '';
    const summary = locScan.summary || '';

    const matchesSearch =
      cropName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      diseaseName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      summary.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesCrop =
      filterCrop === 'All' ||
      cropName.toLowerCase().includes(filterCrop.toLowerCase()) ||
      translateCropName(filterCrop, currentLanguage).toLowerCase().includes(cropName.toLowerCase());

    const matchesSeverity = filterSeverity === 'All' || locScan.severity === filterSeverity;

    return matchesSearch && matchesCrop && matchesSeverity;
  });

  const handlePdfDownload = async (scan: ScanReport, idStr: string) => {
    try {
      setDownloadingId(idStr);
      await exportScanReportPDF(scan, currentLanguage);
    } catch (e) {
      console.error('PDF export failed:', e);
    } finally {
      setDownloadingId(null);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 space-y-6">
      {/* Header Banner */}
      <div className="bg-white rounded-3xl p-6 sm:p-8 text-slate-800 shadow-sm flex flex-col md:flex-row items-start md:items-center justify-between gap-6 border border-emerald-50">
        <div>
          <div className="flex items-center gap-2 mb-2">
            <span className="px-3 py-1 rounded-full bg-emerald-50 text-emerald-700 text-xs font-bold border border-emerald-100 flex items-center gap-1">
              <History className="w-3.5 h-3.5 text-emerald-600" />
              <span>{t.navHistory}</span>
            </span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-800">
            {t.historyTitle}
          </h1>
          <p className="text-xs text-slate-500 mt-1 max-w-xl">
            {t.historySubtitle}
          </p>
        </div>

        <div className="px-4 py-3 bg-slate-50 rounded-2xl border border-emerald-100 text-center min-w-[140px]">
          <p className="text-[10px] font-bold text-emerald-700 uppercase tracking-wider">{t.totalScans}</p>
          <p className="text-2xl font-black text-slate-800">{scans.length}</p>
        </div>
      </div>

      {/* Filter Controls Bar */}
      <div className="bg-white p-4 rounded-2xl border border-emerald-50 shadow-sm flex flex-col sm:flex-row items-center gap-3 justify-between">
        <div className="relative w-full sm:w-72">
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder={t.searchScanPlaceholder}
            className="w-full py-2 pl-9 pr-3 text-xs bg-slate-50 border border-emerald-100 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500 text-slate-800 font-medium"
          />
          <Search className="w-4 h-4 text-emerald-600 absolute left-3 top-2.5" />
        </div>

        <div className="flex items-center gap-2 w-full sm:w-auto">
          {/* Crop Filter */}
          <div className="flex items-center gap-1 bg-slate-50 border border-emerald-100 rounded-xl px-2.5 py-1.5 text-xs text-slate-700">
            <Filter className="w-3.5 h-3.5 text-emerald-600" />
            <select
              value={filterCrop}
              onChange={(e) => setFilterCrop(e.target.value)}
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

          {/* Severity Filter */}
          <div className="flex items-center gap-1 bg-slate-50 border border-emerald-100 rounded-xl px-2.5 py-1.5 text-xs text-slate-700">
            <select
              value={filterSeverity}
              onChange={(e) => setFilterSeverity(e.target.value)}
              className="bg-transparent font-medium focus:outline-none cursor-pointer"
            >
              <option value="All">{t.allSeverities}</option>
              <option value="Healthy">{t.healthyCrop}</option>
              <option value="Low">Low</option>
              <option value="Medium">Medium</option>
              <option value="High">High</option>
              <option value="Critical">Critical</option>
            </select>
          </div>
        </div>
      </div>

      {/* Scans Grid List */}
      {filteredScans.length === 0 ? (
        <div className="bg-white rounded-3xl p-12 text-center border border-emerald-100 shadow-sm space-y-3 max-w-md mx-auto my-8">
          <div className="w-12 h-12 rounded-2xl bg-emerald-100 text-emerald-700 flex items-center justify-center mx-auto">
            <History className="w-6 h-6" />
          </div>
          <h3 className="text-base font-extrabold text-emerald-950">{t.noScansFound}</h3>
          <p className="text-xs text-emerald-700">
            {scans.length === 0
              ? t.historySubtitle
              : t.noScansFound}
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredScans.map(({ rawScan, locScan }, idx) => {
            const scanId = rawScan.id || `scan-${idx}`;
            return (
              <div
                key={scanId}
                className="bg-white rounded-2xl border border-emerald-100 shadow-md hover:shadow-xl transition-all overflow-hidden flex flex-col justify-between group"
              >
                <div>
                  {/* Image & Severity Header */}
                  <div className="relative h-44 bg-emerald-950 overflow-hidden">
                    <img
                      src={locScan.imageUrl}
                      alt={locScan.diseaseName}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />

                    <div className="absolute top-3 left-3 flex items-center gap-1.5">
                      <span className="px-2.5 py-1 rounded-lg bg-emerald-950/80 backdrop-blur-md text-white text-[11px] font-bold">
                        {locScan.cropName}
                      </span>
                    </div>

                    <div className="absolute top-3 right-3">
                      <span
                        className={`px-2.5 py-1 rounded-lg text-[10px] font-extrabold uppercase tracking-wider text-white ${
                          locScan.isHealthy
                            ? 'bg-emerald-600'
                            : locScan.severity === 'Critical'
                            ? 'bg-red-600'
                            : 'bg-amber-600'
                        }`}
                      >
                        {locScan.isHealthy ? t.healthyCrop : locScan.severity}
                      </span>
                    </div>

                    <div className="absolute bottom-3 left-3 right-3 text-white">
                      <p className="text-xs font-semibold text-emerald-300">
                        {new Date(locScan.createdAt).toLocaleDateString()} • {locScan.confidencePercent}%
                      </p>
                      <h3 className="text-sm font-extrabold text-white truncate">
                        {locScan.diseaseName}
                      </h3>
                    </div>
                  </div>

                  {/* Summary */}
                  <div className="p-4 space-y-3">
                    <p className="text-xs text-emerald-900 leading-relaxed line-clamp-2">
                      {locScan.summary}
                    </p>

                    <div className="bg-emerald-50 p-2.5 rounded-xl border border-emerald-100 text-[11px] text-emerald-900 space-y-1">
                      <div className="font-bold text-emerald-950">{t.chemicalTreatments}:</div>
                      <p className="truncate text-emerald-800">
                        {locScan.chemicalTreatments?.[0] || locScan.organicTreatments?.[0] || 'Observe plant foliage closely'}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Action Bar */}
                <div className="p-4 border-t border-emerald-100 bg-emerald-50/30 flex items-center justify-between">
                  <button
                    onClick={() => onSelectScanForView(locScan)}
                    className="text-xs font-bold text-emerald-700 hover:text-emerald-950 flex items-center gap-1"
                  >
                    <ExternalLink className="w-3.5 h-3.5" />
                    <span>{t.viewReport}</span>
                  </button>

                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => handlePdfDownload(locScan, scanId)}
                      disabled={downloadingId === scanId}
                      className="p-1.5 rounded-lg bg-emerald-100 text-emerald-800 hover:bg-emerald-200 transition-colors disabled:opacity-50"
                      title={t.downloadPDF}
                    >
                      {downloadingId === scanId ? (
                        <Loader2 className="w-3.5 h-3.5 animate-spin text-emerald-700" />
                      ) : (
                        <Download className="w-3.5 h-3.5" />
                      )}
                    </button>
                    {onDeleteScan && (
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          if (rawScan.id) {
                            onDeleteScan(rawScan.id);
                          }
                        }}
                        className="p-1.5 rounded-lg bg-red-100 text-red-700 hover:bg-red-200 transition-colors"
                        title={t.deleteScan}
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};
