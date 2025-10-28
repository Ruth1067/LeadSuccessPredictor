/**
 * קומפוננטת תוצאת החיזוי הראשית
 * ==================================
 * מציגה את אחוז ההצלחה הצפוי עם אינדיקציה ויזואלית
 */

import type { PredictionResultProps } from '../types/index';
import React from 'react';

export default function PredictionResult({ prediction }: PredictionResultProps) {
  // ============================================
  // פונקציות עזר
  // ============================================
  
  /**
   * מחזיר הודעה מתאימה לפי אחוז ההצלחה
   */
  const getSuccessMessage = (percent: number): string => {
    if (percent >= 70) {
      return '🎉 סיכוי גבוה להצלחה!';
    } else if (percent >= 40) {
      return '⚖️ סיכוי בינוני להצלחה';
    } else {
      return '⚠️ סיכוי נמוך להצלחה';
    }
  };

  /**
   * מחזיר צבע רקע לפי אחוז ההצלחה
   */
  const getBackgroundGradient = (percent: number): string => {
    if (percent >= 70) {
      return 'linear-gradient(135deg, #11998e 0%, #38ef7d 100%)'; // ירוק
    } else if (percent >= 40) {
      return 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)'; // ורוד
    } else {
      return 'linear-gradient(135deg, #fa709a 0%, #fee140 100%)'; // כתום-אדום
    }
  };

  // ============================================
  // Render
  // ============================================
  
  return (
    <div
      className="card result"
      style={{
        background: getBackgroundGradient(prediction.probability_success_percent)
      }}
    >
      <h2>📊 תחזית הצלחה</h2>
      
      <h2 style={{ fontSize: '4em', margin: '20px 0' }}>
        {prediction.probability_success_percent.toFixed(1)}%
      </h2>
      
      <p style={{ fontSize: '1.3em' }}>
        {getSuccessMessage(prediction.probability_success_percent)}
      </p>

      {/* סרגל התקדמות ויזואלי (אופציונלי) */}
      <div
        style={{
          width: '100%',
          height: '20px',
          background: 'rgba(255,255,255,0.3)',
          borderRadius: '10px',
          marginTop: '20px',
          overflow: 'hidden'
        }}
      >
        <div
          style={{
            width: `${prediction.probability_success_percent}%`,
            height: '100%',
            background: 'rgba(255,255,255,0.8)',
            borderRadius: '10px',
            transition: 'width 1s ease-out'
          }}
        />
      </div>
    </div>
  );
}