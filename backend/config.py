import os
from dotenv import load_dotenv
from openai import OpenAI

# טוען משתני סביבה
load_dotenv()
OPENAI_API_KEY = os.getenv("OPENAI_API_KEY")
if not OPENAI_API_KEY:
    raise ValueError("❌ חסר OPENAI_API_KEY בקובץ .env!")

# יוצר לקוח OpenAI
client = OpenAI(api_key=OPENAI_API_KEY)

# הגדרות נוספות
PORT = int(os.getenv("PORT", 8000))
