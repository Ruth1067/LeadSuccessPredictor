# 🎯 מערכת חיזוי הצלחת לידים - Lead Success Predictor

מערכת Fullstack + AI לחיזוי הסתברות הצלחה של לידים על בסיס נתונים היסטוריים.

---

## 📋 תוכן עניינים

1. [דרישות מקדימות](#דרישות-מקדימות)
2. [התקנה](#התקנה)
3. [הרצת המערכת](#הרצת-המערכת)
4. [שימוש במערכת](#שימוש-במערכת)
5. [מבנה הפרויקט](#מבנה-הפרויקט)
6. [פתרון בעיות](#פתרון-בעיות)

---

## 🔧 דרישות מקדימות

לפני שמתחילים, ודא שמותקנים:

- **Python 3.9+** - [הורד כאן](https://www.python.org/downloads/)
- **Node.js 18+** - [הורד כאן](https://nodejs.org/)
- **OpenAI API Key** - [קבל כאן](https://platform.openai.com/api-keys)
- קובץ Excel עם נתוני לידים (`data.xlsx`)

---

## 📥 התקנה

### שלב 1: שכפול/הורדת הפרויקט

```bash
# יצירת תיקיית הפרויקט
mkdir lead-predictor
cd lead-predictor
```

### שלב 2: הקמת Backend (Python + FastAPI)

```bash
# יצירת תיקיית backend
mkdir backend
cd backend

# יצירת סביבה וירטואלית (מומלץ)
python -m venv venv

# הפעלת הסביבה הוירטואלית
# ב-Windows:
venv\Scripts\activate
# ב-Mac/Linux:
source venv/bin/activate

# התקנת הספריות
pip install -r requirements.txt

# יצירת קובץ .env
# העתק את הקוד הבא לקובץ .env:
echo "OPENAI_API_KEY=sk-proj-YOUR-KEY-HERE" > .env
echo "PORT=8000" >> .env
```

**⚠️ חשוב:** החלף את `YOUR-KEY-HERE` במפתח האמיתי שלך מ-OpenAI!

### שלב 3: הוספת קובץ הנתונים

העתק את קובץ `data.xlsx` לתיקיית `backend/`

הקובץ צריך להכיל את העמודות הבאות:
- `Sector_ID`
- `Geographice_Location_ID`
- `City_ID`
- `Lead_Managment_Comment_ID`
- `MeetingDate`
- `Is_Success` (YES/NO)

### שלב 4: הקמת Frontend (React)

```bash
# חזרה לתיקייה הראשית
cd ..

# יצירת תיקיית frontend
mkdir frontend
cd frontend

# התקנת Node.js packages
npm init -y
npm install react react-dom axios recharts
npm install -D vite @vitejs/plugin-react

# יצירת מבנה תיקיות
mkdir src
```

לאחר מכן, העתק את הקבצים הבאים:
- `vite.config.js`
- `index.html`
- `src/main.jsx`
- `src/App.jsx`
- `src/index.css`

---

## 🚀 הרצת המערכת

### אופן 1: הרצה ידנית (שני טרמינלים)

#### טרמינל 1 - Backend:

```bash
cd backend
# הפעל את הסביבה הוירטואלית אם היא לא פעילה
# Windows: venv\Scripts\activate
# Mac/Linux: source venv/bin/activate

# הרץ את השרת
python main.py
```

אתה אמור לראות:
```
==================================================
🚀 מפעיל את שרת Lead Success Predictor
==================================================
📍 כתובת: http://localhost:8000
📖 תיעוד API: http://localhost:8000/docs
==================================================

✅ נטענו X לידים מהקובץ
INFO:     Uvicorn running on http://0.0.0.0:8000
```

#### טרמינל 2 - Frontend:

```bash
cd frontend

# הרץ את הממשק
npm run dev
```

אתה אמור לראות:
```
  VITE v5.0.8  ready in 500 ms

  ➜  Local:   http://localhost:3000/
  ➜  Network: use --host to expose
```

### אופן 2: בדיקת תקינות

#### בדיקת Backend:

פתח דפדפן וגש ל:
- `http://localhost:8000` - צריך להציג הודעת ברוכים הבאים
- `http://localhost:8000/docs` - תיעוד אינטראקטיבי של ה-API
- `http://localhost:8000/health` - בדיקת תקינות

#### בדיקת Frontend:

פתח דפדפן וגש ל:
- `http://localhost:3000` - צריך להציג את ממשק המשתמש

---

## 💡 שימוש במערכת

### 1. פתיחת הממשק

גש ל-`http://localhost:3000` בדפדפן

### 2. מילוי פרטי הליד

הזן את הערכים הבאים (דוגמה):
- **תחום פעילות**: 6
- **אזור גיאוגרפי**: 2
- **עיר**: 132
- **הערת ניהול**: 1
- **תאריך ושעת פגישה**: בחר תאריך עתידי

### 3. קבלת תחזית

לחץ על "🔮 חזה הצלחה"

המערכת תציג:
- ✅ **אחוז הצלחה צפוי** (0-100%)
- 📊 **הגורמים המשפיעים ביותר** עם ציונים
- 📈 **גרף ויזואלי** של ההשפעות
- 🕐 **ניתוח מועד הפגישה** והמלצות

---

## 📁 מבנה הפרויקט

```
lead-predictor/
│
├── backend/                    # שרת Python
│   ├── main.py                # קובץ ראשי - כל הלוגיקה
│   ├── requirements.txt       # תלויות Python
│   ├── .env                   # משתני סביבה (סיסמאות)
│   ├── data.xlsx             # נתונים היסטוריים
│   └── venv/                 # סביבה וירטואלית
│
├── frontend/                  # ממשק React
│   ├── src/
│   │   ├── App.jsx           # רכיב ראשי
│   │   ├── main.jsx          # נקודת כניסה
│   │   └── index.css         # עיצוב
│   ├── index.html            # HTML ראשי
│   ├── vite.config.js        # הגדרות Vite
│   ├── package.json          # תלויות Node
│   └── node_modules/         # ספריות מותקנות
│
└── README.md                  # המדריך הזה
```

---

## 🔍 API Documentation

### POST /predict

**Request:**
```json
{
  "Sector_ID": 6,
  "Geographice_Location_ID": 2,
  "City_ID": 132,
  "Lead_Managment_Comment_ID": 1,
  "MeetingDate": "2025-09-30T12:33:37"
}
```

**Response:**
```json
{
  "probability_success_percent": 63.5,
  "top_factors": [
    {
      "factor": "תחום הפעילות",
      "impact": "גבוהה",
      "score": 8
    },
    {
      "factor": "מיקום גיאוגרפי",
      "impact": "בינונית",
      "score": 6
    },
    {
      "factor": "תזמון הפגישה",
      "impact": "נמוכה",
      "score": 4
    }
  ],
  "meeting_insights": {
    "timing_quality": "טוב",
    "recommendation": "מועד הפגישה מתאים - שעות הצהריים ביום חול"
  }
}
```

### GET /stats

מחזיר סטטיסטיקות על הנתונים ההיסטוריים

### GET /health

בדיקת תקינות השרת

---

## 🐛 פתרון בעיות

### בעיה: "OPENAI_API_KEY חסר"

**פתרון:**
1. ודא שיש לך קובץ `.env` בתיקיית `backend/`
2. ודא שהמפתח נכון ומתחיל ב-`sk-`
3. נסה להריץ: `python -c "from dotenv import load_dotenv; import os; load_dotenv(); print(os.getenv('OPENAI_API_KEY'))"`

### בעיה: "לא ניתן להתחבר לשרת"

**פתרון:**
1. ודא שהשרת רץ על `http://localhost:8000`
2. בדוק בטרמינל אם יש הודעות שגיאה
3. נסה לגשת ל-`http://localhost:8000/health` בדפדפן

### בעיה: "קובץ data.xlsx לא נמצא"

**פתרון:**
1. ודא שהקובץ נמצא בתיקיית `backend/`
2. ודא ששם הקובץ מדויק (case-sensitive)
3. המערכת תעבוד גם בלי הקובץ, אבל החיזויים יהיו פחות מדויקים

### בעיה: שגיאות בהתקנת packages

**Python:**
```bash
pip install --upgrade pip
pip install -r requirements.txt --no-cache-dir
```

**Node.js:**
```bash
rm -rf node_modules package-lock.json
npm install
```

### בעיה: CORS errors בדפדפן

**פתרון:**
ודא שהשרת מאפשר CORS (זה כבר מוגדר ב-`main.py`)

---

## 🎓 הסברים נוספים

### איך המערכת עובדת?

1. **Frontend** (React) - המשתמש מזין נתונים
2. **API Request** - הנתונים נשלחים לשרת
3. **Data Processing** - השרת קורא את קובץ האקסל
4. **AI Analysis** - השרת שולח ל-OpenAI לניתוח
5. **Response** - התוצאה חוזרת למשתמש
6. **Visualization** - התוצאות מוצגות בגרפים

### למה OpenAI?

המטלה דורשת שימוש בשירות AI חיצוני. OpenAI מספק:
- ✅ API פשוט לשימוש
- ✅ יכולת ניתוח טקסט ונתונים
- ✅ תוצאות איכותיות
- ✅ תיעוד מצוין

---

## 📞 תמיכה

אם נתקלת בבעיות:
1. בדוק את חלק "פתרון בעיות" למעלה
2. הסתכל בלוגים של השרת (`backend/`)
3. הסתכל ב-Console של הדפדפן (F12)
4. ודא שכל הקבצים במקום הנכון

---

## ✨ תכונות מתקדמות (א