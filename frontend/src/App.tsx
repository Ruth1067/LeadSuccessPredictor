// /**
//  * רכיב React ראשי - App
//  * =======================
//  * מנהל את כל המצב והלוגיקה המרכזית של האפליקציה
//  */

// import { useState } from 'react';
// // import LeadForm from '@components/LeadForm';
// import LeadForm from '../src/components/LeadForm';
// import PredictionResult from '../src/components/PredictionResult';
// import FactorsDisplay from '../src/components/FactorsDisplay';
// import FactorsChart from '../src/components/FactorsChart';
// import MeetingInsights from '../src/components/MeetingInsights';
// import { predictLeadSuccess } from '../src/services/api';
// import type { LeadInput, PredictionResponse } from '../src/types/index';
// import React from 'react';

// function App() {
//   // ============================================
//   // State Management
//   // ============================================
  
//   // תוצאת החיזוי
//   const [prediction, setPrediction] = useState<PredictionResponse | null>(null);
  
//   // מצב טעינה
//   const [loading, setLoading] = useState<boolean>(false);
  
//   // שגיאות
//   const [error, setError] = useState<string | null>(null);

//   // ============================================
//   // Event Handlers
//   // ============================================
  
//   /**
//    * מטפל בשליחת טופס הליד
//    */
//   const handleSubmit = async (leadData: LeadInput): Promise<void> => {
//     // מנקה שגיאות ותוצאות קודמות
//     setError(null);
//     setPrediction(null);
    
//     // מתחיל טעינה
//     setLoading(true);
    
//     try {
//       console.log('🚀 שולח נתוני ליד:', leadData);
      
//       // שולח בקשה לשרת
//       const result = await predictLeadSuccess(leadData);
      
//       console.log('✅ התקבלה תחזית:', result);
      
//       // שומר את התוצאה
//       setPrediction(result);
      
//     } catch (err) {
//       console.error('❌ שגיאה:', err);
      
//       // מציג הודעת שגיאה
//       if (err instanceof Error) {
//         setError(err.message);
//       } else {
//         setError('אירעה שגיאה לא צפויה');
//       }
//     } finally {
//       // מסיים טעינה
//       setLoading(false);
//     }
//   };
  
//   /**
//    * מאפס את כל המצב
//    */
//   const handleReset = (): void => {
//     setPrediction(null);
//     setError(null);
//   };

//   // ============================================
//   // Render
//   // ============================================
  
//   return (
//     <div className="app">
//       {/* כותרת ראשית */}
//       <h1>🎯 מערכת חיזוי הצלחת לידים</h1>
      
//       {/* טופס הזנת נתונים */}
//       <LeadForm
//         onSubmit={handleSubmit}
//         loading={loading}
//         error={error}
//         onReset={handleReset}
//       />
      
//       {/* אנימציית טעינה */}
//       {loading && (
//         <div className="loading">
//           <div className="spinner"></div>
//           <p>מבצע ניתוח מתקדם באמצעות AI...</p>
//         </div>
//       )}
      
//       {/* תוצאות החיזוי */}
//       {prediction && !loading && (
//         <>
//           {/* תוצאה ראשית - אחוז הצלחה */}
//           <PredictionResult prediction={prediction} />
          
//           {/* גורמים משפיעים */}
//           <FactorsDisplay factors={prediction.top_factors} />
          
//           {/* גרף הגורמים */}
//           <div className="card">
//             <FactorsChart factors={prediction.top_factors} />
//           </div>
          
//           {/* תובנות על מועד הפגישה */}
//           <MeetingInsights insights={prediction.meeting_insights} />
//         </>
//       )}
      
//       {/* פוטר */}
//       <div
//         style={{
//           textAlign: 'center',
//           color: 'white',
//           marginTop: '40px',
//           padding: '20px'
//         }}
//       >
//         <p>מערכת חיזוי הצלחת לידים | Powered by AI 🤖</p>
//         <small style={{ opacity: 0.8 }}>
//           המערכת משתמשת בבינה מלאכותית לניתוח נתונים והצגת תחזיות
//         </small>
//       </div>
//     </div>
//   );
// }

