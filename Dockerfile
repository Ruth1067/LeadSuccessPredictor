# ---------- שלב 1: בניית ה-Frontend ----------
FROM node:18 AS frontend-builder
WORKDIR /app/frontend

# התקנת תלויות ובניית פרונטאנד
COPY frontend/package*.json ./
RUN npm install
COPY frontend/ .
RUN npm run build

# ---------- שלב 2: הרצת ה-Backend עם FastAPI ----------
FROM python:3.10-slim

# הגדרות בסיסיות
ENV PYTHONDONTWRITEBYTECODE=1
ENV PYTHONUNBUFFERED=1

WORKDIR /app

# התקנת תלויות
COPY backend/requirements.txt .
RUN pip install --no-cache-dir -r requirements.txt

# העתקת קבצי השרת
COPY backend/ .

# העתקת בניית הפרונטאנד (build) לתוך backend/public
COPY --from=frontend-builder /app/frontend/dist ./frontend_dist

# חשיפת הפורט
EXPOSE 8000

# הרצת השרת עם Gunicorn + Uvicorn
CMD ["gunicorn", "--bind", "0.0.0.0:8000", "-k", "uvicorn.workers.UvicornWorker", "main:app"]
