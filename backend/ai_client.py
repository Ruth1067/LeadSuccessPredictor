import json
from config import client
from models import LeadInput
from data_utils import extract_meeting_features

def predict_with_ai(lead_data: LeadInput, stats: dict) -> dict:
    meeting_features = extract_meeting_features(lead_data.MeetingDate)
    
    prompt = f"""
    אתה מומחה לניתוח לידים. חזה אחוז הצלחה של ליד חדש והצג 3 גורמים משפיעים.
    נתונים: {lead_data.dict()}, סטטיסטיקות: {stats}, מאפייני פגישה: {meeting_features}
    החזר JSON בלבד:
    {{
        "probability_success_percent": <מספר 0-100>,
        "top_factors": [
            {{"factor": "שם גורם", "impact": "השפעה גבוהה/בינונית/נמוכה", "score": 1-10}}
        ],
        "meeting_insights": {{"timing_quality": "מצוין/טוב/בינוני/גרוע", "recommendation": "טקסט קצר"}}
    }}
    """
    response = client.chat.completions.create(
        model="gpt-4o-mini",
        messages=[
            {"role": "system", "content": "אתה מומחה לניתוח לידים. JSON בלבד."},
            {"role": "user", "content": prompt}
        ],
        temperature=0.7,
        max_tokens=500
    )

    text_output = response.choices[0].message.content.strip()
    if "```json" in text_output:
        text_output = text_output.split("```json")[1].split("```")[0]
    elif "```" in text_output:
        text_output = text_output.split("```")[1].split("```")[0]

    result = json.loads(text_output)
    return result
