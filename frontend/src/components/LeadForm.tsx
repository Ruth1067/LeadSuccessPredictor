// /**
//  * קומפוננטת טופס הזנת נתוני ליד
//  * =================================
//  * מאפשרת למשתמש להזין את פרטי הליד ולשלוח לחיזוי
//  */

// import { useState, FormEvent, ChangeEvent } from 'react';
// import type { LeadFormProps, LeadFormData, LeadInput } from '../types/index';
// import React from 'react';

// export default function LeadForm({ onSubmit, loading, error, onReset }: LeadFormProps) {
//   // ============================================
//   // State Management
//   // ============================================
  
//   const [formData, setFormData] = useState<LeadFormData>({
//     Sector_ID: '',
//     Geographice_Location_ID: '',
//     City_ID: '',
//     Lead_Managment_Comment_ID: '',
//     MeetingDate: ''
//   });

//   // ============================================
//   // Event Handlers
//   // ============================================
  
//   /**
//    * מעדכן ערך שדה בטופס
//    */
//   const handleInputChange = (e: ChangeEvent<HTMLInputElement>) => {
//     const { name, value } = e.target;
//     setFormData((prev: any) => ({
//       ...prev,
//       [name]: value
//     }));
//   };

//   /**
//    * בודק תקינות הטופס
//    */
//   const validateForm = (): boolean => {
//     const requiredFields: (keyof LeadFormData)[] = [
//       'Sector_ID',
//       'Geographice_Location_ID',
//       'City_ID',
//       'Lead_Managment_Comment_ID',
//       'MeetingDate'
//     ];

//     for (const field of requiredFields) {
//       if (!formData[field] || formData[field] === '') {
//         return false;
//       }
//     }

//     return true;
//   };

//   /**
//    * מטפל בשליחת הטופס
//    */
//   const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
//     e.preventDefault();

//     if (!validateForm()) {
//       return;
//     }

//     // המרה למספרים
//     const leadInput: LeadInput = {
//       Sector_ID: parseInt(formData.Sector_ID),
//       Geographice_Location_ID: parseInt(formData.Geographice_Location_ID),
//       City_ID: parseInt(formData.City_ID),
//       Lead_Managment_Comment_ID: parseInt(formData.Lead_Managment_Comment_ID),
//       MeetingDate: formData.MeetingDate
//     };

//     await onSubmit(leadInput);
//   };

//   /**
//    * מאפס את הטופס
//    */
//   const handleResetClick = () => {
//     setFormData({
//       Sector_ID: '',
//       Geographice_Location_ID: '',
//       City_ID: '',
//       Lead_Managment_Comment_ID: '',
//       MeetingDate: ''
//     });
//     onReset();
//   };

//   // ============================================
//   // Render
//   // ============================================
  
//   return (
//     <div className="card">
//       <h2 style={{ marginBottom: '20px', color: '#667eea' }}>
//         📋 פרטי הליד
//       </h2>

//       <form onSubmit={handleSubmit}>
//         {/* תחום פעילות */}
//         <div className="form-group">
//           <label htmlFor="Sector_ID">🏢 תחום פעילות (Sector ID)</label>
//           <input
//             type="number"
//             id="Sector_ID"
//             name="Sector_ID"
//             value={formData.Sector_ID}
//             onChange={handleInputChange}
//             placeholder="לדוגמה: 6"
//             min="0"
//             required
//             disabled={loading}
//           />
//           <small style={{ color: '#666', fontSize: '0.9em' }}>
//             מספר המזהה של תחום הפעילות
//           </small>
//         </div>

//         {/* אזור גיאוגרפי */}
//         <div className="form-group">
//           <label htmlFor="Geographice_Location_ID">
//             🌍 אזור גיאוגרפי (Location ID)
//           </label>
//           <input
//             type="number"
//             id="Geographice_Location_ID"
//             name="Geographice_Location_ID"
//             value={formData.Geographice_Location_ID}
//             onChange={handleInputChange}
//             placeholder="לדוגמה: 2"
//             min="0"
//             required
//             disabled={loading}
//           />
//           <small style={{ color: '#666', fontSize: '0.9em' }}>
//             מספר המזהה של האזור הגיאוגרפי
//           </small>
//         </div>

