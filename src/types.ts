export interface Pollutants {
  pm25: number;
  pm10: number;
  o3: number;
  no2: number;
  so2: number;
  co: number;
}

export interface LungMetrics {
  capacityImpact: string; // e.g. "Reduced by 5%"
  inflammationRisk: string; // e.g. "High"
  recoveryTime: string; // e.g. "48 hours"
  visualState: 'healthy' | 'irritated' | 'congested' | 'damaged';
}

export interface PublicHealth {
  hospitalAlert: string; // e.g. "Increased respiratory admissions"
  communityRisk: 'Low' | 'Moderate' | 'High' | 'Critical';
  schoolStatus: string; // e.g. "Outdoor activities suspended"
  vulnerableGroups: string; // e.g. "Elderly and children at high risk"
}

export interface LungHealthProfile {
  age: string;
  smokingStatus: 'Never' | 'Former' | 'Current';
  diseases: string[];
  activityLevel: 'Sedentary' | 'Moderate' | 'High';
  occupation: 'Indoor' | 'Outdoor';
  breathingIssues: string;
  additionalSymptoms: string;
}

export interface LungHealthReport {
  riskScore: number;
  complications: string[];
  personalizedAdvice: string;
  analysisDate: string;
}

export interface ExposureRecord {
  date: string;
  aqi: number;
  location: string;
}

export interface RiskAlerts {
  realTimeAlert: string;
  preventiveSuggestions: string[];
  maskRecommendation: string;
  outdoorActivityWarning: string;
}

export interface PublicAnalytics {
  totalAffected: number;
  categories: {
    healthy: number;
    mild: number;
    asthma: number;
    severe: number;
  };
}

export interface AQIData {
  aqi: number;
  location: string;
  status: 'Good' | 'Fair' | 'Moderate' | 'Poor' | 'Very Poor' | 'Severe';
  pollutants: Pollutants;
  oxygenQuality: string;
  healthImpact: string;
  lungMetrics: LungMetrics;
  publicHealth: PublicHealth;
  riskAlerts: RiskAlerts;
  recommendations: string[];
  lastUpdated: string;
  publicAnalytics?: PublicAnalytics;
}

export interface RouteStep {
  instruction: string;
  aqi: number;
  distance: string;
  lat: number;
  lng: number;
}

export interface AQIRoute {
  totalDistance: string;
  avgAqi: number;
  steps: RouteStep[];
  healthRisk: string;
  center: { lat: number; lng: number };
}
