/**
 * שירות API - תקשורת עם השרת
 * ==============================
 * מכיל את כל הקריאות לשרת בצורה מסודרת ומטויפסת
 */

import axios, { AxiosError } from 'axios';
import type { LeadInput, PredictionResponse, ApiError } from '../types/index';

// כתובת בסיס של ה-API
const API_BASE_URL = 'http://localhost:8000'

// יצירת instance של axios עם הגדרות ברירת מחדל
const apiClient = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
  timeout: 30000, // 30 שניות timeout
});

// פונקציות עזר
/**
 * מעבד שגיאות API ומחזיר הודעה ברורה
 */
function handleApiError(error: unknown): never {
  if (axios.isAxiosError(error)) {
    const axiosError = error as AxiosError<ApiError>;
    
    if (axiosError.response) {
      // השרת החזיר שגיאה
      const message = axiosError.response.data?.detail || axiosError.response.statusText;
      throw new Error(`שגיאה מהשרת: ${message}`);
    } else if (axiosError.request) {
      // הבקשה נשלחה אבל לא התקבלה תשובה
      throw new Error('לא ניתן להתחבר לשרת. ודא שהשרת רץ על http://localhost:8000');
    } else {
      // שגיאה בהגדרת הבקשה
      throw new Error(`שגיאה: ${axiosError.message}`);
    }
  }
  
  // שגיאה כללית
  throw new Error('אירעה שגיאה לא צפויה');
}

// API Methods
/**
 * בודק את תקינות השרת
 */
export async function healthCheck(): Promise<{ status: string; message?: string }> {
  try {
    const response = await apiClient.get('/health');
    return response.data;
  } catch (error) {
    handleApiError(error);
  }
}

/**
 * מחזיר סטטיסטיקות על הנתונים ההיסטוריים
 */
export async function getStatistics(): Promise<{
  total_leads: number;
  success_rate: number;
  by_sector: Record<string, number>;
  by_location: Record<string, number>;
}> {
  try {
    const response = await apiClient.get('/stats');
    return response.data;
  } catch (error) {
    handleApiError(error);
  }
}

/**
 * שולח נתוני ליד ומקבל חיזוי הצלחה
 * @param leadData - נתוני הליד
 * @returns תחזית הצלחה עם אחוזים וניתוח
 */
export async function predictLeadSuccess(leadData: LeadInput): Promise<PredictionResponse> {
  try {
    console.log('🚀 שולח בקשה לשרת:', leadData);
    
    const response = await apiClient.post<PredictionResponse>('/predict', leadData);
    
    console.log('✅ התקבלה תשובה:', response.data);
    
    return response.data;
  } catch (error) {
    handleApiError(error);
  }
}

// ייצוא ברירת מחדל
export default {
  healthCheck,
  getStatistics,
  predictLeadSuccess,
};