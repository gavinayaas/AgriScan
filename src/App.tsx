import React, { useState, useEffect } from 'react';
import {
  auth,
  onAuthStateChanged,
  db,
  collection,
  getDocs,
  addDoc,
  deleteDoc,
  doc,
  getDoc,
  query,
  where,
  orderBy
} from './firebase';
import { UserProfile, ScanReport, WeatherData, NotificationItem } from './types';
import { detectCurrentLocation } from './utils/locationHelper';
import { Navbar } from './components/Navbar';
import { AuthModal } from './components/AuthModal';
import { FarmerProfileModal } from './components/FarmerProfileModal';
import { CropScanner } from './components/CropScanner';
import { AIAssistant } from './components/AIAssistant';
import { WeatherRiskDashboard } from './components/WeatherRiskDashboard';
import { ScanHistory } from './components/ScanHistory';
import { DiseaseDatabase } from './components/DiseaseDatabase';
import { RegionalOutbreaks } from './components/RegionalOutbreaks';
import { NotificationsPanel } from './components/NotificationsPanel';

export default function App() {
  const [user, setUser] = useState<UserProfile | null>(null);
  const [activeTab, setActiveTab] = useState<string>('scan');
  const [isAuthModalOpen, setIsAuthModalOpen] = useState<boolean>(true);
  const [isProfileModalOpen, setIsProfileModalOpen] = useState<boolean>(false);
  const [currentLanguage, setCurrentLanguage] = useState<string>('English');
  const [weather, setWeather] = useState<WeatherData | null>(null);
  const [scans, setScans] = useState<ScanReport[]>([]);
  const [isNotificationsOpen, setIsNotificationsOpen] = useState<boolean>(false);

  // Notifications state with localStorage persistence
  const [notifications, setNotifications] = useState<NotificationItem[]>(() => {
    try {
      const cached = localStorage.getItem('agri_notifications');
      if (cached) {
        const parsed = JSON.parse(cached);
        if (Array.isArray(parsed) && parsed.length > 0) return parsed;
      }
    } catch (e) {
      console.warn('Could not load notifications from localStorage:', e);
    }
    return [
      {
        id: 'notif-1',
        title: 'High Humidity Fungal Alert',
        message: 'Moisture exceeds 80% in your region. Inspect lower leaves for early tomato/potato late blight.',
        type: 'weather',
        isRead: false,
        createdAt: '10m ago'
      },
      {
        id: 'notif-2',
        title: 'Nearby Outbreak: Rice Blast',
        message: 'New outbreak detected 25km away. Apply protective bio-fungicides immediately.',
        type: 'outbreak',
        isRead: false,
        createdAt: '1h ago'
      },
      {
        id: 'notif-3',
        title: 'Irrigation & Drip Reminder',
        message: 'Optimal morning soil moisture window open. Ensure drip cycle completes before 10 AM.',
        type: 'care',
        isRead: true,
        createdAt: '3h ago'
      }
    ];
  });

  // Sync notifications to localStorage whenever updated
  useEffect(() => {
    try {
      localStorage.setItem('agri_notifications', JSON.stringify(notifications));
    } catch (e) {
      console.warn('Could not save notifications to localStorage:', e);
    }
  }, [notifications]);

  // Listen to Firebase Auth state & fetch user farm profile
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (firebaseUser) => {
      if (firebaseUser) {
        let baseProf: UserProfile = {
          uid: firebaseUser.uid,
          email: firebaseUser.email || '',
          displayName: firebaseUser.displayName || 'Farmer',
          photoURL: firebaseUser.photoURL || undefined,
          farmName: 'Green Field Farm',
          farmSizeAcres: 5.0,
          soilType: 'Black Cotton Soil',
          irrigationType: 'Drip Irrigation System',
          farmerType: 'Organic Farmer',
          locationName: 'Central Agriculture Valley',
          primaryCrops: ['Tomato', 'Rice (Paddy)'],
          preferredLanguage: currentLanguage
        };

        // Try reading local storage cache first for instant render
        try {
          const cached = localStorage.getItem('agri_user_profile');
          if (cached) {
            const parsed = JSON.parse(cached);
            if (parsed && parsed.uid === firebaseUser.uid) {
              baseProf = { ...baseProf, ...parsed };
            }
          }
        } catch (e) {
          console.warn('Could not parse local user profile cache:', e);
        }

        setUser(baseProf);

        // Fetch latest Firestore profile document
        try {
          const userDocRef = doc(db, 'users', firebaseUser.uid);
          const docSnap = await getDoc(userDocRef);
          if (docSnap.exists()) {
            const fireData = docSnap.data();
            const mergedProf: UserProfile = {
              ...baseProf,
              displayName: fireData.displayName || baseProf.displayName,
              farmName: fireData.farmName || baseProf.farmName,
              farmSizeAcres: fireData.farmSizeAcres ?? baseProf.farmSizeAcres,
              soilType: fireData.soilType || baseProf.soilType,
              irrigationType: fireData.irrigationType || baseProf.irrigationType,
              farmerType: fireData.farmerType || baseProf.farmerType,
              locationName: fireData.locationName || baseProf.locationName,
              primaryCrops: fireData.primaryCrops || baseProf.primaryCrops
            };
            setUser(mergedProf);
            localStorage.setItem('agri_user_profile', JSON.stringify(mergedProf));
          }
        } catch (err) {
          console.warn('Firestore profile fetch notice:', err);
        }
        setIsAuthModalOpen(false);
      } else {
        // Check if there is a cached guest user profile in localStorage
        try {
          const cached = localStorage.getItem('agri_user_profile');
          if (cached) {
            const parsed = JSON.parse(cached);
            if (parsed && parsed.uid && parsed.uid.startsWith('guest-')) {
              setUser(parsed);
              setIsAuthModalOpen(false);
              return;
            }
          }
        } catch (e) {
          console.warn('Could not read cached user profile:', e);
        }
        setUser(null);
        setIsAuthModalOpen(true);
      }
    });
    return () => unsubscribe();
  }, []);

  // Fetch Weather Data
  const fetchWeather = async (lat?: number, lon?: number, city?: string) => {
    let targetLat = lat;
    let targetLon = lon;
    let targetCity = city;

    // On initial load without parameters, auto-detect location via GPS/IP
    if (targetLat === undefined && targetLon === undefined && !targetCity) {
      try {
        const detected = await detectCurrentLocation();
        targetLat = detected.lat;
        targetLon = detected.lon;
        targetCity = detected.city;
      } catch (err) {
        console.warn('Initial auto-location notice:', err);
      }
    }

    let url = '/api/weather?';
    const params: string[] = [];
    if (targetLat !== undefined && !isNaN(targetLat)) params.push(`lat=${targetLat}`);
    if (targetLon !== undefined && !isNaN(targetLon)) params.push(`lon=${targetLon}`);
    if (targetCity) params.push(`city=${encodeURIComponent(targetCity)}`);

    url += params.join('&');

    fetch(url)
      .then((res) => res.json())
      .then((data) => {
        setWeather(data);

        // Generate real weather notification if disease risk is High
        if (data && data.diseaseRisk === 'High') {
          const weatherNotifId = `weather-alert-${data.city || 'local'}`;
          setNotifications((prev) => {
            if ((prev || []).some((n) => n.id === weatherNotifId)) return prev;
            return [
              {
                id: weatherNotifId,
                title: `High Disease Risk: ${data.city || 'Farm Region'}`,
                message: `Humidity at ${data.humidity}% (${data.temperature}°C) increases fungal disease outbreak risk. Inspect crops immediately.`,
                type: 'weather',
                isRead: false,
                createdAt: 'Just now'
              },
              ...(prev || [])
            ];
          });
        }
      })
      .catch((err) => console.error('Error fetching weather:', err));
  };

  useEffect(() => {
    fetchWeather();
  }, []);

  // Load Saved Scans from Firestore or LocalStorage
  const loadSavedScans = async () => {
    try {
      if (user?.uid) {
        const fetchPromise = (async () => {
          const q = query(
            collection(db, 'scans'),
            where('userId', '==', user.uid)
          );
          const querySnapshot = await getDocs(q);
          const loaded: ScanReport[] = [];
          querySnapshot.forEach((docSnap) => {
            loaded.push({ id: docSnap.id, ...docSnap.data() } as ScanReport);
          });
          return loaded;
        })();

        // 3-second timeout guard to prevent 10s Firestore connection hanging
        const timeoutPromise = new Promise<ScanReport[]>((_, reject) =>
          setTimeout(() => reject(new Error('Firestore network timeout')), 3000)
        );

        const loaded = await Promise.race([fetchPromise, timeoutPromise]);
        if (loaded.length > 0) {
          setScans(loaded);
          return;
        }
      }

      // Local storage fallback
      const localData = localStorage.getItem('crop_scans_history');
      if (localData) {
        try {
          const parsed: ScanReport[] = JSON.parse(localData);
          if (Array.isArray(parsed) && parsed.length > 0) {
            const withIds = parsed.map((scan, idx) => ({
              ...scan,
              id: scan.id || `scan-local-${Date.now()}-${idx}`
            }));
            setScans(withIds);
            localStorage.setItem('crop_scans_history', JSON.stringify(withIds));
            return;
          }
        } catch (e) {
          console.warn('Local storage parse notice:', e);
        }
      }

      // Set initial sample scans with valid IDs if no scans exist
      const defaultInitialScans: ScanReport[] = [
        {
          id: 'sample-scan-1',
          cropName: 'Tomato',
          diseaseName: 'Tomato Early Blight',
          isHealthy: false,
          severity: 'High',
          severityPercent: 75,
          confidencePercent: 94,
          summary: 'Concentric dark target-like spots observed on lower foliage with chlorotic yellow halos. Fungal infection Alternaria solani.',
          symptoms: ['Brown target-ring leaf spots', 'Lower leaves turning yellow', 'Defoliation at plant base'],
          causes: ['High air humidity (>80%)', 'Fungal spore survival in soil debris'],
          chemicalTreatments: ['Mancozeb 75% WP @ 2g/L', 'Chlorothalonil @ 2g/L'],
          organicTreatments: ['Neem oil spray (5ml/L)', 'Trichoderma viride bio-fungicide'],
          preventiveMeasures: ['Crop rotation with non-solanaceous crops', 'Mulching to prevent soil splash'],
          consultOfficerAlert: 'Contact extension officer if early blight spreads to more than 15% of lower canopy.',
          createdAt: new Date(Date.now() - 86400000).toISOString(),
          imageUrl: 'https://images.unsplash.com/photo-1592417817098-8f3d6ef23a81?w=800&auto=format&fit=crop'
        },
        {
          id: 'sample-scan-2',
          cropName: 'Rice (Paddy)',
          diseaseName: 'Rice Blast',
          isHealthy: false,
          severity: 'Medium',
          severityPercent: 55,
          confidencePercent: 91,
          summary: 'Spindle-shaped diamond lesions with gray-white centers on leaf blades caused by Pyricularia oryzae.',
          symptoms: ['Diamond-shaped leaf spots', 'Lesions with gray centers and reddish borders'],
          causes: ['Excessive nitrogen fertilizer usage', 'Overnight dew on canopy'],
          chemicalTreatments: ['Tricyclazole 75% WP @ 0.6g/L', 'Isoprothiolane @ 1.5ml/L'],
          organicTreatments: ['Pseudomonas fluorescens @ 10g/L', 'Garlic extract spray'],
          preventiveMeasures: ['Avoid excess nitrogen fertilizer', 'Use resistant paddy seed varieties'],
          createdAt: new Date(Date.now() - 172800000).toISOString(),
          imageUrl: 'https://images.unsplash.com/photo-1536304929831-ee1ca9d44906?w=800&auto=format&fit=crop'
        },
        {
          id: 'sample-scan-3',
          cropName: 'Potato',
          diseaseName: 'Potato Late Blight',
          isHealthy: false,
          severity: 'Critical',
          severityPercent: 88,
          confidencePercent: 96,
          summary: 'Water-soaked dark brown leaf lesions rapidly expanding with white mildew growth on leaf undersides.',
          symptoms: ['Water-soaked dark patches', 'White fungal downy growth under leaves', 'Foul odor from decaying leaves'],
          causes: ['Cool temperatures (15-22°C) combined with prolonged high relative humidity (>90%)'],
          chemicalTreatments: ['Cymoxanil + Mancozeb @ 2g/L', 'Metalaxyl @ 2.5g/L'],
          organicTreatments: ['Copper hydroxide / Bordeaux mixture 1%', 'Bio-control Bacillus subtilis'],
          preventiveMeasures: ['Destroy infected haulms', 'Use certified disease-free seed tubers'],
          createdAt: new Date(Date.now() - 259200000).toISOString(),
          imageUrl: 'https://images.unsplash.com/photo-1518977676601-b53f82aba655?w=800&auto=format&fit=crop'
        }
      ];
      setScans(defaultInitialScans);
      localStorage.setItem('crop_scans_history', JSON.stringify(defaultInitialScans));
    } catch (err) {
      console.warn('Scan history loading error:', err);
    }
  };

  useEffect(() => {
    loadSavedScans();
  }, [user]);

  // Save scan callback
  const handleSaveScan = async (newScan: ScanReport) => {
    const scanWithId: ScanReport = {
      ...newScan,
      id: newScan.id || `scan-${Date.now()}-${Math.random().toString(36).substring(2, 7)}`
    };

    setScans((prev) => {
      const updated = [scanWithId, ...prev.filter((s) => s.id !== scanWithId.id)];
      try {
        localStorage.setItem('crop_scans_history', JSON.stringify(updated.slice(0, 30)));
      } catch (e) {
        console.warn('Local storage write issue:', e);
      }
      return updated;
    });

    // Generate real scan notification
    const scanNotif: NotificationItem = {
      id: `notif-scan-${Date.now()}`,
      title: `Diagnostic Alert: ${scanWithId.cropName}`,
      message: `${scanWithId.diseaseName} (${scanWithId.severity} severity) diagnosed. View management remedies.`,
      type: scanWithId.isHealthy ? 'care' : 'outbreak',
      isRead: false,
      createdAt: 'Just now'
    };
    setNotifications((prev) => [scanNotif, ...(prev || [])]);

    // Save to Firestore if user logged in
    if (user?.uid) {
      try {
        const docRef = await addDoc(collection(db, 'scans'), {
          ...scanWithId,
          userId: user.uid
        });
        // Update local state id to docRef.id if generated by Firestore
        if (docRef.id) {
          setScans((prev) =>
            (prev || []).map((s) => (s.id === scanWithId.id ? { ...s, id: docRef.id } : s))
          );
        }
      } catch (dbErr) {
        console.warn('Firestore scan save error:', dbErr);
      }
    }
  };

  const handleDeleteScan = async (id?: string) => {
    if (!id) return;

    setScans((prev) => {
      const updated = (prev || []).filter((s) => s.id !== id);
      try {
        localStorage.setItem('crop_scans_history', JSON.stringify(updated));
      } catch (e) {
        console.warn('Local storage delete write error:', e);
      }
      return updated;
    });

    if (user?.uid) {
      try {
        await deleteDoc(doc(db, 'scans', id));
      } catch (dbErr) {
        console.warn('Firestore scan delete error:', dbErr);
      }
    }
  };

  const handleOpenNotifications = () => {
    setIsNotificationsOpen(true);
    // Mark notifications read so the number badge disappears after reading
    setNotifications((prev) => (prev || []).map((n) => ({ ...n, isRead: true })));
  };

  const handleMarkAllRead = () => {
    setNotifications((prev) => (prev || []).map((n) => ({ ...n, isRead: true })));
  };

  const handleMarkAsRead = (id: string) => {
    setNotifications((prev) => (prev || []).map((n) => (n.id === id ? { ...n, isRead: true } : n)));
  };

  const handleDeleteNotification = (id: string) => {
    setNotifications((prev) => (prev || []).filter((n) => n.id !== id));
  };

  const handleClearAllNotifications = () => {
    setNotifications([]);
  };

  if (!user) {
    return (
      <AuthModal
        isOpen={true}
        onClose={() => {}}
        onSuccess={(loggedUser) => {
          setUser(loggedUser);
          setIsAuthModalOpen(false);
        }}
        currentLanguage={currentLanguage}
        hideCloseButton={true}
      />
    );
  }

  return (
    <div className="min-h-screen bg-[#F7F9F7] text-slate-800 font-sans selection:bg-emerald-200">
      {/* Navigation Header */}
      <Navbar
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        user={user}
        onOpenAuth={() => setIsAuthModalOpen(true)}
        onSignOut={() => {
          auth.signOut();
          setUser(null);
          localStorage.removeItem('agri_user_profile');
          setIsAuthModalOpen(true);
        }}
        weather={weather}
        currentLanguage={currentLanguage}
        setLanguage={setCurrentLanguage}
        unreadNotificationsCount={notifications.filter((n) => !n.isRead).length}
        onOpenNotifications={handleOpenNotifications}
        onOpenProfileModal={() => setIsProfileModalOpen(true)}
      />

      {/* Main View Switcher */}
      <main className="pb-16">
        {activeTab === 'scan' && (
          <CropScanner
            user={user}
            currentLanguage={currentLanguage}
            onSaveScan={handleSaveScan}
            locationName={user?.locationName || weather?.city || 'Farm Region'}
            weatherTemp={`${weather?.temperature || 28}°C`}
            weatherHumidity={`${weather?.humidity || 75}%`}
          />
        )}

        {activeTab === 'assistant' && (
          <AIAssistant
            currentLanguage={currentLanguage}
            userLocation={user?.locationName || weather?.city}
            cropContext={user?.primaryCrops?.join(', ') || 'Tomato & Rice'}
          />
        )}

        {activeTab === 'weather' && (
          <WeatherRiskDashboard
            weather={weather}
            onRefreshWeather={fetchWeather}
            currentLanguage={currentLanguage}
          />
        )}

        {activeTab === 'history' && (
          <ScanHistory
            scans={scans}
            onDeleteScan={handleDeleteScan}
            currentLanguage={currentLanguage}
            onSelectScanForView={() => setActiveTab('scan')}
          />
        )}

        {activeTab === 'database' && <DiseaseDatabase currentLanguage={currentLanguage} />}

        {activeTab === 'outbreaks' && <RegionalOutbreaks currentLanguage={currentLanguage} />}
      </main>

      {/* Footer */}
      <footer className="bg-emerald-950 text-emerald-300 py-8 border-t border-emerald-900 text-xs">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left">
          <div>
            <p className="font-extrabold text-white text-sm">Crop Disease Advisor AI</p>
            <p className="text-[11px] text-emerald-400 mt-0.5">
              Empowering global farmers with AI Vision Diagnostics, Weather Disease Forecasting, and Kisan Voice Assistant.
            </p>
          </div>
          <div className="text-[11px] text-emerald-400">
            © {new Date().getFullYear()} Precision Smart Farming Platform
          </div>
        </div>
      </footer>

      {/* Auth Modal */}
      <AuthModal
        isOpen={isAuthModalOpen}
        onClose={() => setIsAuthModalOpen(false)}
        onSuccess={(loggedUser) => setUser(loggedUser)}
        currentLanguage={currentLanguage}
      />

      {/* Farmer & Land Profile Modal */}
      <FarmerProfileModal
        isOpen={isProfileModalOpen}
        onClose={() => setIsProfileModalOpen(false)}
        user={user}
        onSaveProfile={(updated) => setUser(updated)}
        scansCount={scans.length}
      />

      {/* Notifications Drawer */}
      <NotificationsPanel
        isOpen={isNotificationsOpen}
        onClose={() => setIsNotificationsOpen(false)}
        notifications={notifications}
        onMarkAllAsRead={handleMarkAllRead}
        onMarkAsRead={handleMarkAsRead}
        onDeleteNotification={handleDeleteNotification}
        onClearAll={handleClearAllNotifications}
      />
    </div>
  );
}
