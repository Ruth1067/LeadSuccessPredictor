import pandas as pd
from datetime import datetime

def load_historical_data(file_path="Leads_table.xlsx"):
    try:
        df = pd.read_excel(file_path)
        print(f"✅ נטענו {len(df)} לידים מהקובץ")
        return df
    except Exception as e:
        print(f"⚠️ לא ניתן לטעון קובץ: {e}")
        return None

def extract_meeting_features(meeting_date_str: str) -> dict:
    try:
        dt = datetime.fromisoformat(meeting_date_str.replace('Z', '+00:00'))
        return {
            "day_of_week": dt.strftime("%A"),
            "hour": dt.hour,
            "month": dt.month,
            "is_morning": 6 <= dt.hour < 12,
            "is_afternoon": 12 <= dt.hour < 18,
            "is_evening": 18 <= dt.hour < 22,
            "is_weekend": dt.weekday() >= 5
        }
    except:
        return {}

def calculate_statistics(df: pd.DataFrame) -> dict:
    if df is None or len(df) == 0:
        return {"total_leads": 0, "success_rate": 50.0}
    total = len(df)
    successful = len(df[df['Is_Success'] == 'YES'])
    return {
        "total_leads": total,
        "success_rate": round((successful / total) * 100, 2),
        "by_sector": df.groupby('Sector_ID')['Is_Success'].apply(lambda x: round((x == 'YES').sum()/len(x)*100,2)).to_dict(),
        "by_location": df.groupby('Geographice_Location_ID')['Is_Success'].apply(lambda x: round((x == 'YES').sum()/len(x)*100,2)).to_dict()
    }