// export default App;

/**
 * רכיב React ראשי - App PREMIUM EDITION
 */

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
  // ============================================
  // State Management
  // ============================================
  
  const [prediction, setPrediction] = useState<PredictionResponse | null>(null);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [showSuccess, setShowSuccess] = useState<boolean>(false);
  const [scrollProgress, setScrollProgress] = useState<number>(0);

  // ============================================
  // Effects
  // ============================================
  
  /**
   * עוקב אחרי Scroll לאפקט Header
   */
  useEffect(() => {
    const handleScroll = () => {
      const totalScroll = document.documentElement.scrollHeight - window.innerHeight;
      const currentProgress = (window.scrollY / totalScroll) * 100;
      setScrollProgress(currentProgress);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  /**
   * מציג הודעת הצלחה זמנית
   */
  useEffect(() => {
    if (prediction && !loading) {
      setShowSuccess(true);
      const timer = setTimeout(() => setShowSuccess(false), 3000);
      return () => clearTimeout(timer);
    }
  }, [prediction, loading]);

  // ============================================
  // Event Handlers
  // ============================================
  
  const handleSubmit = async (leadData: LeadInput): Promise<void> => {
    setError(null);
    setPrediction(null);
    setLoading(true);
    
    // Scroll למעלה
    window.scrollTo({ top: 0, behavior: 'smooth' });
    
    try {
      console.log('🚀 שולח נתוני ליד:', leadData);
      const result = await predictLeadSuccess(leadData);
      console.log('✅ התקבלה תחזית:', result);
      
      // עיכוב קל לאפקט
      await new Promise(resolve => setTimeout(resolve, 500));
      setPrediction(result);
      
      // Scroll לתוצאות
      setTimeout(() => {
        const resultsElement = document.getElementById('results');
        if (resultsElement) {
          resultsElement.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }, 100);
      
    } catch (err) {
      console.error('❌ שגיאה:', err);
      if (err instanceof Error) {
        setError(err.message);
      } else {
        setError('אירעה שגיאה לא צפויה');
      }
    } finally {
      setLoading(false);
    }
  };
  
  const handleReset = (): void => {
    setPrediction(null);
    setError(null);
    setShowSuccess(false);
  };

  // ============================================
  // Render
  // ============================================
  
  return (
    <div style={{
      minHeight: '100vh',
      background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
      position: 'relative',
      overflow: 'hidden'
    }}>
      
      {/* רקע מונפש עם כוכבים */}
      <div style={{
        position: 'fixed',
        top: 0,
        left: 0,
        width: '100%',
        height: '100%',
        pointerEvents: 'none',
        zIndex: 0
      }}>
        {[...Array(50)].map((_, i) => (
          <div
            key={i}
            style={{
              position: 'absolute',
              width: Math.random() * 3 + 1 + 'px',
              height: Math.random() * 3 + 1 + 'px',
              background: 'white',
              borderRadius: '50%',
              top: Math.random() * 100 + '%',
              left: Math.random() * 100 + '%',
              opacity: Math.random() * 0.7 + 0.3,
              animation: `twinkle ${Math.random() * 3 + 2}s ease-in-out infinite`,
              animationDelay: `${Math.random() * 2}s`
            }}
          />
        ))}
      </div>

     {/* פסי גלים מונפשים */}
      <div style={{
        position: 'fixed',
        bottom: 0,
        left: 0,
        width: '100%',
        height: '200px',
        pointerEvents: 'none',
        zIndex: 0
      }}>
        <svg
          viewBox="0 0 1200 120"
          preserveAspectRatio="none"
          style={{
            width: '100%',
            height: '100%'
          }}
        >
          <path
            d="M0,50 Q300,0 600,50 T1200,50 L1200,120 L0,120 Z"
            fill="rgba(255,255,255,0.05)"
            style={{ animation: 'wave 10s ease-in-out infinite' }}
          />
          <path
            d="M0,70 Q300,120 600,70 T1200,70 L1200,120 L0,120 Z"
            fill="rgba(255,255,255,0.03)"
            style={{ animation: 'wave 15s ease-in-out infinite reverse' }}
          />
        </svg>
      </div>

     {/* Progress Bar בראש העמוד */}
      <div style={{
        position: 'fixed',
        top: 0,
        left: 0,
        width: '100%',
        height: '4px',
        background: 'rgba(255,255,255,0.1)',
        zIndex: 1000
      }}>
        <div style={{
          height: '100%',
          width: `${scrollProgress}%`,
          background: 'linear-gradient(90deg, #10b981, #06b6d4)',
          transition: 'width 0.2s ease',
          boxShadow: '0 0 10px rgba(16, 185, 129, 0.5)'
        }} />
      </div>

     {/* Toast הצלחה */}
      {showSuccess && (
        <div style={{
          position: 'fixed',
          top: '80px',
          right: '20px',
          background: 'linear-gradient(135deg, #10b981, #059669)',
          color: 'white',
          padding: '16px 24px',
          borderRadius: '12px',
          boxShadow: '0 10px 30px rgba(16, 185, 129, 0.4)',
          zIndex: 1001,
          display: 'flex',
          alignItems: 'center',
          gap: '12px',
          animation: 'slideInRight 0.5s ease, fadeOut 0.5s ease 2.5s forwards',
          fontWeight: '600'
        }}>
          <span style={{ fontSize: '1.5em' }}>✅</span>
          <span>תחזית הושלמה בהצלחה!</span>
        </div>
      )}

      {/* תוכן ראשי */}
      <div style={{
        position: 'relative',
        zIndex: 1,
        maxWidth: '1400px',
        margin: '0 auto',
        padding: '40px 20px'
      }}>
        
        {/* כותרת ראשית מעוצבת */}
        <header style={{
          textAlign: 'center',
          marginBottom: '60px',
          position: 'relative'
        }}>
          {/* לוגו/אייקון */}
          <div style={{
            display: 'inline-block',
            marginBottom: '20px'
          }}>
            <div style={{
              width: '100px',
              height: '100px',
              background: 'linear-gradient(135deg, rgba(255,255,255,0.95), rgba(255,255,255,0.85))',
              borderRadius: '30px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: '50px',
              margin: '0 auto',
              boxShadow: '0 20px 60px rgba(0,0,0,0.3), 0 0 0 10px rgba(255,255,255,0.1)',
              animation: 'float 3s ease-in-out infinite',
              transform: 'rotate(-5deg)'
            }}>
              🎯
            </div>
          </div>

          {/* כותרת */}
          <h1 style={{
            color: 'white',
            fontSize: 'clamp(2em, 5vw, 3.5em)',
            fontWeight: '900',
            marginBottom: '16px',
            textShadow: '0 10px 30px rgba(0,0,0,0.3)',
            letterSpacing: '-0.02em',
            lineHeight: '1.2'
          }}>
            מערכת חיזוי הצלחת לידים
          </h1>

          {/* תת-כותרת */}
          <p style={{
            color: 'rgba(255,255,255,0.9)',
            fontSize: 'clamp(1em, 2vw, 1.3em)',
            maxWidth: '600px',
            margin: '0 auto',
            textShadow: '0 2px 10px rgba(0,0,0,0.2)',
            fontWeight: '500'
          }}>
            <span style={{ fontSize: '1.3em', marginLeft: '8px' }}>🤖</span>
            מערכת AI מתקדמת לחיזוי סיכויי הצלחה עם דיוק גבוה
          </p>
        </header>

        {/* טופס הזנת נתונים */}
        <LeadForm
          onSubmit={handleSubmit}
          loading={loading}
          error={error}
          onReset={handleReset}
        />
        
        {/* אנימציית טעינה מתקדמת */}
        {loading && (
          <div style={{
            background: 'linear-gradient(135deg, rgba(255,255,255,0.98), rgba(248,249,255,0.98))',
            borderRadius: '24px',
            padding: '60px 40px',
            marginTop: '40px',
            boxShadow: '0 30px 80px rgba(0,0,0,0.15)',
            textAlign: 'center',
            border: '1px solid rgba(102,126,234,0.1)',
            animation: 'fadeInUp 0.5s ease'
          }}>
            {/* Spinner מתקדם */}
            <div style={{
              width: '80px',
              height: '80px',
              margin: '0 auto 30px',
              position: 'relative'
            }}>
              <div style={{
                position: 'absolute',
                width: '100%',
                height: '100%',
                border: '4px solid rgba(102,126,234,0.1)',
                borderRadius: '50%'
              }} />
              <div style={{
                position: 'absolute',
                width: '100%',
                height: '100%',
                border: '4px solid transparent',
                borderTopColor: '#667eea',
                borderRightColor: '#764ba2',
                borderRadius: '50%',
                animation: 'spin 1s linear infinite'
              }} />
              <div style={{
                position: 'absolute',
                top: '50%',
                left: '50%',
                transform: 'translate(-50%, -50%)',
                fontSize: '2em'
              }}>
                🤖
              </div>
            </div>

            <h3 style={{
              background: 'linear-gradient(135deg, #667eea, #764ba2)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text',
              fontSize: '1.5em',
              fontWeight: '700',
              marginBottom: '12px'
            }}>
              מנתח נתונים...
            </h3>

            <p style={{
              color: '#718096',
              fontSize: '1.05em',
              marginBottom: '30px'
            }}>
              הבינה המלאכותית מעבדת את המידע ובונה תחזית מדויקת
            </p>

            {/* סטטוסים */}
            <div style={{
              display: 'flex',
              flexDirection: 'column',
              gap: '12px',
              maxWidth: '400px',
              margin: '0 auto'
            }}>
              {[
                { text: 'קורא נתוני ליד', delay: '0s' },
                { text: 'משווה לנתונים היסטוריים', delay: '0.5s' },
                { text: 'מבצע ניתוח AI', delay: '1s' },
                { text: 'מחשב אחוז הצלחה', delay: '1.5s' }
              ].map((step, i) => (
                <div
                  key={i}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '12px',
                    padding: '12px 20px',
                    background: 'rgba(102,126,234,0.05)',
                    borderRadius: '10px',
                    animation: `pulse 2s ease-in-out infinite`,
                    animationDelay: step.delay
                  }}
                >
                  <div style={{
                    width: '8px',
                    height: '8px',
                    background: '#667eea',
                    borderRadius: '50%',
                    animation: 'ping 1.5s ease-in-out infinite'
                  }} />
                  <span style={{
                    color: '#667eea',
                    fontWeight: '500'
                  }}>
                    {step.text}
                  </span>
                </div>
              ))}
            </div>

            {/* Progress bar */}
            <div style={{
              marginTop: '30px',
              height: '6px',
              background: 'rgba(102,126,234,0.1)',
              borderRadius: '10px',
              overflow: 'hidden'
            }}>
              <div style={{
                height: '100%',
                width: '100%',
                background: 'linear-gradient(90deg, #667eea, #764ba2, #667eea)',
                backgroundSize: '200% 100%',
                animation: 'gradient 2s linear infinite'
              }} />
            </div>
          </div>
        )}
        
        {/* תוצאות החיזוי */}
        {prediction && !loading && (
          <div id="results" style={{
            animation: 'fadeInUp 0.6s ease'
          }}>
            {/* תוצאה ראשית */}
            <PredictionResult prediction={prediction} />
            
            {/*Grid לתוצאות משניות */}
            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(500px, 1fr))',
              gap: '30px',
              marginTop: '30px'
            }}>
              {/* גורמים משפיעים */}
              <FactorsDisplay factors={prediction.top_factors} />
              
              {/* גרף */}
              <div style={{
                background: 'white',
                borderRadius: '24px',
                padding: '40px',
                boxShadow: '0 30px 80px rgba(0,0,0,0.12)',
                border: '1px solid rgba(102,126,234,0.08)'
              }}>
                <FactorsChart factors={prediction.top_factors} />
              </div>
            </div>
            
            {/* תובנות פגישה */}
            <div style={{
              marginTop: '30px',
              animation: 'fadeInUp 0.8s ease'
            }}>
              <MeetingInsights insights={prediction.meeting_insights} />
            </div>

            {/* כפתור להתחלה מחדש */}
            <div style={{
              textAlign: 'center',
              marginTop: '40px'
            }}>
              <button
                onClick={() => {
                  handleReset();
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                style={{
                  padding: '16px 40px',
                  background: 'linear-gradient(135deg, rgba(255,255,255,0.95), rgba(255,255,255,0.85))',
                  color: '#667eea',
                  border: '2px solid rgba(102,126,234,0.2)',
                  borderRadius: '14px',
                  fontSize: '1.1em',
                  fontWeight: '700',
                  cursor: 'pointer',
                  transition: 'all 0.3s ease',
                  boxShadow: '0 10px 30px rgba(0,0,0,0.15)'
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = 'translateY(-3px) scale(1.05)';
                  e.currentTarget.style.boxShadow = '0 15px 40px rgba(0,0,0,0.2)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = 'translateY(0) scale(1)';
                  e.currentTarget.style.boxShadow = '0 10px 30px rgba(0,0,0,0.15)';
                }}
              >
                🔄 נתח ליד נוסף
              </button>
            </div>
          </div>
        )}
        
        {/* פוטר מעוצב */}
        <footer style={{
          textAlign: 'center',
          marginTop: '80px',
          padding: '40px 20px',
          background: 'rgba(255,255,255,0.1)',
          backdropFilter: 'blur(10px)',
          borderRadius: '20px',
          border: '1px solid rgba(255,255,255,0.2)'
        }}>
          <div style={{
            fontSize: '2em',
            marginBottom: '16px'
          }}>
            🤖✨
          </div>
          <p style={{
            color: 'white',
            fontSize: '1.2em',
            fontWeight: '600',
            marginBottom: '8px'
          }}>
            מערכת חיזוי הצלחת לידים
          </p>
          <small style={{
            color: 'rgba(255,255,255,0.8)',
            fontSize: '1em'
          }}>
            Powered by Advanced AI
          </small>
          <div style={{
            marginTop: '20px',
            display: 'flex',
            justifyContent: 'center',
            gap: '20px',
            flexWrap: 'wrap'
          }}>
            {['🚀 מהיר', '🎯 מדויק', '🔒 מאובטח', '💡 חכם'].map((feature, i) => (
              <span
                key={i}
                style={{
                  color: 'rgba(255,255,255,0.9)',
                  fontSize: '0.95em',
                  padding: '6px 16px',
                  background: 'rgba(255,255,255,0.1)',
                  borderRadius: '20px',
                  border: '1px solid rgba(255,255,255,0.2)'
                }}
              >
                {feature}
              </span>
            ))}
          </div>
        </footer>
      </div>

      {/* CSS Animations */}
      <style>{`
        @keyframes twinkle {
          0%, 100% { opacity: 0.3; transform: scale(1); }
          50% { opacity: 1; transform: scale(1.2); }
        }

        @keyframes wave {
          0%, 100% { transform: translateX(0); }
          50% { transform: translateX(-50px); }
        }

        @keyframes float {
          0%, 100% { transform: translateY(0) rotate(-5deg); }
          50% { transform: translateY(-20px) rotate(-5deg); }
        }

        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes slideInRight {
          from {
            opacity: 0;
            transform: translateX(100px);
          }
          to {
            opacity: 1;
            transform: translateX(0);
          }
        }

        @keyframes fadeOut {
          from { opacity: 1; }
          to { opacity: 0; }
        }

        @keyframes spin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }

        @keyframes pulse {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.6; }
        }

        @keyframes ping {
          0% { transform: scale(1); opacity: 1; }
          75%, 100% { transform: scale(1.5); opacity: 0; }
        }

        @keyframes gradient {
          0% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
          100% { background-position: 0% 50%; }
        }

//         /* Smooth scrolling */
        html {
          scroll-behavior: smooth;
        }

        /* Responsive */
        @media (max-width: 768px) {
          h1 {
            font-size: 2em !important;
          }
        }
      `}</style>
    </div>
  );
}

export default App;
