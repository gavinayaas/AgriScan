export interface UserProfile {
  uid: string;
  email: string;
  displayName: string;
  photoURL?: string;
  farmName?: string;
  farmSizeAcres?: number;
  soilType?: string;
  irrigationType?: string;
  farmerType?: string;
  locationName?: string;
  preferredLanguage?: string;
  primaryCrops?: string[];
  createdAt?: string;
}

export interface ScanReport {
  id?: string;
  userId?: string;
  imageUrl: string;
  cropName: string;
  diseaseName: string;
  isHealthy: boolean;
  severity: 'Healthy' | 'Low' | 'Medium' | 'High' | 'Critical';
  severityPercent: number;
  confidencePercent: number;
  summary: string;
  symptoms: string[];
  causes: string[];
  chemicalTreatments: string[];
  organicTreatments: string[];
  preventiveMeasures: string[];
  consultOfficerAlert?: string;
  recommendedFertilizers?: string[];
  locationName?: string;
  weatherTemp?: string;
  weatherHumidity?: string;
  createdAt: string;
}

export interface DiseaseDatabaseItem {
  id: string;
  crop: string;
  diseaseName: string;
  scientificName: string;
  category: 'Fungal' | 'Bacterial' | 'Viral' | 'Nutrient Deficiency' | 'Pest Damage';
  severity: 'Low' | 'Medium' | 'High' | 'Critical';
  symptoms: string[];
  chemicalTreatments: string[];
  organicTreatments: string[];
  prevention: string[];
  imageUrl: string;
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  text: string;
  timestamp: string;
  isSpoken?: boolean;
}

export interface WeatherData {
  city: string;
  temperature: number;
  humidity: number;
  rain: number;
  windSpeed: number;
  uvIndex: number;
  airQuality: string;
  diseaseRisk: string;
  riskFactor: string;
  riskScore: number;
  forecast: Array<{
    date: string;
    tempMax: number;
    tempMin: number;
    precipitation: number;
  }>;
}

export interface OutbreakAlert {
  id: string;
  title?: string;
  diseaseName: string;
  severity: string;
  crop: string;
  affectedCrops?: string[];
  location: string;
  distanceKm: number;
  affectedFarmsCount: number;
  symptoms?: string[];
  advisory: string;
  preventiveAction?: string;
  reportedDate: string;
  region?: string;
  radiusKm?: number;
  affectedFarms?: number;
  dateReported?: string;
}

export interface NotificationItem {
  id: string;
  userId?: string;
  title: string;
  message: string;
  type: 'weather' | 'outbreak' | 'care' | 'general';
  isRead: boolean;
  createdAt: string;
}
