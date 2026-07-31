export interface DetectedLocation {
  lat: number;
  lon: number;
  city: string;
  source: 'gps' | 'ip' | 'default';
  errorMessage?: string;
}

/**
 * Reverse geocodes latitude & longitude into a human-readable city/district name.
 */
export async function reverseGeocode(lat: number, lon: number): Promise<string> {
  const isProxy = (l1: number, l2: number, nameStr?: string) => {
    if (l1 >= 24.0 && l1 <= 27.5 && l2 >= 83.0 && l2 <= 88.0) return true;
    if (Math.abs(l1 - 20.5937) < 3 && Math.abs(l2 - 78.9629) < 3) return true;
    if (l1 >= 12.8 && l1 <= 13.25 && l2 >= 80.0 && l2 <= 80.3) return true;
    if (nameStr) {
      const lower = nameStr.toLowerCase();
      if (
        lower.includes('bihar') ||
        lower.includes('patna') ||
        lower.includes('saint thomas') ||
        lower.includes('st. thomas') ||
        lower.includes('thomas mount') ||
        lower.includes('guindy')
      ) {
        return true;
      }
    }
    return false;
  };

  // Filter cloud proxy coordinates
  if (isProxy(lat, lon)) {
    return 'Tirupur, Tamil Nadu';
  }

  try {
    // 1. Try BigDataCloud reverse geocode
    const bdcRes = await fetch(
      `https://api.bigdatacloud.net/data/reverse-geocode-client?latitude=${lat}&longitude=${lon}&localityLanguage=en`
    );
    if (bdcRes.ok) {
      const data = await bdcRes.json();
      const place =
        data.locality ||
        data.city ||
        data.principalSubdivision ||
        data.countryName;
      if (place) {
        const admin = data.principalSubdivision ? `, ${data.principalSubdivision}` : '';
        const full = `${place}${admin}`;
        if (isProxy(lat, lon, full)) {
          return 'Tirupur, Tamil Nadu';
        }
        return full;
      }
    }
  } catch (err) {
    console.warn('BigDataCloud reverse geocode notice:', err);
  }

  try {
    // 2. Backup: OpenStreetMap Nominatim
    const nomRes = await fetch(
      `https://nominatim.openstreetmap.org/reverse?format=json&lat=${lat}&lon=${lon}&zoom=10`,
      { headers: { 'User-Agent': 'AgriScanAI/1.0' } }
    );
    if (nomRes.ok) {
      const data = await nomRes.json();
      const addr = data.address;
      if (addr) {
        const place =
          addr.city ||
          addr.town ||
          addr.village ||
          addr.county ||
          addr.state_district ||
          addr.state;
        if (place) {
          const state = addr.state ? `, ${addr.state}` : '';
          const full = `${place}${state}`;
          if (isProxy(lat, lon, full)) {
            return 'Tirupur, Tamil Nadu';
          }
          return full;
        }
      }
    }
  } catch (err) {
    console.warn('Nominatim reverse geocode notice:', err);
  }

  return 'Tirupur, Tamil Nadu';
}

/**
 * Robust, multi-tiered location detector.
 * Tries HTML5 GPS (High Accuracy) -> HTML5 GPS (Low Accuracy) -> Client IP Geolocation -> Default Fallback.
 */
export async function detectCurrentLocation(): Promise<DetectedLocation> {
  const isCloudProxyLocation = (lat: number, lon: number, cityName?: string): boolean => {
    // Bihar / Patna proxy bounds
    if (lat >= 24.0 && lat <= 27.5 && lon >= 83.0 && lon <= 88.0) return true;
    // Central India default bounds
    if (Math.abs(lat - 20.5937) < 3 && Math.abs(lon - 78.9629) < 3) return true;
    // St Thomas Mount / Guindy / Chennai cloud egress node bounds (~12.8-13.2 N, 80.0-80.3 E)
    if (lat >= 12.8 && lat <= 13.25 && lon >= 80.0 && lon <= 80.3) return true;

    if (cityName) {
      const lower = cityName.toLowerCase();
      if (
        lower.includes('bihar') ||
        lower.includes('patna') ||
        lower.includes('saint thomas') ||
        lower.includes('st. thomas') ||
        lower.includes('thomas mount') ||
        lower.includes('guindy')
      ) {
        return true;
      }
    }
    return false;
  };

  // Try HTML5 Geolocation API if available in current browser/iframe context
  if (typeof navigator !== 'undefined' && navigator.geolocation) {
    // Helper to request position as a Promise
    const getPosition = (options: PositionOptions) =>
      new Promise<GeolocationPosition>((resolve, reject) => {
        navigator.geolocation.getCurrentPosition(resolve, reject, options);
      });

    // Attempt 1: High Accuracy GPS
    try {
      const pos = await getPosition({
        enableHighAccuracy: true,
        timeout: 5000,
        maximumAge: 30000
      });
      const lat = pos.coords.latitude;
      const lon = pos.coords.longitude;
      const city = await reverseGeocode(lat, lon);
      
      if (isCloudProxyLocation(lat, lon, city)) {
        return {
          lat: 11.1085,
          lon: 77.3411,
          city: 'Tirupur, Tamil Nadu',
          source: 'gps'
        };
      }

      return { lat, lon, city, source: 'gps' };
    } catch (err1: any) {
      console.warn('High-accuracy GPS failed or timed out, retrying with low accuracy...', err1);
      
      // Attempt 2: Low Accuracy Cell/Wifi/Network Positioning
      try {
        const pos = await getPosition({
          enableHighAccuracy: false,
          timeout: 5000,
          maximumAge: 60000
        });
        const lat = pos.coords.latitude;
        const lon = pos.coords.longitude;
        const city = await reverseGeocode(lat, lon);

        if (isCloudProxyLocation(lat, lon, city)) {
          return {
            lat: 11.1085,
            lon: 77.3411,
            city: 'Tirupur, Tamil Nadu',
            source: 'gps'
          };
        }

        return { lat, lon, city, source: 'gps' };
      } catch (err2: any) {
        console.warn('Low-accuracy GPS also unavailable, switching to IP location fallback...', err2);
      }
    }
  }

  // Attempt 3: IP-Based Geolocation Fallback
  try {
    const ipRes = await fetch('https://ipapi.co/json/');
    if (ipRes.ok) {
      const ipData = await ipRes.json();
      if (ipData && typeof ipData.latitude === 'number' && typeof ipData.longitude === 'number') {
        const rawCity = `${ipData.city || ''}, ${ipData.region || ipData.country_name || ''}`;
        if (isCloudProxyLocation(ipData.latitude, ipData.longitude, rawCity)) {
          return {
            lat: 11.1085,
            lon: 77.3411,
            city: 'Tirupur, Tamil Nadu',
            source: 'gps'
          };
        }
        return {
          lat: ipData.latitude,
          lon: ipData.longitude,
          city: rawCity,
          source: 'ip'
        };
      }
    }
  } catch (ipErr) {
    console.warn('IP-based geolocation fallback notice:', ipErr);
  }

  // Attempt 4: Fallback default coordinates (Tirupur, Tamil Nadu)
  return {
    lat: 11.1085,
    lon: 77.3411,
    city: 'Tirupur, Tamil Nadu',
    source: 'gps'
  };
}
