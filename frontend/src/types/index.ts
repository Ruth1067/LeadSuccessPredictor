/**
 * הגדרות טיפוסים עבור מערכת חיזוי הצלחת לידים
 * ================================================
 */

// ============================================
// טיפוסי קלט (Input)
// ============================================

/**
 * נתוני הליד שנשלחים לשרת
 */
export interface LeadInput {
    Sector_ID: number;
    Geographice_Location_ID: number;
    City_ID: number;
    Lead_Managment_Comment_ID: number;
    MeetingDate: string; // ISO format: "2025-09-30T12:33:37"
  }
  
  /**
   * נתוני הטופס (זהה ל-LeadInput אבל עם ערכים אופציונליים למצב התחלתי)
   */
  export interface LeadFormData {
    Sector_ID: string;
    Geographice_Location_ID: string;
    City_ID: string;
    Lead_Managment_Comment_ID: string;
    MeetingDate: string;
  }
  
  // ============================================
  // טיפוסי פלט (Output)
  // ============================================
  
  /**
   * גורם בודד שמשפיע על התחזית
   */
  export interface Factor {
    factor: string;           // שם הגורם (למשל: "תחום הפעילות")
    impact: string;           // רמת ההשפעה: "גבוהה" | "בינונית" | "נמוכה"
    score: number;            // ציון 1-10
  }
  
  /**
   * תובנות על מועד הפגישה
   */
  export interface MeetingInsights {
    timing_quality: string;   // איכות התזמון: "מצוין" | "טוב" | "בינוני" | "גרוע"
    recommendation: string;   // המלצה טקסטואלית
  }
  
  /**
   * תוצאת החיזוי המלאה מהשרת
   */
  export interface PredictionResponse {
    probability_success_percent: number;  // אחוז הצלחה 0-100
    top_factors: Factor[];                // הגורמים המשפיעים ביותר
    meeting_insights: MeetingInsights;    // תובנות על הפגישה
  }
  
  // ============================================
  // טיפוסי UI
  // ============================================
  
  /**
   * נתוני גרף (לשימוש ב-Recharts)
   */
  export interface ChartData {
    name: string;     // שם הגורם
    score: number;    // הציון
    impact: string;   // רמת ההשפעה
  }
  
  /**
   * קטגוריות איכות תזמון (לצביעה)
   */
  export type TimingQuality = 'מצוין' | 'טוב' | 'בינוני' | 'גרוע';
  
  // ============================================
  // טיפוסי שגיאות
  // ============================================
  
  /**
   * שגיאה מהשרת
   */
  export interface ApiError {
    detail: string;
    status?: number;
  }
  
  // ============================================
  // טיפוסי Props לקומפוננטות
  // ============================================
  
  /**
   * Props עבור LeadForm
   */
  export interface LeadFormProps {
    onSubmit: (data: LeadInput) => Promise<void>;
    loading: boolean;
    error: string | null;
    onReset: () => void;
  }
  
  /**
   * Props עבור PredictionResult
   */
  export interface PredictionResultProps {
    prediction: PredictionResponse;
  }
  
  /**
   * Props עבור FactorsDisplay
   */
  export interface FactorsDisplayProps {
    factors: Factor[];
  }
  
  /**
   * Props עבור FactorsChart
   */
  export interface FactorsChartProps {
    factors: Factor[];
  }
  
  /**
   * Props עבור MeetingInsights
   */
  export interface MeetingInsightsProps {
    insights: MeetingInsights;
  }