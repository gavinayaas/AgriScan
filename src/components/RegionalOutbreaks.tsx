import React, { useState, useEffect } from 'react';
import {
  AlertTriangle,
  MapPin,
  ShieldAlert,
  Users,
  Radio,
  Clock,
  Search,
  Plus,
  X,
  Share2,
  Check,
  CheckCircle2,
  Filter,
  Sprout,
  RefreshCw
} from 'lucide-react';
import { OutbreakAlert } from '../types';
import { detectCurrentLocation } from '../utils/locationHelper';
import {
  TRANSLATIONS,
  translateCropName,
  translateDiseaseName,
  translateSeverity,
  translateText
} from '../data/translations';

interface RegionalOutbreaksProps {
  currentLanguage?: string;
}

export const RegionalOutbreaks: React.FC<RegionalOutbreaksProps> = ({
  currentLanguage = 'English'
}) => {
  const t = TRANSLATIONS[currentLanguage] || TRANSLATIONS.English;
  const [alerts, setAlerts] = useState<OutbreakAlert[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [severityFilter, setSeverityFilter] = useState('All');
  const [isReportModalOpen, setIsReportModalOpen] = useState(false);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  // New outbreak form state
  const [newCrop, setNewCrop] = useState('');
  const [newDisease, setNewDisease] = useState('');
  const [newLocation, setNewLocation] = useState('');
  const [newSeverity, setNewSeverity] = useState<'Critical' | 'High' | 'Moderate' | 'Low'>('High');
  const [newAdvisory, setNewAdvisory] = useState('');
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [detectingGps, setDetectingGps] = useState(false);

  const handleAutoDetectOutbreakLocation = async () => {
    setDetectingGps(true);
    try {
      const loc = await detectCurrentLocation();
      setNewLocation(loc.city);
    } catch (err) {
      console.warn('Outbreak GPS detect error:', err);
    } finally {
      setDetectingGps(false);
    }
  };

  useEffect(() => {
    // Load persisted local user reports
    let userReports: OutbreakAlert[] = [];
    try {
      const cached = localStorage.getItem('agri_user_outbreaks');
      if (cached) {
        userReports = JSON.parse(cached);
      }
    } catch (e) {
      console.warn('Could not read user outbreaks:', e);
    }

    fetch('https://agriscan-api-fjyg.onrender.com/api/outbreaks')
      .then((res) => res.json())
      .then((data) => {
        setAlerts([...userReports, ...(data || [])]);
        setLoading(false);
      })
      .catch((err) => {
        console.error('Error fetching outbreaks:', err);
        setAlerts(userReports);
        setLoading(false);
      });
  }, []);

  const handleShareAdvisory = (alert: OutbreakAlert) => {
    const diseaseName = alert.diseaseName || alert.title || 'Disease Outbreak';
    const loc = alert.location || alert.region || 'Regional Farm';
    const text = `🚨 AGRICULTURAL ALERT: ${diseaseName} reported in ${loc} (${alert.severity} Severity).\n\nADVISORY: ${alert.advisory}\n\nShared via Crop Disease Advisor App.`;

    if (navigator.share) {
      navigator
        .share({
          title: `Crop Outbreak Alert: ${diseaseName}`,
          text
        })
        .catch(() => {});
    } else {
      navigator.clipboard.writeText(text);
      setCopiedId(alert.id);
      setTimeout(() => setCopiedId(null), 2500);
    }
  };

  const handleReportOutbreakSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newCrop.trim() || !newDisease.trim() || !newAdvisory.trim()) return;

    const newReport: OutbreakAlert = {
      id: `user-outbreak-${Date.now()}`,
      title: `${newCrop.trim()} Outbreak Alert`,
      diseaseName: newDisease.trim(),
      severity: newSeverity,
      crop: newCrop.trim(),
      affectedCrops: [newCrop.trim()],
      location: newLocation.trim() || 'Local Farming Zone',
      distanceKm: 5,
      affectedFarmsCount: 1,
      symptoms: ['Reported by local farmer / extension member'],
      advisory: newAdvisory.trim(),
      preventiveAction: 'Isolate affected crop rows and consult local agriculture officer.',
      reportedDate: 'Just now'
    };

    const updated = [newReport, ...alerts];
    setAlerts(updated);

    try {
      const userReportsOnly = updated.filter((a) => a.id.startsWith('user-outbreak-'));
      localStorage.setItem('agri_user_outbreaks', JSON.stringify(userReportsOnly));
    } catch (err) {
      console.warn('Could not save user outbreak:', err);
    }

    setFormSubmitted(true);
    setTimeout(() => {
      setFormSubmitted(false);
      setIsReportModalOpen(false);
      setNewCrop('');
      setNewDisease('');
      setNewLocation('');
      setNewAdvisory('');
    }, 1500);
  };

  // Filter alerts
  const filteredAlerts = alerts.filter((alert) => {
    const diseaseName = (alert.diseaseName || alert.title || '').toLowerCase();
    const cropName = (alert.crop || '').toLowerCase();
    const loc = (alert.location || alert.region || '').toLowerCase();
    const matchesSearch =
      diseaseName.includes(searchQuery.toLowerCase()) ||
      cropName.includes(searchQuery.toLowerCase()) ||
      loc.includes(searchQuery.toLowerCase());

    const matchesSeverity =
      severityFilter === 'All' || alert.severity.toLowerCase() === severityFilter.toLowerCase();

    return matchesSearch && matchesSeverity;
  });

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 space-y-6">
      {/* Header Banner */}
      <div className="bg-gradient-to-r from-red-900 via-rose-900 to-emerald-950 rounded-3xl p-6 sm:p-8 text-white shadow-xl flex flex-col md:flex-row items-start md:items-center justify-between gap-6 border border-red-700/60">
        <div className="space-y-2">
          <div className="flex items-center gap-2">
            <span className="px-3 py-1 rounded-full bg-white/20 text-white text-xs font-bold border border-white/30 flex items-center gap-1.5">
              <Radio className="w-3.5 h-3.5 text-red-400 animate-pulse" />
              <span>{t.navOutbreaks}</span>
            </span>
            <span className="px-3 py-1 rounded-full bg-red-500/30 text-rose-200 text-xs font-semibold border border-red-400/30">
              {currentLanguage === 'Tamil' ? 'நேரலை புவி கண்காணிப்பு' : 'Live Geo-Surveillance'}
            </span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-white">
            {t.outbreaksTitle}
          </h1>
          <p className="text-xs sm:text-sm text-rose-100 max-w-xl leading-relaxed">
            {t.outbreaksSubtitle}
          </p>
        </div>

        <div className="flex items-center gap-3 w-full md:w-auto">
          <div className="px-5 py-3 bg-red-950/80 rounded-2xl border border-red-700 text-center min-w-[120px] flex-1 md:flex-none">
            <p className="text-[10px] font-bold text-red-300 uppercase tracking-wider">{t.alertLevel}</p>
            <p className="text-2xl font-black text-white">{alerts.length}</p>
          </div>

          <button
            onClick={() => setIsReportModalOpen(true)}
            className="px-4 py-3 bg-white text-red-950 hover:bg-rose-50 font-bold text-xs rounded-2xl shadow-lg flex items-center justify-center gap-2 transition-all shrink-0 hover:scale-[1.02] active:scale-95"
          >
            <Plus className="w-4 h-4 text-red-700" />
            <span>{currentLanguage === 'Tamil' ? 'நோயை அறிவிக்கவும்' : 'Report Outbreak'}</span>
          </button>
        </div>
      </div>

      {/* Filter and Search Bar */}
      <div className="bg-white rounded-2xl p-4 shadow-sm border border-emerald-100 flex flex-col sm:flex-row gap-3 items-center justify-between">
        <div className="relative w-full sm:w-80">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder={currentLanguage === 'Tamil' ? 'நோய், பயிர் அல்லது இடத்தை தேடுக...' : 'Search disease, crop, or location...'}
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-9 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs font-medium focus:ring-2 focus:ring-emerald-500 focus:outline-none"
          />
        </div>

        <div className="flex items-center gap-2 w-full sm:w-auto overflow-x-auto pb-1 sm:pb-0">
          <Filter className="w-3.5 h-3.5 text-slate-400 shrink-0" />
          <span className="text-xs font-bold text-slate-600 shrink-0">
            {currentLanguage === 'Tamil' ? 'ஆபத்து நிலை:' : 'Severity:'}
          </span>
          {['All', 'Critical', 'High', 'Moderate', 'Low'].map((sev) => (
            <button
              key={sev}
              onClick={() => setSeverityFilter(sev)}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all shrink-0 ${
                severityFilter === sev
                  ? 'bg-emerald-900 text-white shadow'
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
              }`}
            >
              {sev === 'All'
                ? currentLanguage === 'Tamil'
                  ? 'அனைத்தும்'
                  : 'All'
                : translateSeverity(sev, currentLanguage)}
            </button>
          ))}
        </div>
      </div>

      {/* Outbreaks Grid */}
      {loading ? (
        <div className="p-12 text-center bg-white rounded-3xl shadow-xl max-w-md mx-auto my-8 border border-emerald-100">
          <div className="w-10 h-10 border-4 border-red-600 border-t-transparent rounded-full animate-spin mx-auto mb-3" />
          <p className="text-xs font-bold text-emerald-950">
            {currentLanguage === 'Tamil' ? 'மண்டல நோய் தரவுகள் ஏற்றப்படுகின்றன...' : 'Loading regional outbreak data...'}
          </p>
        </div>
      ) : filteredAlerts.length === 0 ? (
        <div className="p-12 text-center bg-white rounded-3xl border border-emerald-100 shadow-sm max-w-md mx-auto space-y-3">
          <AlertTriangle className="w-10 h-10 text-amber-500 mx-auto" />
          <h3 className="text-sm font-bold text-slate-800">
            {currentLanguage === 'Tamil' ? 'எச்சரிக்கைகள் எதுவும் கிடைக்கவில்லை' : 'No Outbreaks Found'}
          </h3>
          <p className="text-xs text-slate-500">
            {currentLanguage === 'Tamil'
              ? 'உங்கள் தேடலுக்கு ஏற்ற நோய் எச்சரிக்கைகள் எதுவும் இல்லை.'
              : 'No disease alerts match your search or filter criteria.'}
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {filteredAlerts.map((alert) => {
            const diseaseName = alert.diseaseName || alert.title || 'Crop Disease Outbreak';
            const locationName = alert.location || alert.region || 'Nearby Farming Zone';
            const distanceKm = alert.distanceKm ?? alert.radiusKm ?? 10;
            const farmsCount = alert.affectedFarmsCount ?? alert.affectedFarms ?? 1;
            const reportedDate = alert.reportedDate || alert.dateReported || 'Recently';
            const cropsList =
              alert.affectedCrops && alert.affectedCrops.length > 0
                ? alert.affectedCrops
                : [alert.crop || 'Crop'];

            return (
              <div
                key={alert.id}
                className="bg-white rounded-3xl border border-rose-100 shadow-md p-6 space-y-4 hover:border-rose-300 transition-all flex flex-col justify-between"
              >
                <div className="space-y-3">
                  {/* Badge & Location */}
                  <div className="flex items-start justify-between gap-3">
                    <div className="space-y-1.5">
                      <div className="flex flex-wrap items-center gap-2">
                        <span
                          className={`px-2.5 py-0.5 rounded-full text-[10px] font-black uppercase tracking-wider ${
                            alert.severity === 'Critical'
                              ? 'bg-red-100 text-red-900 border border-red-300'
                              : alert.severity === 'High'
                              ? 'bg-rose-100 text-rose-800 border border-rose-200'
                              : alert.severity === 'Moderate'
                              ? 'bg-amber-100 text-amber-800 border border-amber-200'
                              : 'bg-emerald-100 text-emerald-800 border border-emerald-200'
                          }`}
                        >
                          {translateSeverity(alert.severity, currentLanguage)}
                        </span>
                        <span className="text-[11px] font-semibold text-slate-500 flex items-center gap-1">
                          <MapPin className="w-3.5 h-3.5 text-red-500 shrink-0" />
                          <span>{locationName}</span>
                          <span className="text-slate-400">
                            ({distanceKm} {currentLanguage === 'Tamil' ? 'கி.மீ தொலைவில்' : 'km away'})
                          </span>
                        </span>
                      </div>

                      <h3 className="text-lg font-black text-slate-900 leading-snug">
                        {translateDiseaseName(diseaseName, currentLanguage)}
                      </h3>
                    </div>

                    <button
                      onClick={() => handleShareAdvisory(alert)}
                      className="p-2 rounded-xl bg-rose-50 hover:bg-rose-100 text-rose-700 transition-colors shrink-0"
                      title={currentLanguage === 'Tamil' ? 'ஆலொசனையை பகிர்க' : 'Share Outbreak Advisory'}
                    >
                      {copiedId === alert.id ? (
                        <Check className="w-4 h-4 text-emerald-600" />
                      ) : (
                        <Share2 className="w-4 h-4" />
                      )}
                    </button>
                  </div>

                  {/* Affected Crops */}
                  <div className="bg-slate-50 p-3 rounded-2xl border border-slate-100 text-xs space-y-1">
                    <p className="font-bold text-slate-700 flex items-center gap-1">
                      <Sprout className="w-3.5 h-3.5 text-emerald-600" />
                      <span>{t.affectedCrops}:</span>
                    </p>
                    <div className="flex flex-wrap gap-1.5 pt-1">
                      {cropsList.map((c, i) => (
                        <span
                          key={i}
                          className="px-2.5 py-0.5 bg-emerald-100 text-emerald-900 rounded-lg text-[11px] font-bold"
                        >
                          {translateCropName(c, currentLanguage)}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Symptoms list if present */}
                  {alert.symptoms && alert.symptoms.length > 0 && (
                    <div className="space-y-1 text-xs">
                      <p className="font-bold text-slate-700">
                        {currentLanguage === 'Tamil' ? 'கண்டறியப்பட்ட அறிகுறிகள்:' : 'Observed Symptoms:'}
                      </p>
                      <ul className="space-y-1">
                        {alert.symptoms.map((s, idx) => (
                          <li key={idx} className="flex items-start gap-1.5 text-slate-600 text-[11px]">
                            <span className="w-1.5 h-1.5 rounded-full bg-red-500 mt-1 shrink-0" />
                            <span>{translateText(s, currentLanguage)}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {/* Extension Advisory Box */}
                  <div className="bg-rose-50/80 p-3.5 rounded-2xl border border-rose-200/80 text-xs text-rose-950 space-y-1">
                    <p className="font-extrabold text-rose-900 flex items-center gap-1.5">
                      <ShieldAlert className="w-4 h-4 text-rose-600 shrink-0" />
                      <span>{currentLanguage === 'Tamil' ? 'வேளாண்மை அதிகாரி ஆலோசனை:' : 'Agronomist Advisory:'}</span>
                    </p>
                    <p className="leading-relaxed text-[11px] font-medium">
                      {translateText(alert.advisory, currentLanguage)}
                    </p>
                  </div>

                  {/* Preventive Action */}
                  {alert.preventiveAction && (
                    <div className="bg-emerald-50/70 p-3 rounded-2xl border border-emerald-100 text-xs text-emerald-950">
                      <p className="font-bold text-emerald-900">
                        {currentLanguage === 'Tamil' ? 'முன்னெச்சரிக்கை நடவடிக்கைகள்:' : 'Preventive Agronomic Measure:'}
                      </p>
                      <p className="text-[11px] text-emerald-800 mt-0.5">
                        {translateText(alert.preventiveAction, currentLanguage)}
                      </p>
                    </div>
                  )}
                </div>

                {/* Footer Info */}
                <div className="flex items-center justify-between text-[11px] text-slate-500 font-semibold pt-3 border-t border-slate-100 mt-2">
                  <span className="flex items-center gap-1">
                    <Clock className="w-3.5 h-3.5 text-slate-400" />
                    <span>{t.reportedDate}: {translateText(reportedDate, currentLanguage)}</span>
                  </span>
                  <span className="flex items-center gap-1">
                    <Users className="w-3.5 h-3.5 text-slate-400" />
                    <span>
                      {farmsCount} {currentLanguage === 'Tamil' ? 'பண்ணைகள் பாதிக்கப்பட்டுள்ளன' : `Farm${farmsCount > 1 ? 's' : ''} Affected`}
                    </span>
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Report Outbreak Modal */}
      {isReportModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-emerald-950/60 backdrop-blur-sm animate-in fade-in">
          <div className="bg-white rounded-3xl shadow-2xl border border-emerald-100 max-w-lg w-full p-6 space-y-5 relative">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <div className="flex items-center gap-2">
                <div className="p-2 rounded-xl bg-red-100 text-red-700">
                  <AlertTriangle className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-base font-extrabold text-slate-900">
                    {currentLanguage === 'Tamil' ? 'மண்டல நோய் பரவலை அறிவிக்கவும்' : 'Report Regional Outbreak'}
                  </h3>
                  <p className="text-xs text-slate-500">
                    {currentLanguage === 'Tamil'
                      ? 'அருகிலுள்ள விவசாயிகள் மற்றும் அதிகாரிகளுக்கு எச்சரிக்கவும்'
                      : 'Alert nearby farmers & extension officers'}
                  </p>
                </div>
              </div>
              <button
                onClick={() => setIsReportModalOpen(false)}
                className="p-1 rounded-xl text-slate-400 hover:text-slate-700 hover:bg-slate-100"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {formSubmitted ? (
              <div className="py-8 text-center space-y-3">
                <CheckCircle2 className="w-12 h-12 text-emerald-600 mx-auto animate-bounce" />
                <h4 className="text-base font-black text-slate-900">
                  {currentLanguage === 'Tamil' ? 'நோய் எச்சரிக்கை வெளியிடப்பட்டது!' : 'Outbreak Alert Broadcasted!'}
                </h4>
                <p className="text-xs text-slate-600">
                  {currentLanguage === 'Tamil'
                    ? 'உங்கள் அறிக்கை பகுதியில் உள்ள விவசாயிகளுக்கு எச்சரிக்கையாக அனுப்பப்பட்டுள்ளது.'
                    : 'Your report has been broadcasted to regional farmers and recorded in live surveillance.'}
                </p>
              </div>
            ) : (
              <form onSubmit={handleReportOutbreakSubmit} className="space-y-4 text-xs">
                <div>
                  <label className="block font-bold text-slate-700 mb-1">
                    {currentLanguage === 'Tamil' ? 'பயிர் பெயர் *' : 'Crop Name *'}
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Tomato, Rice, Chilli, Cotton"
                    value={newCrop}
                    onChange={(e) => setNewCrop(e.target.value)}
                    className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl font-medium focus:ring-2 focus:ring-emerald-500 focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block font-bold text-slate-700 mb-1">
                    {currentLanguage === 'Tamil' ? 'நோய் அல்லது பூச்சியின் பெயர் *' : 'Disease or Pest Name *'}
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Leaf Curl Virus, Armyworm, Stem Borer"
                    value={newDisease}
                    onChange={(e) => setNewDisease(e.target.value)}
                    className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl font-medium focus:ring-2 focus:ring-emerald-500 focus:outline-none"
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block font-bold text-slate-700 mb-1">
                      {currentLanguage === 'Tamil' ? 'இடம் / கிராமம்' : 'Location / Village'}
                    </label>
                    <input
                      type="text"
                      placeholder="e.g. Coimbatore North"
                      value={newLocation}
                      onChange={(e) => setNewLocation(e.target.value)}
                      className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl font-medium focus:ring-2 focus:ring-emerald-500 focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="block font-bold text-slate-700 mb-1">
                      {currentLanguage === 'Tamil' ? 'ஆபத்து நிலை' : 'Severity Level'}
                    </label>
                    <select
                      value={newSeverity}
                      onChange={(e) => setNewSeverity(e.target.value as any)}
                      className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl font-bold text-slate-800 focus:ring-2 focus:ring-emerald-500 focus:outline-none"
                    >
                      <option value="Critical">{translateSeverity('Critical', currentLanguage)}</option>
                      <option value="High">{translateSeverity('High', currentLanguage)}</option>
                      <option value="Moderate">{translateSeverity('Moderate', currentLanguage)}</option>
                      <option value="Low">{translateSeverity('Low', currentLanguage)}</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block font-bold text-slate-700 mb-1">
                    {currentLanguage === 'Tamil' ? 'ஆலோசனை / உடனடி தீர்வுகள் *' : 'Advisory / Immediate Remedies *'}
                  </label>
                  <textarea
                    required
                    rows={3}
                    placeholder={currentLanguage === 'Tamil' ? 'அறிகுறிகள் மற்றும் மருந்து தெளிப்பு ஆலோசனையை எழுதவும்...' : 'Describe observed symptoms and recommended spray or precaution...'}
                    value={newAdvisory}
                    onChange={(e) => setNewAdvisory(e.target.value)}
                    className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl font-medium focus:ring-2 focus:ring-emerald-500 focus:outline-none resize-none"
                  />
                </div>

                <div className="flex items-center justify-end gap-2 pt-2 border-t border-slate-100">
                  <button
                    type="button"
                    onClick={() => setIsReportModalOpen(false)}
                    className="px-4 py-2.5 bg-slate-100 text-slate-700 rounded-xl font-bold hover:bg-slate-200"
                  >
                    {currentLanguage === 'Tamil' ? 'ரத்து செய்க' : 'Cancel'}
                  </button>
                  <button
                    type="submit"
                    className="px-5 py-2.5 bg-red-700 hover:bg-red-800 text-white rounded-xl font-bold shadow-md flex items-center gap-1.5"
                  >
                    <Radio className="w-4 h-4 animate-pulse" />
                    <span>{currentLanguage === 'Tamil' ? 'எச்சரிக்கையை ஒளிபரப்பவும்' : 'Broadcast Outbreak Alert'}</span>
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