//         {/* עיר */}
//         <div className="form-group">
//           <label htmlFor="City_ID">🏙️ עיר (City ID)</label>
//           <input
//             type="number"
//             id="City_ID"
//             name="City_ID"
//             value={formData.City_ID}
//             onChange={handleInputChange}
//             placeholder="לדוגמה: 132"
//             min="0"
//             required
//             disabled={loading}
//           />
//           <small style={{ color: '#666', fontSize: '0.9em' }}>
//             מספר המזהה של העיר
//           </small>
//         </div>

//         {/* הערת ניהול */}
//         <div className="form-group">
//           <label htmlFor="Lead_Managment_Comment_ID">
//             💬 הערת ניהול (Comment ID)
//           </label>
//           <input
//             type="number"
//             id="Lead_Managment_Comment_ID"
//             name="Lead_Managment_Comment_ID"
//             value={formData.Lead_Managment_Comment_ID}
//             onChange={handleInputChange}
//             placeholder="לדוגמה: 1"
//             min="0"
//             required
//             disabled={loading}
//           />
//           <small style={{ color: '#666', fontSize: '0.9em' }}>
//             מספר המזהה של הערת הניהול
//           </small>
//         </div>

//         {/* תאריך ושעת פגישה */}
//         <div className="form-group">
//           <label htmlFor="MeetingDate">📅 תאריך ושעת פגישה</label>
//           <input
//             type="datetime-local"
//             id="MeetingDate"
//             name="MeetingDate"
//             value={formData.MeetingDate}
//             onChange={handleInputChange}
//             required
//             disabled={loading}
//           />
//           <small style={{ color: '#666', fontSize: '0.9em' }}>
//             בחר מתי מתוכננת הפגישה עם הליד
//           </small>
//         </div>

//         {/* הודעת שגיאה */}
//         {error && (
//           <div className="error" style={{ marginTop: '20px' }}>
//             ⚠️ {error}
//           </div>
//         )}

//         {/* כפתורים */}
//         <div style={{ display: 'flex', gap: '10px', marginTop: '30px' }}>
//           <button
//             type="submit"
//             disabled={loading || !validateForm()}
//             style={{ flex: 1 }}
//           >
//             {loading ? '⏳ מחשב...' : '🔮 חזה הצלחה'}
//           </button>

//           <button
//             type="button"
//             onClick={handleResetClick}
//             disabled={loading}
//             style={{
//               flex: 0.3,
//               background: '#6c757d'
//             }}
//           >
//             🔄 נקה
//           </button>
//         </div>
//       </form>
//     </div>
// );
// }
/**
 * קומפוננטת טופס הזנת נתוני ליד
 * =================================
 * מאפשרת למשתמש להזין את פרטי הליד ולשלוח לחיזוי
 */

import { useState, FormEvent, ChangeEvent } from 'react';
import type { LeadFormProps, LeadFormData, LeadInput } from '../types/index';
import React from 'react';

