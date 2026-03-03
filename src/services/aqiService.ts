import { GoogleGenAI, Type } from "@google/genai";
import { AQIData, AQIRoute, LungHealthProfile, LungHealthReport, PublicAnalytics } from "../types";

const getAI = (useFallback = false) => {
  const fallbackKey = "AIzaSyD8hHN6T5oSXmVzph549lC064z9GRibWyk";
  const key = useFallback 
    ? fallbackKey 
    : (process.env.GEMINI_API_KEY || process.env.API_KEY || fallbackKey);
  return new GoogleGenAI({ apiKey: key });
};

let isDemoMode = false;

export const setDemoMode = (enabled: boolean) => {
  isDemoMode = enabled;
};

// Simple in-memory and localStorage cache
const CACHE_TTL = 15 * 60 * 1000; // 15 minutes

const getCachedData = <T>(key: string): T | null => {
  try {
    const cached = localStorage.getItem(`cache_${key}`);
    if (cached) {
      const { data, timestamp } = JSON.parse(cached);
      if (Date.now() - timestamp < CACHE_TTL) {
        return data;
      }
    }
  } catch (e) {
    console.error('Cache read error:', e);
  }
  return null;
};

const setCachedData = <T>(key: string, data: T) => {
  try {
    localStorage.setItem(`cache_${key}`, JSON.stringify({
      data,
      timestamp: Date.now()
    }));
  } catch (e) {
    console.error('Cache write error:', e);
  }
};

const MOCK_AQI_DATA: AQIData = {
  aqi: 42,
  location: "Nagpur, Maharashtra (Demo Mode)",
  status: "Good",
  pollutants: {
    pm25: 12.5,
    pm10: 25.0,
    o3: 35.2,
    no2: 10.1,
    so2: 5.4,
    co: 0.8
  },
  oxygenQuality: "98%",
  healthImpact: "Minimal impact. Air quality is considered satisfactory, and air pollution poses little or no risk.",
  lungMetrics: {
    capacityImpact: "None",
    inflammationRisk: "Low",
    recoveryTime: "Immediate",
    visualState: "healthy"
  },
  publicHealth: {
    hospitalAlert: "Normal",
    communityRisk: "Low",
    schoolStatus: "Open",
    vulnerableGroups: "No immediate risk"
  },
  riskAlerts: {
    realTimeAlert: "Safe for outdoor activities",
    preventiveSuggestions: ["Enjoy outdoor exercise", "Keep windows open for ventilation"],
    maskRecommendation: "Not required",
    outdoorActivityWarning: "None"
  },
  recommendations: [
    "Perfect time for outdoor yoga",
    "Great day for a morning run",
    "No special precautions needed"
  ],
  lastUpdated: new Date().toISOString()
};

const MOCK_PUBLIC_ANALYTICS: PublicAnalytics = {
  totalAffected: 1250,
  categories: {
    healthy: 1100,
    mild: 100,
    asthma: 40,
    severe: 10
  }
};

const fetchWithRetry = async <T>(fn: (ai: any) => Promise<T>, retries = 3, delay = 1000): Promise<T> => {
  try {
    return await fn(getAI());
  } catch (error: any) {
    const isQuotaError = 
      error?.message?.includes('429') || 
      error?.status === 'RESOURCE_EXHAUSTED' || 
      error?.code === 429 ||
      error?.message?.includes('quota');
    
    if (isQuotaError) {
      // Last resort: try with the hardcoded fallback key if we weren't already using it
      try {
        console.log('Quota hit, attempting last-resort fallback key...');
        return await fn(getAI(true));
      } catch (fallbackError) {
        const quotaError = new Error('QUOTA_EXHAUSTED');
        (quotaError as any).status = 429;
        throw quotaError;
      }
    }

    if (retries > 0) {
      await new Promise(resolve => setTimeout(resolve, delay));
      return fetchWithRetry(fn, retries - 1, delay * 2);
    }
    throw error;
  }
};

