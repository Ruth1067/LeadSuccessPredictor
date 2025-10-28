/**
 * קומפוננטת תובנות הפגישה
 * =========================
 * מציגה ניתוח והמלצות לגבי מועד הפגישה
 */

import type { MeetingInsightsProps, TimingQuality } from '../types/index';
import React from 'react';

export default function MeetingInsights({ insights }: MeetingInsightsProps) {
  // ============================================
  // פונקציות עזר
  // ============================================
  
  /**
   * מחזיר את הקלאס המתאים לאיכות התזמון
   */
  const getTimingClass = (quality: string): string => {
    const qualityMap: Record<string, string> = {
      'מצוין': 'timing-excellent',
      'טוב': 'timing-good',
      'בינוני': 'timing-medium',
      'גרוע': 'timing-poor'
    };
    
    return qualityMap[quality] || 'timing-medium';
  };

  /**
   * מחזיר אייקון לפי איכות התזמון
   */
  const getTimingIcon = (quality: string): string => {
    const iconMap: Record<string, string> = {
      'מצוין': '⭐',
      'טוב': '✅',
      'בינוני': '⚠️',
      'גרוע': '❌'
    };
    
    return iconMap[quality] || '📌';
  };

  /**
   * מחזיר צבע רקע לפי איכות התזמון
   */
  const getTimingBackgroundColor = (quality: string): string => {
    const colorMap: Record<string, string> = {
      'מצוין': '#e8f5e9',
      'טוב': '#e3f2fd',
      'בינוני': '#fff3e0',
      'גרוע': '#ffebee'
    };
    
    return colorMap[quality] || '#f5f5f5';
  };

  /**
   * מחזיר צבע גבול לפי איכות התזמון
   */
  const getTimingBorderColor = (quality: string): string => {
    const colorMap: Record<string, string> = {
      'מצוין': '#4caf50',
      'טוב': '#2196f3',
      'בינוני': '#ff9800',
      'גרוע': '#f44336'
    };
    
    return colorMap[quality] || '#9e9e9e';
  };

  // ============================================
  // Render
  // ============================================
  
  if (!insights) {
    return null;
  }

  const timingQuality = insights.timing_quality;

  return (
    <div
      className="meeting-insights"
      style={{
        backgroundColor: getTimingBackgroundColor(timingQuality),
        borderRightColor: getTimingBorderColor(timingQuality)
      }}
    >
      <h3 style={{ color: getTimingBorderColor(timingQuality), marginBottom: '15px' }}>
        🕐 ניתוח מועד הפגישה
      </h3>

      <div style={{ marginTop: '15px' }}>
        <strong style={{ color: '#555' }}>איכות התזמון:</strong>
        <span
          className={`timing-badge ${getTimingClass(timingQuality)}`}
          style={{ marginRight: '10px', color: '#1a1a1a', fontWeight: 700 }}
        >
          {getTimingIcon(timingQuality)} {timingQuality}
        </span>
      </div>

      <div
        style={{
          marginTop: '15px',
          padding: '15px',
          background: 'white',
          borderRadius: '8px',
          borderRight: `3px solid ${getTimingBorderColor(timingQuality)}`
        }}
      >
        <strong style={{ color: '#555' }}>💡 המלצה:</strong>
        <p style={{ marginTop: '8px', color: '#555', lineHeight: '1.6' }}>
          {insights.recommendation}
        </p>
      </div>
    </div>
  );
}