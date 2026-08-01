import React, { useState, useRef } from 'react';
import {
  Camera,
  Upload,
  Sparkles,
  AlertOctagon,
  CheckCircle,
  AlertTriangle,
  Download,
  Info,
  ShieldAlert,
  HelpCircle,
  RotateCcw,
  RefreshCw,
  FileText,
  UserCheck,
  Zap,
  Leaf,
  Bug,
  Droplets,
  Share2
} from 'lucide-react';
import { ScanReport, UserProfile } from '../types';
import { TRANSLATIONS, localizeScanReport } from '../data/translations';
import { exportScanReportPDF } from '../utils/pdfExporter';

import tomatoEarlyBlightImg from '../assets/images/tomato_early_blight_1785344314324.jpg';
import riceBlastImg from '../assets/images/rice_blast_1785344343070.jpg';
import potatoLateBlightImg from '../assets/images/potato_late_blight_1785344373514.jpg';
import wheatRustImg from '../assets/images/wheat_rust_1785344388822.jpg';
import { POPULAR_CROPS } from '../data/diseases';

interface CropScannerProps {
  user: UserProfile | null;
  currentLanguage: string;
  onSaveScan: (scan: ScanReport) => void;
  locationName?: string;
  weatherTemp?: string;
  weatherHumidity?: string;
}