export const getAQIData = async (location: string, profile?: { age: string, condition: string }): Promise<AQIData> => {
  if (isDemoMode) return { ...MOCK_AQI_DATA, location: `${location} (Demo Mode)`, publicAnalytics: MOCK_PUBLIC_ANALYTICS };

  const cacheKey = `aqi_${location}_${profile?.age}_${profile?.condition}`;
  const cached = getCachedData<AQIData>(cacheKey);
  if (cached) return cached;

  const data = await fetchWithRetry(async (ai) => {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: `Fetch or estimate current real-time Air Quality Index (AQI) data for ${location}. 
      Include PM2.5, PM10, O3, NO2, SO2, CO levels. 
      Also estimate Oxygen Quality (as a percentage or descriptive quality), 
      Lung Impact (detailed medical description), and health recommendations.
      ${profile ? `Consider a user who is ${profile.age} years old with ${profile.condition} as a pre-existing condition.` : ''}
      Provide specific Lung Metrics: capacity impact, inflammation risk, recovery time, and a visual state (healthy, irritated, congested, damaged).
      Also provide Public Health data: hospital alert status, community risk level, school/outdoor activity status, and vulnerable groups at risk.
      Additionally, provide anonymized population analytics for this location: total affected people and counts for Healthy, Mild, Asthma, and Severe categories.`,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            aqi: { type: Type.NUMBER },
            location: { type: Type.STRING },
            status: { type: Type.STRING, description: "Good, Fair, Moderate, Poor, Very Poor, Severe" },
            pollutants: {
              type: Type.OBJECT,
              properties: {
                pm25: { type: Type.NUMBER },
                pm10: { type: Type.NUMBER },
                o3: { type: Type.NUMBER },
                no2: { type: Type.NUMBER },
                so2: { type: Type.NUMBER },
                co: { type: Type.NUMBER },
              },
              required: ["pm25", "pm10", "o3", "no2", "so2", "co"]
            },
            oxygenQuality: { type: Type.STRING },
            healthImpact: { type: Type.STRING },
            lungMetrics: {
              type: Type.OBJECT,
              properties: {
                capacityImpact: { type: Type.STRING },
                inflammationRisk: { type: Type.STRING },
                recoveryTime: { type: Type.STRING },
                visualState: { type: Type.STRING, description: "healthy, irritated, congested, damaged" }
              },
              required: ["capacityImpact", "inflammationRisk", "recoveryTime", "visualState"]
            },
            publicHealth: {
              type: Type.OBJECT,
              properties: {
                hospitalAlert: { type: Type.STRING },
                communityRisk: { type: Type.STRING, description: "Low, Moderate, High, Critical" },
                schoolStatus: { type: Type.STRING },
                vulnerableGroups: { type: Type.STRING }
              },
              required: ["hospitalAlert", "communityRisk", "schoolStatus", "vulnerableGroups"]
            },
            riskAlerts: {
              type: Type.OBJECT,
              properties: {
                realTimeAlert: { type: Type.STRING },
                preventiveSuggestions: { type: Type.ARRAY, items: { type: Type.STRING } },
                maskRecommendation: { type: Type.STRING },
                outdoorActivityWarning: { type: Type.STRING }
              },
              required: ["realTimeAlert", "preventiveSuggestions", "maskRecommendation", "outdoorActivityWarning"]
            },
            recommendations: { type: Type.ARRAY, items: { type: Type.STRING } },
            lastUpdated: { type: Type.STRING },
            publicAnalytics: {
              type: Type.OBJECT,
              properties: {
                totalAffected: { type: Type.NUMBER },
                categories: {
                  type: Type.OBJECT,
                  properties: {
                    healthy: { type: Type.NUMBER },
                    mild: { type: Type.NUMBER },
                    asthma: { type: Type.NUMBER },
                    severe: { type: Type.NUMBER }
                  },
                  required: ["healthy", "mild", "asthma", "severe"]
                }
              },
              required: ["totalAffected", "categories"]
            }
          },
          required: ["aqi", "location", "status", "pollutants", "oxygenQuality", "healthImpact", "lungMetrics", "publicHealth", "riskAlerts", "recommendations", "lastUpdated", "publicAnalytics"]
        }
      }
    });

    return JSON.parse(response.text || "{}") as AQIData;
  });

  setCachedData(cacheKey, data);
  return data;
};

