import { useState, useEffect } from 'react';
import LeadForm from './components/LeadForm';
import PredictionResult from './components/PredictionResult';
import FactorsDisplay from './components/FactorsDisplay';
import FactorsChart from './components/FactorsChart';
import MeetingInsights from './components/MeetingInsights';
import { predictLeadSuccess } from './services/api';
import type { LeadInput, PredictionResponse } from './types/index';
import React from 'react';

function App() {
  const [prediction, setPrediction] = useState<PredictionResponse | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [showToast, setShowToast] = useState(false);

  const handleSubmit = async (leadData: LeadInput) => {
    setError(null);
    setPrediction(null);
    setLoading(true);
    try {
      const result = await predictLeadSuccess(leadData);
      setPrediction(result);
      setShowToast(true);
      setTimeout(() => setShowToast(false), 2500);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'אירעה שגיאה לא צפויה');
    } finally {
      setLoading(false);
    }
  };

  const handleReset = () => {
    setPrediction(null);
    setError(null);
    setShowToast(false);
  };

  return (
    <div style={{ minHeight: '100vh', background: 'linear-gradient(135deg, #667eea, #764ba2)', color: 'white', padding: '40px 20px' }}>

      {/* כותרת */}
      <header style={{ textAlign: 'center', marginBottom: '40px' }}>
        <h1 style={{ fontSize: '3em', fontWeight: 900 }}>🎯 מערכת חיזוי הצלחת לידים</h1>
        <p>🤖 מערכת AI מתקדמת לחיזוי סיכויי הצלחה</p>
      </header>

      {/* טופס */}
      <LeadForm onSubmit={handleSubmit} loading={loading} error={error} onReset={handleReset} />

      {/* טעינה */}
      {loading && (
        <div style={{ marginTop: '40px', padding: '40px', background: 'rgba(255,255,255,0.1)', borderRadius: '20px', textAlign: 'center', animation: 'fadeIn 0.5s' }}>
          <div style={{ fontSize: '2em', marginBottom: '10px', animation: 'spin 1s linear infinite' }}>🤖</div>
          <p>מבצע ניתוח נתונים...</p>
        </div>
      )}

      {/* Toast */}
      {showToast && (
        <div style={{
          position: 'fixed', top: '20px', right: '20px', padding: '12px 20px',
          background: '#10b981', borderRadius: '10px', color: 'white', fontWeight: 600,
          animation: 'fadeIn 0.3s, fadeOut 0.5s 2s forwards'
        }}>
          ✅ תחזית הושלמה!
        </div>
      )}

      {/* תוצאות */}
      {prediction && !loading && (
        <div id="results" style={{ marginTop: '40px', animation: 'fadeIn 0.5s' }}>
          <PredictionResult prediction={prediction} />

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '20px', marginTop: '20px' }}>
            <FactorsDisplay factors={prediction.top_factors} />
            <div style={{ background: 'white', borderRadius: '20px', padding: '20px', color: 'black' }}>
              <FactorsChart factors={prediction.top_factors} />
            </div>
          </div>

          <div style={{ marginTop: '20px' }}>
            <MeetingInsights insights={prediction.meeting_insights} />
          </div>

          <div style={{ textAlign: 'center', marginTop: '30px' }}>
            <button onClick={() => { handleReset(); window.scrollTo({ top: 0, behavior: 'smooth' }); }} style={{
              padding: '12px 30px', background: 'white', color: '#667eea', fontWeight: 700, borderRadius: '12px', cursor: 'pointer'
            }}>
              🔄 נתח ליד נוסף
            </button>
          </div>
        </div>
      )}

      {/* פוטר */}
      <footer style={{ textAlign: 'center', marginTop: '60px', padding: '20px', opacity: 0.9 }}>
        <p>מערכת חיזוי הצלחת לידים | Powered by AI 🤖</p>
      </footer>

      <style>{`
        @keyframes spin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }
        @keyframes fadeIn { from { opacity: 0; } to { opacity: 1; } }
        @keyframes fadeOut { from { opacity: 1; } to { opacity: 0; } }
      `}</style>
    </div>
  );
}

export default App;