export const CropScanner: React.FC<CropScannerProps> = ({
  user,
  currentLanguage,
  onSaveScan,
  locationName = 'Farm Zone',
  weatherTemp = '28°C',
  weatherHumidity = '75%'
}) => {
  const t = TRANSLATIONS[currentLanguage] || TRANSLATIONS.English;

  const [activeInputMethod, setActiveInputMethod] = useState<'upload' | 'camera' | 'sample'>('upload');
  const [selectedCrop, setSelectedCrop] = useState<string>('Auto-Detect');
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState<boolean>(false);
  const [analysisStep, setAnalysisStep] = useState<string>('');
  const [scanReport, setScanReport] = useState<ScanReport | null>(null);
  const [rejectionModal, setRejectionModal] = useState<{ isOpen: boolean; reason: string }>({
    isOpen: false,
    reason: ''
  });

  // Camera video stream ref
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [isCameraActive, setIsCameraActive] = useState<boolean>(false);
  const [cameraError, setCameraError] = useState<string | null>(null);
  const [analysisError, setAnalysisError] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  // Sample leaf photos for instant testing
  const sampleLeaves = [
    {
      name: 'Infected Tomato Leaf',
      crop: 'Tomato',
      url: tomatoEarlyBlightImg
    },
    {
      name: 'Diseased Rice Leaf',
      crop: 'Rice (Paddy)',
      url: riceBlastImg
    },
    {
      name: 'Late Blight Potato Leaf',
      crop: 'Potato',
      url: potatoLateBlightImg
    },
    {
      name: 'Wheat Rust Leaf',
      crop: 'Wheat',
      url: wheatRustImg
    }
  ];

  // Handle File Upload
  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setImagePreview(reader.result as string);
        setScanReport(null);
      };
      reader.readAsDataURL(file);
    }
  };

  // Start Camera
  const startCamera = async () => {
    try {
      setCameraError(null);
      setIsCameraActive(true);
      const stream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: 'environment' }
      });
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
      }
    } catch (err: any) {
      console.warn('Camera access issue:', err);
      setIsCameraActive(false);
      const isPermissionErr = err.name === 'NotAllowedError' || String(err).includes('Permission') || String(err).includes('dismissed');
      setCameraError(
        isPermissionErr
          ? 'Camera permission was dismissed or blocked by browser settings. You can upload an image file or select a sample image below.'
          : 'Unable to start device camera. Please check your device camera permissions or upload an image file.'
      );
    }
  };

  // Stop Camera
  const stopCamera = () => {
    if (videoRef.current && videoRef.current.srcObject) {
      const stream = videoRef.current.srcObject as MediaStream;
      stream.getTracks().forEach((track) => track.stop());
      videoRef.current.srcObject = null;
    }
    setIsCameraActive(false);
  };

  // Snap photo from video canvas
  const captureCameraPhoto = () => {
    if (videoRef.current) {
      const canvas = document.createElement('canvas');
      canvas.width = videoRef.current.videoWidth || 640;
      canvas.height = videoRef.current.videoHeight || 480;
      const ctx = canvas.getContext('2d');
      if (ctx) {
        ctx.drawImage(videoRef.current, 0, 0, canvas.width, canvas.height);
        const dataUrl = canvas.toDataURL('image/jpeg');
        setImagePreview(dataUrl);
        stopCamera();
        setScanReport(null);
        setAnalysisError(null);
      }
    }
  };

  // Select Sample Image
  const handleSelectSample = async (sampleUrl: string, sampleCrop: string) => {
    try {
      setSelectedCrop(sampleCrop);
      setAnalysisError(null);
      // Fetch image and convert to base64 so Gemini API can analyze it
      const resp = await fetch(sampleUrl);
      const blob = await resp.blob();
      const reader = new FileReader();
      reader.onloadend = () => {
        setImagePreview(reader.result as string);
        setScanReport(null);
      };
      reader.readAsDataURL(blob);
    } catch (err) {
      console.error('Error loading sample image:', err);
      setImagePreview(sampleUrl);
    }
  };

  // Trigger Real-Time AI Diagnosis
  const handleAnalyzeCrop = async () => {
    if (!imagePreview) return;

    setIsAnalyzing(true);
    setScanReport(null);
    setAnalysisError(null);
    setAnalysisStep('Connecting to AI Vision Model...');

    try {
      setTimeout(() => setAnalysisStep('Validating image plant tissue...'), 800);
      setTimeout(() => setAnalysisStep('Identifying disease pathogens & severity...'), 1800);

      const res = await fetch('https://agriscan-api-fjyg.onrender.com/api/analyze-crop', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          imageBase64: imagePreview,
          cropType: selectedCrop,
          locationName,
          language: currentLanguage
        })
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || `Server returned status ${res.status}`);
      }

      // Check if the image was rejected for not being a valid crop image
      if (data.isValidCropImage === false) {
        setRejectionModal({
          isOpen: true,
          reason: data.rejectionReason || 'The uploaded image contains unrelated objects. Please upload or capture a clear photo of an infected crop leaf, stem, or plant tissue.'
        });
        setIsAnalyzing(false);
        return;
      }

      const report: ScanReport = {
        id: `scan-${Date.now()}-${Math.random().toString(36).substring(2, 7)}`,
        userId: user?.uid,
        imageUrl: imagePreview,
        cropName: data.cropName || selectedCrop,
        diseaseName: data.diseaseName || 'Disease Detected',
        isHealthy: Boolean(data.isHealthy),
        severity: data.severity || (data.isHealthy ? 'Healthy' : 'High'),
        severityPercent: data.severityPercent ?? (data.isHealthy ? 0 : 70),
        confidencePercent: data.confidencePercent ?? 92,
        summary: data.summary || 'Detailed diagnostic analysis generated by AI Vision model.',
        symptoms: data.symptoms || [],
        causes: data.causes || [],
        chemicalTreatments: data.chemicalTreatments || [],
        organicTreatments: data.organicTreatments || [],
        preventiveMeasures: data.preventiveMeasures || [],
        consultOfficerAlert: data.consultOfficerAlert || 'Consult your local agricultural extension officer if symptoms spread rapidly across your field.',
        recommendedFertilizers: data.recommendedFertilizers || [],
        locationName,
        weatherTemp,
        weatherHumidity,
        createdAt: new Date().toISOString()
      };

      setScanReport(report);
      onSaveScan(report);
    } catch (err: any) {
      console.error('Analysis error:', err);
      setAnalysisError(
        err.message || 'AI Vision model is currently experiencing high demand. Please try again in a moment or select another sample leaf image.'
      );
    } finally {
      setIsAnalyzing(false);
    }
  };

  // Download PDF Report using html2canvas & jsPDF for full Tamil support
  const handleDownloadPDF = async () => {
    if (!scanReport) return;
    await exportScanReportPDF(scanReport, currentLanguage);
  };

  const displayReport = scanReport ? localizeScanReport(scanReport, currentLanguage) : null;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 space-y-8">
      {/* Rejection Alert Modal if user uploads non-crop image */}
      {rejectionModal.isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-emerald-950/80 backdrop-blur-md animate-in fade-in">
          <div className="bg-white rounded-3xl max-w-lg w-full p-6 sm:p-8 shadow-2xl border border-red-200 text-center relative">
            <div className="w-16 h-16 rounded-2xl bg-red-100 text-red-600 flex items-center justify-center mx-auto mb-4 shadow-inner">
              <ShieldAlert className="w-9 h-9 animate-bounce" />
            </div>
            <h3 className="text-xl font-extrabold text-red-950 mb-2">
              {t.rejectionTitle}
            </h3>
            <p className="text-xs text-red-800 leading-relaxed bg-red-50 p-4 rounded-2xl border border-red-100 mb-6">
              {rejectionModal.reason}
            </p>
            <div className="space-y-2">
              <button
                onClick={() => setRejectionModal({ isOpen: false, reason: '' })}
                className="w-full py-3 px-4 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs shadow-md transition-colors flex items-center justify-center gap-2"
              >
                <RotateCcw className="w-4 h-4" />
                <span>Upload a Valid Crop Photo</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Main Scanner Hero Section */}
      <div className="bg-white rounded-3xl p-6 sm:p-8 text-slate-800 shadow-sm relative overflow-hidden border border-emerald-50">
        <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7 space-y-4">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-50 text-emerald-700 text-xs font-bold border border-emerald-100">
              <Zap className="w-3.5 h-3.5 text-emerald-600" />
              <span>Real-Time AI Vision Diagnostics</span>
            </div>
            <h1 className="text-2xl sm:text-4xl font-bold tracking-tight text-slate-800 leading-tight">
              Instantly Detect Crop Diseases & Protect Your Harvest
            </h1>
            <p className="text-xs sm:text-sm text-slate-500 leading-relaxed max-w-2xl">
              Snap a photo of your leaf or plant tissue. Our real-time AI vision model identifies pathogens, estimates severity, and delivers immediate organic & chemical treatment plans.
            </p>

            {/* Target Crop Selector */}
            <div className="pt-2">
              <label className="block text-xs font-bold text-slate-700 mb-2 flex items-center gap-1.5">
                <Leaf className="w-3.5 h-3.5 text-emerald-600" />
                <span>Select Target Crop (Optional or Auto-Detect):</span>
              </label>
              <div className="flex flex-wrap gap-2 max-w-xl">
                <button
                  onClick={() => setSelectedCrop('Auto-Detect')}
                  className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold transition-all ${
                    selectedCrop === 'Auto-Detect'
                      ? 'bg-emerald-600 text-white shadow-sm'
                      : 'bg-slate-50 text-slate-700 border border-emerald-100 hover:bg-emerald-50'
                  }`}
                >
                  ✨ Auto-Detect Crop
                </button>
                {POPULAR_CROPS.slice(0, 8).map((crop) => (
                  <button
                    key={crop}
                    onClick={() => setSelectedCrop(crop)}
                    className={`px-3.5 py-1.5 rounded-xl text-xs font-medium transition-all ${
                      selectedCrop === crop
                        ? 'bg-emerald-600 text-white font-semibold shadow-sm'
                        : 'bg-slate-50 text-slate-700 border border-emerald-100 hover:bg-emerald-50'
                    }`}
                  >
                    {crop}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Input Method Switcher */}
          <div className="lg:col-span-5 bg-slate-50/80 p-5 rounded-3xl border border-emerald-100/80 space-y-4">
            <div className="grid grid-cols-3 gap-1 bg-white p-1 rounded-2xl border border-emerald-100">
              <button
                onClick={() => {
                  setActiveInputMethod('upload');
                  stopCamera();
                }}
                className={`flex items-center justify-center gap-1.5 py-2 rounded-xl text-xs font-semibold transition-all ${
                  activeInputMethod === 'upload'
                    ? 'bg-emerald-600 text-white shadow-sm'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                <Upload className="w-3.5 h-3.5" />
                <span>{t.uploadTab}</span>
              </button>

              <button
                onClick={() => {
                  setActiveInputMethod('camera');
                  startCamera();
                }}
                className={`flex items-center justify-center gap-1.5 py-2 rounded-xl text-xs font-semibold transition-all ${
                  activeInputMethod === 'camera'
                    ? 'bg-emerald-600 text-white shadow-sm'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                <Camera className="w-3.5 h-3.5" />
                <span>{t.captureTab}</span>
              </button>

              <button
                onClick={() => {
                  setActiveInputMethod('sample');
                  stopCamera();
                }}
                className={`flex items-center justify-center gap-1.5 py-2 rounded-xl text-xs font-semibold transition-all ${
                  activeInputMethod === 'sample'
                    ? 'bg-emerald-600 text-white shadow-sm'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                <Sparkles className="w-3.5 h-3.5" />
                <span>{t.sampleTab}</span>
              </button>
            </div>

            {/* Input Method Content */}
            {activeInputMethod === 'upload' && (
              <div
                onClick={() => fileInputRef.current?.click()}
                className="border-2 border-dashed border-emerald-200 hover:border-emerald-400 bg-white rounded-2xl p-6 text-center cursor-pointer transition-all group shadow-sm"
              >
                <input
                  type="file"
                  ref={fileInputRef}
                  onChange={handleFileUpload}
                  accept="image/*"
                  className="hidden"
                />
                <div className="w-12 h-12 rounded-2xl bg-emerald-50 text-emerald-600 flex items-center justify-center mx-auto mb-2 group-hover:scale-105 transition-transform">
                  <Upload className="w-6 h-6" />
                </div>
                <p className="text-xs font-bold text-slate-800 mb-1">
                  Click to choose or drag a crop photo
                </p>
                <p className="text-[11px] text-slate-500">
                  Supports JPG, PNG, WEBP (Clear leaf or fruit close-up)
                </p>
              </div>
            )}

            {activeInputMethod === 'camera' && (
              <div className="space-y-3">
                <div className="relative rounded-2xl overflow-hidden bg-slate-900 aspect-video flex flex-col items-center justify-center border border-emerald-100">
                  {isCameraActive ? (
                    <>
                      <video
                        ref={videoRef}
                        autoPlay
                        playsInline
                        className="w-full h-full object-cover"
                      />
                      <button
                        onClick={captureCameraPhoto}
                        className="absolute bottom-3 px-4 py-2 rounded-xl bg-emerald-600 text-white font-semibold text-xs shadow-md flex items-center gap-2 hover:bg-emerald-700 transition-colors"
                      >
                        <Camera className="w-4 h-4" />
                        <span>Snap Photo</span>
                      </button>
                    </>
                  ) : (
                    <div className="p-4 text-center">
                      <p className="text-xs text-slate-300 mb-3">Camera is idle.</p>
                      <button
                        onClick={startCamera}
                        className="px-4 py-2 rounded-xl bg-emerald-600 text-white font-semibold text-xs shadow-sm hover:bg-emerald-700 transition-colors"
                      >
                        Enable Device Camera
                      </button>
                    </div>
                  )}
                </div>

                {cameraError && (
                  <div className="p-3 bg-amber-50 border border-amber-200 rounded-2xl text-amber-900 text-xs flex items-start gap-2">
                    <AlertTriangle className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
                    <div>
                      <p className="font-semibold text-amber-900">Camera Notice</p>
                      <p className="text-[11px] text-amber-800 mt-0.5">{cameraError}</p>
                      <div className="flex gap-2 mt-2">
                        <button
                          onClick={() => {
                            setActiveInputMethod('upload');
                            fileInputRef.current?.click();
                          }}
                          className="px-2.5 py-1 bg-amber-200 hover:bg-amber-300 text-amber-950 font-bold rounded-lg text-[10px]"
                        >
                          Upload Image File
                        </button>
                        <button
                          onClick={() => setActiveInputMethod('sample')}
                          className="px-2.5 py-1 bg-white hover:bg-amber-100 text-amber-900 font-bold rounded-lg text-[10px] border border-amber-300"
                        >
                          Use Sample Photo
                        </button>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            )}

            {activeInputMethod === 'sample' && (
              <div className="space-y-2">
                <p className="text-[11px] text-slate-500 font-medium">
                  Select a test leaf sample to experience AI analysis:
                </p>
                <div className="grid grid-cols-2 gap-2">
                  {sampleLeaves.map((sample, idx) => (
                    <button
                      key={idx}
                      onClick={() => handleSelectSample(sample.url, sample.crop)}
                      className="flex items-center gap-2 p-2 rounded-2xl bg-white border border-emerald-100 hover:border-emerald-300 text-left transition-all group shadow-sm"
                    >
                      <img
                        src={sample.url}
                        alt={sample.name}
                        className="w-10 h-10 rounded-xl object-cover group-hover:scale-105 transition-transform"
                        referrerPolicy="no-referrer"
                      />
                      <div className="overflow-hidden">
                        <p className="text-[11px] font-bold text-slate-800 truncate">{sample.crop}</p>
                        <p className="text-[10px] text-slate-500 truncate">{sample.name}</p>
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Selected Image Preview & Analyze Button */}
            {imagePreview && (
              <div className="pt-2 border-t border-emerald-100 space-y-3">
                <div className="relative rounded-2xl overflow-hidden border border-emerald-200 shadow-sm h-36 bg-slate-100">
                  <img
                    src={imagePreview}
                    alt="Selected Crop Preview"
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute top-2 left-2 bg-slate-900/80 backdrop-blur-sm text-white px-2.5 py-1 rounded-lg text-[10px] font-semibold">
                    Crop: {selectedCrop}
                  </div>
                </div>

                {analysisError && (
                  <div className="p-3 bg-red-50 border border-red-200 rounded-xl text-red-800 text-xs flex items-start gap-2 animate-in fade-in">
                    <AlertTriangle className="w-4 h-4 text-red-600 shrink-0 mt-0.5" />
                    <div>
                      <p className="font-semibold text-red-900">Analysis Issue</p>
                      <p className="text-[11px] text-red-700 mt-0.5">{analysisError}</p>
                    </div>
                  </div>
                )}

                <button
                  onClick={handleAnalyzeCrop}
                  disabled={isAnalyzing}
                  className="w-full py-3 px-4 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-semibold text-sm shadow-sm transition-all flex items-center justify-center gap-2"
                >
                  {isAnalyzing ? (
                    <>
                      <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                      <span>{analysisStep || t.analyzing}</span>
                    </>
                  ) : (
                    <>
                      <Sparkles className="w-4 h-4 text-white" />
                      <span>{t.analyzeBtn}</span>
                    </>
                  )}
                </button>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Real-time AI Diagnostic Report Display */}
      {displayReport && (
        <div className="bg-white rounded-3xl shadow-xl border border-emerald-100 overflow-hidden animate-in fade-in slide-in-from-bottom-4">
          {/* Diagnostic Header Banner */}
          <div
            className={`p-6 sm:p-8 text-white ${
              displayReport.isHealthy
                ? 'bg-gradient-to-r from-green-700 to-emerald-800'
                : displayReport.severity === 'Critical'
                ? 'bg-gradient-to-r from-red-800 via-rose-900 to-red-950'
                : 'bg-gradient-to-r from-amber-700 via-emerald-850 to-emerald-900'
            }`}
          >
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
              <div>
                <div className="flex items-center gap-2 mb-2">
                  <span className="px-3 py-1 rounded-full bg-white/20 backdrop-blur-md text-xs font-bold uppercase tracking-wider text-white">
                    {displayReport.cropName} Diagnostic
                  </span>
                  <span className="px-3 py-1 rounded-full bg-white/20 backdrop-blur-md text-xs font-extrabold text-white flex items-center gap-1">
                    <CheckCircle className="w-3.5 h-3.5" /> {displayReport.confidencePercent}% Confidence
                  </span>
                </div>
                <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-white">
                  {displayReport.diseaseName}
                </h2>
                <p className="text-xs sm:text-sm text-emerald-100 mt-1 max-w-2xl">
                  {displayReport.summary}
                </p>
              </div>

              {/* Severity Gauge Badge */}
              <div className="bg-white/10 backdrop-blur-md border border-white/20 p-4 rounded-2xl text-center min-w-[140px]">
                <p className="text-[10px] font-bold uppercase tracking-wider text-emerald-100">
                  Disease Severity
                </p>
                <p className="text-2xl font-black text-white mt-0.5">
                  {displayReport.severity}
                </p>
                <div className="w-full bg-black/30 h-2 rounded-full mt-2 overflow-hidden">
                  <div
                    className={`h-full transition-all duration-1000 ${
                      displayReport.isHealthy
                        ? 'bg-emerald-400'
                        : displayReport.severity === 'Critical'
                        ? 'bg-red-400'
                        : 'bg-amber-400'
                    }`}
                    style={{ width: `${displayReport.severityPercent}%` }}
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Report Body Grid */}
          <div className="p-6 sm:p-8 space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {/* Symptoms */}
              <div className="bg-emerald-50/50 p-5 rounded-2xl border border-emerald-100 space-y-3">
                <div className="flex items-center gap-2 text-emerald-900 font-bold text-sm border-b border-emerald-200/80 pb-2">
                  <Bug className="w-4 h-4 text-emerald-700" />
                  <span>{t.symptoms}</span>
                </div>
                <ul className="space-y-2">
                  {(displayReport.symptoms || []).map((s, idx) => (
                    <li key={idx} className="flex items-start gap-2 text-xs text-emerald-950 font-medium">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-600 mt-1.5 shrink-0" />
                      <span>{s}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Chemical Treatments */}
              <div className="bg-amber-50/50 p-5 rounded-2xl border border-amber-100 space-y-3">
                <div className="flex items-center gap-2 text-amber-950 font-bold text-sm border-b border-amber-200/80 pb-2">
                  <Droplets className="w-4 h-4 text-amber-700" />
                  <span>{t.chemicalTreatments}</span>
                </div>
                <ul className="space-y-2">
                  {(displayReport.chemicalTreatments || []).map((ct, idx) => (
                    <li key={idx} className="flex items-start gap-2 text-xs text-amber-950 font-medium">
                      <span className="w-1.5 h-1.5 rounded-full bg-amber-600 mt-1.5 shrink-0" />
                      <span>{ct}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Organic Treatments */}
              <div className="bg-green-50/50 p-5 rounded-2xl border border-green-100 space-y-3">
                <div className="flex items-center gap-2 text-green-950 font-bold text-sm border-b border-green-200/80 pb-2">
                  <Leaf className="w-4 h-4 text-green-700" />
                  <span>{t.organicTreatments}</span>
                </div>
                <ul className="space-y-2">
                  {(displayReport.organicTreatments || []).map((ot, idx) => (
                    <li key={idx} className="flex items-start gap-2 text-xs text-green-950 font-medium">
                      <span className="w-1.5 h-1.5 rounded-full bg-green-600 mt-1.5 shrink-0" />
                      <span>{ot}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Preventive Measures & Extension Officer Alert */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="bg-emerald-900 text-white p-6 rounded-2xl space-y-3 shadow-md">
                <div className="flex items-center gap-2 font-bold text-sm text-emerald-200 border-b border-emerald-800 pb-2">
                  <ShieldAlert className="w-4 h-4 text-emerald-400" />
                  <span>{t.preventiveMeasures}</span>
                </div>
                <ul className="space-y-2">
                  {(displayReport.preventiveMeasures || []).map((pm, idx) => (
                    <li key={idx} className="flex items-start gap-2 text-xs text-emerald-100">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 mt-1.5 shrink-0" />
                      <span>{pm}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Officer Advisory Alert Box */}
              <div className="bg-red-50 border border-red-200 p-6 rounded-2xl space-y-3 flex flex-col justify-between">
                <div>
                  <div className="flex items-center gap-2 text-red-950 font-bold text-sm border-b border-red-200 pb-2 mb-3">
                    <UserCheck className="w-4 h-4 text-red-600" />
                    <span>Agricultural Extension Advisory</span>
                  </div>
                  <p className="text-xs text-red-900 leading-relaxed font-medium">
                    {displayReport.consultOfficerAlert}
                  </p>
                </div>

                <div className="pt-4 border-t border-red-200 flex items-center justify-between">
                  <span className="text-[11px] text-red-700 font-bold">
                    Need local officer assistance?
                  </span>
                  <button
                    onClick={handleDownloadPDF}
                    className="px-4 py-2 bg-emerald-700 hover:bg-emerald-800 text-white rounded-xl text-xs font-bold shadow flex items-center gap-1.5 transition-colors"
                  >
                    <Download className="w-4 h-4" />
                    <span>{t.downloadPDF}</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