export default function LeadForm({ onSubmit, loading, error, onReset }: LeadFormProps) {
  // ============================================
  // State Management
  // ============================================
  
  const [formData, setFormData] = useState<LeadFormData>({
    Sector_ID: '',
    Geographice_Location_ID: '',
    City_ID: '',
    Lead_Managment_Comment_ID: '',
    MeetingDate: ''
  });

  const [focusedField, setFocusedField] = useState<string | null>(null);

  // ============================================
  // Event Handlers
  // ============================================
  
  /**
   * מעדכן ערך שדה בטופס
   */
  const handleInputChange = (e: ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  /**
   * בודק תקינות הטופס
   */
  const validateForm = (): boolean => {
    const requiredFields: (keyof LeadFormData)[] = [
      'Sector_ID',
      'Geographice_Location_ID',
      'City_ID',
      'Lead_Managment_Comment_ID',
      'MeetingDate'
    ];

    for (const field of requiredFields) {
      if (!formData[field] || formData[field] === '') {
        return false;
      }
    }

    return true;
  };

  /**
   * מטפל בשליחת הטופס
   */
  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!validateForm()) {
      return;
    }

    // המרה למספרים
    const leadInput: LeadInput = {
      Sector_ID: parseInt(formData.Sector_ID),
      Geographice_Location_ID: parseInt(formData.Geographice_Location_ID),
      City_ID: parseInt(formData.City_ID),
      Lead_Managment_Comment_ID: parseInt(formData.Lead_Managment_Comment_ID),
      MeetingDate: formData.MeetingDate
    };

    await onSubmit(leadInput);
  };

  /**
   * מאפס את הטופס
   */
  const handleResetClick = () => {
    setFormData({
      Sector_ID: '',
      Geographice_Location_ID: '',
      City_ID: '',
      Lead_Managment_Comment_ID: '',
      MeetingDate: ''
    });
    onReset();
  };

  // ============================================
  // Styles
  // ============================================

  const cardStyle: React.CSSProperties = {
    background: 'white',
    borderRadius: '20px',
    padding: '40px',
    boxShadow: '0 20px 60px rgba(0,0,0,0.15)',
    marginBottom: '30px',
    position: 'relative',
    overflow: 'hidden',
    transition: 'all 0.3s ease'
  };

  const headerStyle: React.CSSProperties = {
    marginBottom: '30px',
    background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
    WebkitBackgroundClip: 'text',
    WebkitTextFillColor: 'transparent',
    backgroundClip: 'text',
    fontSize: '1.8em',
    fontWeight: 'bold',
    textAlign: 'center',
    position: 'relative',
    paddingBottom: '15px'
  };

  const formGroupStyle: React.CSSProperties = {
    marginBottom: '25px',
    position: 'relative'
  };

  const labelStyle: React.CSSProperties = {
    display: 'block',
    marginBottom: '10px',
    fontWeight: '600',
    color: '#333',
    fontSize: '1.05em',
    transition: 'all 0.3s ease'
  };

  const getInputStyle = (fieldName: string): React.CSSProperties => ({
    width: '100%',
    padding: '14px 20px',
    border: focusedField === fieldName 
      ? '2px solid #667eea' 
      : '2px solid #e0e0e0',
    borderRadius: '12px',
    fontSize: '1em',
    transition: 'all 0.3s ease',
    background: focusedField === fieldName 
      ? 'linear-gradient(135deg, #f5f7ff 0%, #ffffff 100%)' 
      : 'white',
    boxShadow: focusedField === fieldName 
      ? '0 5px 20px rgba(102, 126, 234, 0.15)' 
      : '0 2px 8px rgba(0,0,0,0.05)',
    outline: 'none',
    transform: focusedField === fieldName ? 'translateY(-2px)' : 'none'
  });

  const smallTextStyle: React.CSSProperties = {
    color: '#888',
    fontSize: '0.85em',
    marginTop: '6px',
    display: 'block',
    paddingRight: '5px'
  };

  const errorStyle: React.CSSProperties = {
    background: 'linear-gradient(135deg, #ff6b6b 0%, #ee5a6f 100%)',
    color: 'white',
    padding: '15px 20px',
    borderRadius: '12px',
    marginTop: '20px',
    textAlign: 'center',
    fontWeight: '500',
    boxShadow: '0 8px 20px rgba(255, 107, 107, 0.3)',
    animation: 'shake 0.5s ease'
  };

  const buttonContainerStyle: React.CSSProperties = {
    display: 'flex',
    gap: '15px',
    marginTop: '35px'
  };

  const submitButtonStyle: React.CSSProperties = {
    flex: 1,
    padding: '16px',
    background: loading 
      ? '#ccc' 
      : 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
    color: 'white',
    border: 'none',
    borderRadius: '12px',
    fontSize: '1.15em',
    fontWeight: 'bold',
    cursor: loading ? 'not-allowed' : 'pointer',
    transition: 'all 0.3s ease',
    boxShadow: loading 
      ? 'none' 
      : '0 8px 20px rgba(102, 126, 234, 0.4)',
    transform: loading ? 'none' : 'translateY(0)',
    position: 'relative',
    overflow: 'hidden'
  };

  const resetButtonStyle: React.CSSProperties = {
    flex: '0 0 auto',
    minWidth: '120px',
    padding: '16px 24px',
    background: loading 
      ? '#e0e0e0' 
      : 'linear-gradient(135deg, #6c757d 0%, #5a6268 100%)',
    color: 'white',
    border: 'none',
    borderRadius: '12px',
    fontSize: '1.05em',
    fontWeight: '600',
    cursor: loading ? 'not-allowed' : 'pointer',
    transition: 'all 0.3s ease',
    boxShadow: loading 
      ? 'none' 
      : '0 6px 15px rgba(108, 117, 125, 0.3)'
  };

  const emojiStyle: React.CSSProperties = {
    fontSize: '1.3em',
    marginLeft: '8px',
    display: 'inline-block',
    animation: 'bounce 2s infinite'
  };

  // ============================================
  // Render
  // ============================================
  
  return (
    <div style={cardStyle}>
      {/* אפקט רקע מונפש */}
      <div style={{
        position: 'absolute',
        top: '-50%',
        right: '-50%',
        width: '100%',
        height: '100%',
        background: 'radial-gradient(circle, rgba(102,126,234,0.1) 0%, transparent 70%)',
        borderRadius: '50%',
        pointerEvents: 'none'
      }} />

      <h2 style={headerStyle}>
        <span style={emojiStyle}>📋</span>
        פרטי הליד
      </h2>

      {/* קו מפריד מעוצב */}
      <div style={{
        height: '3px',
        background: 'linear-gradient(90deg, transparent, #667eea, transparent)',
        marginBottom: '30px',
        borderRadius: '10px'
      }} />

      <form onSubmit={handleSubmit}>
        {/* תחום פעילות */}
        <div style={formGroupStyle}>
          <label htmlFor="Sector_ID" style={labelStyle}>
            🏢 תחום פעילות (Sector ID)
          </label>
          <input
            type="number"
            id="Sector_ID"
            name="Sector_ID"
            value={formData.Sector_ID}
            onChange={handleInputChange}
            onFocus={() => setFocusedField('Sector_ID')}
            onBlur={() => setFocusedField(null)}
            placeholder="לדוגמה: 6"
            min="0"
            required
            disabled={loading}
            style={getInputStyle('Sector_ID')}
          />
          <small style={smallTextStyle}>
            💼 מספר המזהה של תחום הפעילות
          </small>
        </div>

        {/* אזור גיאוגרפי */}
        <div style={formGroupStyle}>
          <label htmlFor="Geographice_Location_ID" style={labelStyle}>
            🌍 אזור גיאוגרפי (Location ID)
          </label>
          <input
            type="number"
            id="Geographice_Location_ID"
            name="Geographice_Location_ID"
            value={formData.Geographice_Location_ID}
            onChange={handleInputChange}
            onFocus={() => setFocusedField('Geographice_Location_ID')}
            onBlur={() => setFocusedField(null)}
            placeholder="לדוגמה: 2"
            min="0"
            required
            disabled={loading}
            style={getInputStyle('Geographice_Location_ID')}
          />
          <small style={smallTextStyle}>
            🗺️ מספר המזהה של האזור הגיאוגרפי
          </small>
        </div>

        {/* עיר */}
        <div style={formGroupStyle}>
          <label htmlFor="City_ID" style={labelStyle}>
            🏙️ עיר (City ID)
          </label>
          <input
            type="number"
            id="City_ID"
            name="City_ID"
            value={formData.City_ID}
            onChange={handleInputChange}
            onFocus={() => setFocusedField('City_ID')}
            onBlur={() => setFocusedField(null)}
            placeholder="לדוגמה: 132"
            min="0"
            required
            disabled={loading}
            style={getInputStyle('City_ID')}
          />
          <small style={smallTextStyle}>
            🏛️ מספר המזהה של העיר
          </small>
        </div>

        {/* הערת ניהול */}
        <div style={formGroupStyle}>
          <label htmlFor="Lead_Managment_Comment_ID" style={labelStyle}>
            💬 הערת ניהול (Comment ID)
          </label>
          <input
            type="number"
            id="Lead_Managment_Comment_ID"
            name="Lead_Managment_Comment_ID"
            value={formData.Lead_Managment_Comment_ID}
            onChange={handleInputChange}
            onFocus={() => setFocusedField('Lead_Managment_Comment_ID')}
            onBlur={() => setFocusedField(null)}
            placeholder="לדוגמה: 1"
            min="0"
            required
            disabled={loading}
            style={getInputStyle('Lead_Managment_Comment_ID')}
          />
          <small style={smallTextStyle}>
            📝 מספר המזהה של הערת הניהול
          </small>
        </div>

        {/* תאריך ושעת פגישה */}
        <div style={formGroupStyle}>
          <label htmlFor="MeetingDate" style={labelStyle}>
            📅 תאריך ושעת פגישה
          </label>
          <input
            type="datetime-local"
            id="MeetingDate"
            name="MeetingDate"
            value={formData.MeetingDate}
            onChange={handleInputChange}
            onFocus={() => setFocusedField('MeetingDate')}
            onBlur={() => setFocusedField(null)}
            required
            disabled={loading}
            style={getInputStyle('MeetingDate')}
          />
          <small style={smallTextStyle}>
            ⏰ בחר מתי מתוכננת הפגישה עם הליד
          </small>
        </div>

        {/* הודעת שגיאה */}
        {error && (
          <div style={errorStyle}>
            ⚠️ {error}
          </div>
        )}

        {/* כפתורים */}
        <div style={buttonContainerStyle}>
          <button
            type="submit"
            disabled={loading || !validateForm()}
            style={submitButtonStyle}
            onMouseEnter={(e) => {
              if (!loading && validateForm()) {
                e.currentTarget.style.transform = 'translateY(-3px)';
                e.currentTarget.style.boxShadow = '0 12px 30px rgba(102, 126, 234, 0.5)';
              }
            }}
            onMouseLeave={(e) => {
              if (!loading) {
                e.currentTarget.style.transform = 'translateY(0)';
                e.currentTarget.style.boxShadow = '0 8px 20px rgba(102, 126, 234, 0.4)';
              }
            }}
          >
            {loading ? (
              <>
                <span style={{ display: 'inline-block', animation: 'spin 1s linear infinite' }}>⏳</span>
                {' '}מחשב...
              </>
            ) : (
              <>🔮 חזה הצלחה</>
            )}
          </button>

          <button
            type="button"
            onClick={handleResetClick}
            disabled={loading}
            style={resetButtonStyle}
            onMouseEnter={(e) => {
              if (!loading) {
                e.currentTarget.style.transform = 'translateY(-2px)';
                e.currentTarget.style.boxShadow = '0 8px 20px rgba(108, 117, 125, 0.4)';
              }
            }}
            onMouseLeave={(e) => {
              if (!loading) {
                e.currentTarget.style.transform = 'translateY(0)';
                e.currentTarget.style.boxShadow = '0 6px 15px rgba(108, 117, 125, 0.3)';
              }
            }}
          >
            🔄 נקה
          </button>
        </div>
      </form>

      {/* אינדיקטור התקדמות */}
      {loading && (
        <div style={{
          marginTop: '25px',
          height: '4px',
          background: '#f0f0f0',
          borderRadius: '10px',
          overflow: 'hidden',
          position: 'relative'
        }}>
          <div style={{
            position: 'absolute',
            top: 0,
            left: 0,
            height: '100%',
            width: '50%',
            background: 'linear-gradient(90deg, #667eea, #764ba2)',
            animation: 'progress 1.5s ease-in-out infinite'
          }} />
        </div>
      )}

      <style>{`
        @keyframes bounce {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-10px); }
        }

        @keyframes shake {
          0%, 100% { transform: translateX(0); }
          25% { transform: translateX(-10px); }
          75% { transform: translateX(10px); }
        }

        @keyframes spin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }

        @keyframes progress {
          0% { left: -50%; }
          100% { left: 100%; }
        }

        input:disabled {
          opacity: 0.6;
          cursor: not-allowed;
        }

        button:disabled {
          opacity: 0.6;
          cursor: not-allowed;
        }
      `}</style>
    </div>
  );
}