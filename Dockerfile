# ---------- שלב 1: בניית ה-Frontend ----------
FROM node:18 AS frontend-builder

WORKDIR /app/frontend

# העתקת קובצי package.json ו- package-lock.json
COPY frontend/package*.json ./

# התקנת התלויות
RUN npm install

# העתקת כל קבצי ה-Frontend
COPY frontend/ .

# הפעלת Vite build בלבד (בלי tsc)
RUN npx vite build

# ---------- שלב 2: הרצת ה-Backend עם Python ----------
FROM python:3.10-slim

WORKDIR /app

# העתקת קובץ הדרישות והתקנת התלויות
COPY backend/requirements.txt .
RUN pip install --trusted-host pypi.org --trusted-host files.pythonhosted.org -r requirements.txt

# העתקת קבצי ה-Backend
COPY backend/ .

# העתקת תיקיית ה-Frontend המוכנה מהשלב הקודם
COPY --from=frontend-builder /app/frontend/dist ./frontend/dist

# הגדרת הפורט
EXPOSE 8000

# פקודת הרצת ה-Backend (למשל FastAPI)
CMD ["uvicorn", "main:app", "--host", "0.0.0.0", "--port", "8000"]
