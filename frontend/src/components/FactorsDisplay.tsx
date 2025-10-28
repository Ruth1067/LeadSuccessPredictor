// /**
//  * קומפוננטת תצוגת הגורמים המשפיעים
//  * ====================================
//  * מציגה רשימת כרטיסים עם הגורמים המשפיעים ביותר על התחזית
//  */

// import type { FactorsDisplayProps, Factor } from '@types/index';

// export default function FactorsDisplay({ factors }: FactorsDisplayProps) {
//   // ============================================
//   // פונקציות עזר
//   // ============================================
  
//   /**
//    * מחזיר צבע לפי רמת ההשפעה
//    */
//   const getImpactColor = (impact: string): string => {
//     switch (impact) {
//       case 'גבוהה':
//         return '#4caf50'; // ירוק
//       case 'בינונית':
//         return '#ff9800'; // כתום
//       case 'נמוכה':
//         return '#f44336'; // אדום
//       default:
//         return '#667eea'; // כחול ברירת מחדל
//     }
//   };

//   /**
//    * מחזיר אייקון לפי רמת ההשפעה
//    */
//   const getImpactIcon = (impact: string): string => {
//     switch (impact) {
//       case 'גבוהה':
//         return '🔥';
/**
 * קומפוננטת תצוגת הגורמים המשפיעים
 * ====================================
 * מציגה רשימת כרטיסים עם הגורמים המשפיעים ביותר על התחזית
 */

import type { FactorsDisplayProps, Factor } from '../types/index';
import React from 'react';

export default function FactorsDisplay({ factors }: FactorsDisplayProps) {
  // ============================================
  // פונקציות עזר
  // ============================================
  
  /**
   * מחזיר צבע לפי רמת ההשפעה
   */
  const getImpactColor = (impact: string): string => {
    switch (impact) {
      case 'גבוהה':
        return '#4caf50'; // ירוק
      case 'בינונית':
        return '#ff9800'; // כתום
      case 'נמוכה':
        return '#f44336'; // אדום
      default:
        return '#667eea'; // כחול ברירת מחדל
    }
  };

  /**
   * מחזיר אייקון לפי רמת ההשפעה
   */
  const getImpactIcon = (impact: string): string => {
    switch (impact) {
      case 'גבוהה':
        return '🔥';
      case 'בינונית':
        return '⚡';
      case 'נמוכה':
        return '💡';
      default:
        return '📌';
    }
  };

  // ============================================
  // Render
  // ============================================
  
  if (!factors || factors.length === 0) {
    return (
      <div className="card">
        <p style={{ textAlign: 'center', color: '#666' }}>
          אין נתוני גורמים להצגה
        </p>
      </div>
    );
  }

  return (
    <div className="card">
      <h2 style={{ marginBottom: '20px', color: '#667eea' }}>
        🎯 הגורמים המשפיעים ביותר
      </h2>

      <div className="factors">
        {factors.map((factor: Factor, index: number) => (
          <div
            key={index}
            className="factor-item"
            style={{
              borderRightColor: getImpactColor(factor.impact)
            }}
          >
            <h4>
              <span
                className="factor-score"
                style={{
                  background: getImpactColor(factor.impact)
                }}
              >
                {factor.score}/10
              </span>
              {getImpactIcon(factor.impact)} {factor.factor}
            </h4>
            <p style={{ color: '#666', marginTop: '5px' }}>
              השפעה: <strong style={{ color: getImpactColor(factor.impact) }}>
                {factor.impact}
              </strong>
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}