export const analyzeLungHealth = async (profile: LungHealthProfile, currentAqi: number): Promise<LungHealthReport> => {
  if (isDemoMode) return {
    riskScore: 15,
    complications: ["None expected under current conditions"],
    personalizedAdvice: "Your lung health profile looks excellent. Continue maintaining your active lifestyle.",
    analysisDate: new Date().toLocaleDateString()
  };

  const cacheKey = `lung_${JSON.stringify(profile)}_${currentAqi}`;
  const cached = getCachedData<LungHealthReport>(cacheKey);
  if (cached) return cached;

  const data = await fetchWithRetry(async (ai) => {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: `Analyze the lung health risk for a user with the following profile:
      Age: ${profile.age}
      Smoking Status: ${profile.smokingStatus}
      Existing Diseases: ${profile.diseases.join(', ')}
      Activity Level: ${profile.activityLevel}
      Occupation: ${profile.occupation}
      Breathing Issues: ${profile.breathingIssues}
      Additional Symptoms: ${profile.additionalSymptoms}
      Current Ambient AQI: ${currentAqi}
      
      Provide a medical-style report card with a risk score (0-100), possible complications, and personalized advice.`,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            riskScore: { type: Type.NUMBER },
            complications: { type: Type.ARRAY, items: { type: Type.STRING } },
            personalizedAdvice: { type: Type.STRING },
            analysisDate: { type: Type.STRING }
          },
          required: ["riskScore", "complications", "personalizedAdvice", "analysisDate"]
        }
      }
    });

    return JSON.parse(response.text || "{}") as LungHealthReport;
  });

  setCachedData(cacheKey, data);
  return data;
};

export const getPublicHealthAnalytics = async (location: string): Promise<PublicAnalytics> => {
  if (isDemoMode) return MOCK_PUBLIC_ANALYTICS;

  const cacheKey = `public_${location}`;
  const cached = getCachedData<PublicAnalytics>(cacheKey);
  if (cached) return cached;

  const data = await fetchWithRetry(async (ai) => {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: `Provide anonymized public health analytics for ${location} regarding air pollution impact.
      Estimate the number of affected people and group them into categories: Healthy, Mild Respiratory, Asthma, Severe.`,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            totalAffected: { type: Type.NUMBER },
            categories: {
              type: Type.OBJECT,
              properties: {
                healthy: { type: Type.NUMBER },
                mild: { type: Type.NUMBER },
                asthma: { type: Type.NUMBER },
                severe: { type: Type.NUMBER }
              },
              required: ["healthy", "mild", "asthma", "severe"]
            }
          },
          required: ["totalAffected", "categories"]
        }
      }
    });

    return JSON.parse(response.text || "{}") as PublicAnalytics;
  });

  setCachedData(cacheKey, data);
  return data;
};

export const getShortestAQIPath = async (from: string, to: string): Promise<AQIRoute> => {
  if (isDemoMode) return {
    totalDistance: "12.5 km",
    avgAqi: 45,
    steps: [
      { instruction: "Start from origin", aqi: 40, distance: "0 km", lat: 21.1458, lng: 79.0882 },
      { instruction: "Head north on Main St", aqi: 45, distance: "5 km", lat: 21.1658, lng: 79.0882 },
      { instruction: "Arrive at destination", aqi: 50, distance: "7.5 km", lat: 21.1858, lng: 79.0882 }
    ],
    center: { lat: 21.1658, lng: 79.0882 },
    healthRisk: "Low risk journey"
  };

  const cacheKey = `path_${from}_${to}`;
  const cached = getCachedData<AQIRoute>(cacheKey);
  if (cached) return cached;

  const data = await fetchWithRetry(async (ai) => {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: `Find the best travel route from ${from} to ${to} that minimizes exposure to high AQI. 
      Provide a step-by-step path with estimated AQI at each stage. 
      Crucially, for each step, include the latitude (lat) and longitude (lng) coordinates. 
      Also provide a central coordinate (center) for the map view.
      Include total distance and an overall health risk assessment for the journey.`,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            totalDistance: { type: Type.STRING },
            avgAqi: { type: Type.NUMBER },
            steps: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  instruction: { type: Type.STRING },
                  aqi: { type: Type.NUMBER },
                  distance: { type: Type.STRING },
                  lat: { type: Type.NUMBER },
                  lng: { type: Type.NUMBER }
                },
                required: ["instruction", "aqi", "distance", "lat", "lng"]
              }
            },
            center: {
              type: Type.OBJECT,
              properties: {
                lat: { type: Type.NUMBER },
                lng: { type: Type.NUMBER }
              },
              required: ["lat", "lng"]
            },
            healthRisk: { type: Type.STRING }
          },
          required: ["totalDistance", "avgAqi", "steps", "healthRisk", "center"]
        }
      }
    });

    return JSON.parse(response.text || "{}") as AQIRoute;
  });

  setCachedData(cacheKey, data);
  return data;
};
