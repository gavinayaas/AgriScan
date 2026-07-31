import React, { useState } from 'react';
import {
  X,
  Sprout,
  Mail,
  Lock,
  User as UserIcon,
  MapPin,
  CheckCircle2,
  Sparkles,
  ShieldCheck,
  ArrowRight,
  ExternalLink
} from 'lucide-react';
import {
  auth,
  googleProvider,
  signInWithPopup,
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  doc,
  setDoc,
  db
} from '../firebase';
import { UserProfile } from '../types';
import farmingHeroImg from '../assets/images/farming_hero_login_1785342360895.jpg';

interface AuthModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccess: (user: UserProfile) => void;
  currentLanguage: string;
  hideCloseButton?: boolean;
}

export const AuthModal: React.FC<AuthModalProps> = ({
  isOpen,
  onClose,
  onSuccess,
  currentLanguage,
  hideCloseButton = false
}) => {
  const [isRegister, setIsRegister] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [displayName, setDisplayName] = useState('');
  const [locationName, setLocationName] = useState('Central Valley Region');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  if (!isOpen) return null;

  const handleEmailAuth = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      if (isRegister) {
        const userCred = await createUserWithEmailAndPassword(auth, email, password);
        const newUser: UserProfile = {
          uid: userCred.user.uid,
          email: userCred.user.email || email,
          displayName: displayName || 'Farmer',
          locationName,
          preferredLanguage: currentLanguage,
          primaryCrops: ['Tomato', 'Rice', 'Wheat'],
          createdAt: new Date().toISOString()
        };

        // Save profile to Firestore
        try {
          await setDoc(doc(db, 'users', userCred.user.uid), newUser);
        } catch (dbErr) {
          console.warn('Firestore write warning:', dbErr);
        }

        onSuccess(newUser);
      } else {
        const userCred = await signInWithEmailAndPassword(auth, email, password);
        const existingUser: UserProfile = {
          uid: userCred.user.uid,
          email: userCred.user.email || email,
          displayName: userCred.user.displayName || 'Farmer',
          locationName,
          preferredLanguage: currentLanguage
        };
        onSuccess(existingUser);
      }
      onClose();
    } catch (err: any) {
      console.error('Auth error:', err);
      setError(err.message || 'Authentication failed. Please check credentials.');
    } finally {
      setLoading(false);
    }
  };

  const handleGoogleSignIn = async () => {
    setError('');
    setLoading(true);
    try {
      const result = await signInWithPopup(auth, googleProvider);
      const googleUser = result.user;
      const userProf: UserProfile = {
        uid: googleUser.uid,
        email: googleUser.email || '',
        displayName: googleUser.displayName || 'Farmer',
        photoURL: googleUser.photoURL || undefined,
        locationName,
        preferredLanguage: currentLanguage,
        createdAt: new Date().toISOString()
      };

      try {
        await setDoc(doc(db, 'users', googleUser.uid), userProf, { merge: true });
      } catch (dbErr) {
        console.warn('Firestore write warning:', dbErr);
      }

      onSuccess(userProf);
      onClose();
    } catch (err: any) {
      console.warn('Google Auth notice:', err);
      const code = err?.code || '';
      if (code === 'auth/unauthorized-domain') {
        setError('Firebase Domain Authorization: Please add this domain to Firebase Console > Auth > Settings > Authorized Domains. Alternatively, use Email Login or Guest Access.');
      } else if (code === 'auth/operation-not-allowed') {
        setError('Google Sign-In is disabled in Firebase Console. Enable Google under Firebase Auth Providers or use Email / Guest login.');
      } else if (code === 'auth/network-request-failed' || String(err).includes('network-request-failed') || code === 'auth/popup-blocked') {
        setError('Browser iframe security prevented Google popups. Click "Open in New Tab" above or use Email / Guest access.');
      } else if (code === 'auth/popup-closed-by-user') {
        setError('Google sign-in popup was closed. Please try again or log in as Guest.');
      } else {
        setError(`Google Sign-In unavailable (${code || err?.message || 'Iframe restriction'}). You can log in with Email & Password or Explore as Guest.`);
      }
    } finally {
      setLoading(false);
    }
  };

  const handleGuestLogin = () => {
    const guestUser: UserProfile = {
      uid: 'guest-' + Date.now(),
      email: 'farmer.guest@cropadvisor.ai',
      displayName: 'Guest Farmer',
      locationName: 'Green Valley Agriculture Zone',
      preferredLanguage: currentLanguage,
      primaryCrops: ['Tomato', 'Rice', 'Maize']
    };
    try {
      localStorage.setItem('agri_user_profile', JSON.stringify(guestUser));
    } catch (e) {
      console.warn('Local storage write issue:', e);
    }
    onSuccess(guestUser);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-emerald-950 backdrop-blur-md animate-in fade-in overflow-y-auto">
      <div className="relative w-full max-w-4xl bg-white rounded-3xl shadow-2xl overflow-hidden grid grid-cols-1 md:grid-cols-2 border border-emerald-100 my-auto">
        {/* Close Button */}
        {!hideCloseButton && (
          <button
            onClick={onClose}
            className="absolute top-4 right-4 z-20 p-2 rounded-full bg-emerald-950/40 text-white hover:bg-emerald-900 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        )}

        {/* Left Side: Farming Hero Image & Highlights */}
        <div className="relative hidden md:flex flex-col justify-between p-8 bg-emerald-900 text-white overflow-hidden">
          <img
            src={farmingHeroImg}
            alt="Smart Precision Farming"
            className="absolute inset-0 w-full h-full object-cover opacity-35 mix-blend-overlay"
            referrerPolicy="no-referrer"
          />
          <div className="relative z-10">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-9 h-9 rounded-xl bg-emerald-400 text-emerald-950 flex items-center justify-center font-bold shadow-lg">
                <Sprout className="w-5 h-5" />
              </div>
              <span className="font-extrabold text-xl tracking-wide text-emerald-100">
                Crop Advisor
              </span>
            </div>
            <h2 className="text-2xl font-bold text-white leading-tight mb-2">
              Empowering Farmers with Real-Time AI Diagnostics
            </h2>
            <p className="text-xs text-emerald-200 leading-relaxed mb-6">
              Detect diseases early, get immediate treatment plans, weather risk alerts, and voice advice in your local language.
            </p>
          </div>

          <div className="relative z-10 space-y-3 bg-emerald-950/60 p-4 rounded-2xl border border-emerald-700/50 backdrop-blur-sm">
            <div className="flex items-start gap-2.5 text-xs text-emerald-100">
              <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
              <span>Real-time Gemini AI Vision model disease diagnosis</span>
            </div>
            <div className="flex items-start gap-2.5 text-xs text-emerald-100">
              <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
              <span>Kisan Voice AI Assistant in English, Hindi & 4+ languages</span>
            </div>
            <div className="flex items-start gap-2.5 text-xs text-emerald-100">
              <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
              <span>Secure Firestore scan history and downloadable PDF reports</span>
            </div>
          </div>
        </div>

        {/* Right Side: Auth Form */}
        <div className="p-6 sm:p-8 flex flex-col justify-center bg-emerald-50/40">
          <div className="mb-6">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-100 text-emerald-800 text-[11px] font-bold mb-2">
              <Sparkles className="w-3.5 h-3.5 text-emerald-600" />
              <span>Smart Farmer Access</span>
            </div>
            <h3 className="text-2xl font-extrabold text-emerald-950">
              {isRegister ? 'Create Farmer Account' : 'Welcome Back'}
            </h3>
            <p className="text-xs text-emerald-700 mt-1">
              {isRegister
                ? 'Register to save your farm history and receive weather risk alerts.'
                : 'Sign in to access your crop scan history and personalized advisories.'}
            </p>
          </div>

          {error && (
            <div className="mb-4 p-3 rounded-xl bg-red-50 border border-red-200 text-red-700 text-xs font-medium flex flex-col gap-2">
              <span>{error}</span>
              <button
                type="button"
                onClick={() => window.open(window.location.href, '_blank')}
                className="self-start inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-red-100 hover:bg-red-200 text-red-800 font-bold text-[11px] transition-colors"
              >
                <ExternalLink className="w-3.5 h-3.5 text-red-700" />
                <span>Open App in New Tab to Try Google Login</span>
              </button>
            </div>
          )}

          {/* Social Sign-In */}
          <button
            type="button"
            onClick={handleGoogleSignIn}
            disabled={loading}
            className="w-full flex items-center justify-center gap-3 py-2.5 px-4 rounded-xl border border-emerald-200 bg-white text-emerald-900 font-semibold text-xs shadow-sm hover:bg-emerald-50 transition-colors mb-4"
          >
            <svg className="w-4 h-4" viewBox="0 0 24 24">
              <path
                fill="#4285F4"
                d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
              />
              <path
                fill="#34A853"
                d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
              />
              <path
                fill="#FBBC05"
                d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z"
              />
              <path
                fill="#EA4335"
                d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z"
              />
            </svg>
            <span>Continue with Google</span>
          </button>

          <div className="relative flex items-center justify-center mb-4">
            <div className="border-t border-emerald-200 w-full" />
            <span className="bg-emerald-50/40 px-3 text-[11px] font-bold text-emerald-600 uppercase tracking-wider">
              Or
            </span>
          </div>

          <form onSubmit={handleEmailAuth} className="space-y-3">
            {isRegister && (
              <div>
                <label className="block text-[11px] font-bold text-emerald-900 mb-1">
                  Full Name
                </label>
                <div className="relative">
                  <UserIcon className="w-4 h-4 text-emerald-600 absolute left-3 top-3" />
                  <input
                    type="text"
                    required
                    value={displayName}
                    onChange={(e) => setDisplayName(e.target.value)}
                    placeholder="e.g. Ramesh Patel"
                    className="w-full pl-9 pr-3 py-2 text-xs bg-white border border-emerald-200 rounded-xl focus:ring-2 focus:ring-emerald-500 focus:outline-none"
                  />
                </div>
              </div>
            )}

            <div>
              <label className="block text-[11px] font-bold text-emerald-900 mb-1">
                Email Address
              </label>
              <div className="relative">
                <Mail className="w-4 h-4 text-emerald-600 absolute left-3 top-3" />
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="farmer@domain.com"
                  className="w-full pl-9 pr-3 py-2 text-xs bg-white border border-emerald-200 rounded-xl focus:ring-2 focus:ring-emerald-500 focus:outline-none"
                />
              </div>
            </div>

            <div>
              <label className="block text-[11px] font-bold text-emerald-900 mb-1">
                Password
              </label>
              <div className="relative">
                <Lock className="w-4 h-4 text-emerald-600 absolute left-3 top-3" />
                <input
                  type="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full pl-9 pr-3 py-2 text-xs bg-white border border-emerald-200 rounded-xl focus:ring-2 focus:ring-emerald-500 focus:outline-none"
                />
              </div>
            </div>

            {isRegister && (
              <div>
                <label className="block text-[11px] font-bold text-emerald-900 mb-1">
                  Farm Region / Location
                </label>
                <div className="relative">
                  <MapPin className="w-4 h-4 text-emerald-600 absolute left-3 top-3" />
                  <input
                    type="text"
                    value={locationName}
                    onChange={(e) => setLocationName(e.target.value)}
                    placeholder="e.g. Punjab Agricultural District"
                    className="w-full pl-9 pr-3 py-2 text-xs bg-white border border-emerald-200 rounded-xl focus:ring-2 focus:ring-emerald-500 focus:outline-none"
                  />
                </div>
              </div>
            )}

            <button
              type="submit"
              disabled={loading}
              className="w-full py-2.5 px-4 rounded-xl bg-emerald-600 text-white font-bold text-xs shadow-md hover:bg-emerald-700 transition-colors flex items-center justify-center gap-2 mt-2"
            >
              {loading ? (
                <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
              ) : (
                <>
                  <span>{isRegister ? 'Create Account' : 'Sign In to Platform'}</span>
                  <ArrowRight className="w-4 h-4" />
                </>
              )}
            </button>
          </form>

          {/* Toggle Register / Login */}
          <div className="mt-4 flex items-center justify-between text-xs">
            <button
              type="button"
              onClick={() => setIsRegister(!isRegister)}
              className="text-emerald-700 hover:text-emerald-900 font-semibold underline"
            >
              {isRegister ? 'Already registered? Sign In' : "Don't have an account? Register"}
            </button>
            <button
              type="button"
              onClick={handleGuestLogin}
              className="text-emerald-800 hover:text-emerald-950 font-extrabold flex items-center gap-1 bg-emerald-200/60 px-2.5 py-1 rounded-lg"
            >
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-700" />
              <span>Explore as Guest</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
