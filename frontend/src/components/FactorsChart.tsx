/**
 * קומפוננטת גרף הגורמים
 * =======================
 * מציגה גרף עמודות של הגורמים המשפיעים
 */

import {
    BarChart,
    Bar,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    Legend,
    ResponsiveContainer,
    TooltipProps
  } from 'recharts';
  import type { FactorsChartProps, ChartData } from '../types/index';
import React from 'react';
  
  export default function FactorsChart({ factors }: FactorsChartProps) {
    // ============================================
    // הכנת נתונים לגרף
    // ============================================
    
    /**
     * ממיר את הגורמים לפורמט שהגרף מבין
     */
    const prepareChartData = (): ChartData[] => {
      if (!factors || factors.length === 0) return [];
      
      return factors.map(factor => ({
        name: factor.factor,
        score: factor.score,
        impact: factor.impact
      }));
    };
  
    // ============================================
    // Custom Tooltip
    // ============================================
    
    /**
     * Tooltip מותאם אישית עם עיצוב יפה
     */
    const CustomTooltip = ({ active, payload }: TooltipProps<number, string>) => {
      if (active && payload && payload.length) {
        const data = payload[0].payload as ChartData;
        
        return (
          <div
            style={{
              background: 'white',
              padding: '12px 15px',
              border: '2px solid #667eea',
              borderRadius: '8px',
              boxShadow: '0 4px 6px rgba(0,0,0,0.1)'
            }}
          >
            <p style={{ fontWeight: 'bold', marginBottom: '5px', color: '#667eea' }}>
              {data.name}
            </p>
            <p style={{ margin: '3px 0', color: '#555' }}>
              ציון: <strong>{data.score}/10</strong>
            </p>
            <p style={{ margin: '3px 0', color: '#555' }}>
              השפעה: <strong>{data.impact}</strong>
            </p>
          </div>
        );
      }
      
      return null;
    };
  
    // ============================================
    // Render
    // ============================================
    
    const chartData = prepareChartData();
    
    if (chartData.length === 0) {
      return null;
    }
  
    return (
      <div style={{ marginTop: '30px' }}>
        <h3 style={{ marginBottom: '15px', color: '#667eea' }}>
          📈 תרשים השפעה
        </h3>
        
        <ResponsiveContainer width="100%" height={300}>
          <BarChart
            data={chartData}
            margin={{ top: 5, right: 30, left: 20, bottom: 5 }}
          >
            <CartesianGrid strokeDasharray="3 3" stroke="#e0e0e0" />
            
            <XAxis
              dataKey="name"
              stroke="#666"
              style={{ fontSize: '0.9rem' }}
            />
            
            <YAxis
              domain={[0, 10]}
              stroke="#666"
              style={{ fontSize: '0.9rem' }}
              label={{
                value: 'ציון השפעה',
                angle: -90,
                position: 'insideLeft',
                style: { textAnchor: 'middle' }
              }}
            />
            
            <Tooltip content={<CustomTooltip />} />
            
            <Legend
              wrapperStyle={{ paddingTop: '20px' }}
            />
            
            <Bar
              dataKey="score"
              fill="#667eea"
              name="ציון השפעה"
              radius={[8, 8, 0, 0]}
              animationDuration={800}
            />
          </BarChart>
        </ResponsiveContainer>
      </div>
    );
  }