import { useState, FormEvent, ChangeEvent } from 'react';
import type { LeadFormProps, LeadFormData, LeadInput } from '../types/index';
import React from 'react';

/**
 * קומפוננטת טופס להזנת נתוני ליד
 * ---------------------------------
 * מאפשרת למשתמש להזין פרטי ליד, לשלוח לחיזוי, ולאפס את הטופס
 */
export default function LeadForm({ onSubmit, loading, error, onReset }: LeadFormProps) {
  // =========================
  // State Management
  // =========================
  const [formData, setFormData] = useState<LeadFormData>({
    Sector_ID: '', Geographice_Location_ID: '', City_ID: '', Lead_Managment_Comment_ID: '', MeetingDate: ''
  });
  const [focusedField, setFocusedField] = useState<string | null>(null);

  // =========================
  // Event Handlers
  // =========================
  
  /** מעדכן את השדה בטופס בהתאם לשם השדה והערך שנבחר */
  const handleChange = (e: ChangeEvent<HTMLInputElement>) =>
    setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));

  /** בודק אם כל השדות המינימליים מלאים */
  const validate = () =>
    ['Sector_ID','Geographice_Location_ID','City_ID','Lead_Managment_Comment_ID','MeetingDate'].every(f => formData[f]);

  /** מטפל בשליחת הטופס וממיר שדות למספרים לפני השליחה */
  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!validate()) return;
    await onSubmit({
      Sector_ID: +formData.Sector_ID,
      Geographice_Location_ID: +formData.Geographice_Location_ID,
      City_ID: +formData.City_ID,
      Lead_Managment_Comment_ID: +formData.Lead_Managment_Comment_ID,
      MeetingDate: formData.MeetingDate
    });
  };

  /** מאפס את הטופס והודעת השגיאה */
  const handleReset = () => {
    setFormData({ Sector_ID:'',Geographice_Location_ID:'',City_ID:'',Lead_Managment_Comment_ID:'',MeetingDate:'' });
    onReset();
  };

  // =========================
  // Styles
  // =========================
  const inputStyle = (field: string) => ({
    width:'100%', padding:'14px 20px', borderRadius:12, fontSize:'1em',
    border: focusedField===field?'2px solid #667eea':'2px solid #e0e0e0',
    background: focusedField===field?'#f5f7ff':'white',
    boxShadow: focusedField===field?'0 5px 20px rgba(102,126,234,0.15)':'0 2px 8px rgba(0,0,0,0.05)',
    outline:'none', transition:'all 0.3s ease',
    color:'#333',  // טקסט ברור בתוך ה-INPUT
    fontWeight:500
  });

  const buttonStyle = (primary = true) => ({
    flex: primary?1:'0 0 auto', padding:'16px', borderRadius:12,
    background: primary ? (loading?'#ccc':'linear-gradient(135deg,#667eea,#764ba2)') 
                        : (loading?'#e0e0e0':'linear-gradient(135deg,#6c757d,#5a6268)'),
    color:'white', fontWeight:700, cursor: loading?'not-allowed':'pointer',
    boxShadow: primary?'0 8px 20px rgba(102,126,234,0.4)':'0 6px 15px rgba(108,117,125,0.3)',
    transition:'all 0.3s ease'
  });

  // =========================
  // Form Fields
  // =========================
  const fields = [
    { name:'Sector_ID', label:'🏢 תחום פעילות', placeholder:'לדוגמה: 6', info:'💼 מספר המזהה של תחום הפעילות' },
    { name:'Geographice_Location_ID', label:'🌍 אזור גיאוגרפי', placeholder:'לדוגמה: 2', info:'🗺️ מספר המזהה של האזור הגיאוגרפי' },
    { name:'City_ID', label:'🏙️ עיר', placeholder:'לדוגמה: 132', info:'🏛️ מספר המזהה של העיר' },
    { name:'Lead_Managment_Comment_ID', label:'💬 הערת ניהול', placeholder:'לדוגמה: 1', info:'📝 מספר המזהה של הערת הניהול' },
    { name:'MeetingDate', label:'📅 תאריך ושעת פגישה', placeholder:'', info:'⏰ בחר מתי מתוכננת הפגישה', type:'datetime-local' }
  ];

  return (
    <div style={{ background:'white', borderRadius:20, padding:40, boxShadow:'0 20px 60px rgba(0,0,0,0.15)', position:'relative', overflow:'hidden' }}>
      <h2 style={{ marginBottom:30, fontSize:'1.8em', fontWeight:'bold', textAlign:'center', background:'linear-gradient(135deg,#667eea,#764ba2)', WebkitBackgroundClip:'text', WebkitTextFillColor:'transparent' }}>📋 פרטי הליד</h2>
      <form onSubmit={handleSubmit}>
        {fields.map(f => (
          <div key={f.name} style={{ marginBottom:25 }}>
            <label htmlFor={f.name} style={{ display:'block', marginBottom:10, fontWeight:600 }}>{f.label}</label>
            <input
              type={f.type || 'number'}
              id={f.name}
              name={f.name}
              value={formData[f.name as keyof LeadFormData]}
              placeholder={f.placeholder}
              onChange={handleChange}
              onFocus={()=>setFocusedField(f.name)}
              onBlur={()=>setFocusedField(null)}
              style={inputStyle(f.name)}
              disabled={loading}
              required
            />
            <small style={{ color:'#888', fontSize:'0.85em', marginTop:6, display:'block' }}>{f.info}</small>
          </div>
        ))}
        {error && <div style={{ background:'linear-gradient(135deg,#ff6b6b,#ee5a6f)', color:'white', padding:15, borderRadius:12, marginTop:20, textAlign:'center', fontWeight:500, animation:'shake 0.5s ease' }}>⚠️ {error}</div>}
        <div style={{ display:'flex', gap:15, marginTop:35 }}>
          <button type="submit" disabled={loading || !validate()} style={buttonStyle(true)}>
            {loading ? <>⏳ מחשב...</> : <>🔮 חזה הצלחה</>}
          </button>
          <button type="button" onClick={handleReset} disabled={loading} style={buttonStyle(false)}>🔄 נקה</button>
        </div>
        {loading && <div style={{ marginTop:25, height:4, background:'#f0f0f0', borderRadius:10, overflow:'hidden', position:'relative' }}>
          <div style={{ position:'absolute', top:0, left:0, height:'100%', width:'50%', background:'linear-gradient(90deg,#667eea,#764ba2)', animation:'progress 1.5s ease-in-out infinite' }} />
        </div>}
      </form>

      <style>{`
        @keyframes shake {0%,100%{transform:translateX(0);}25%{transform:translateX(-10px);}75%{transform:translateX(10px);}}
        @keyframes progress {0%{left:-50%;}100%{left:100%;}}
      `}</style>
    </div>
  );
}
