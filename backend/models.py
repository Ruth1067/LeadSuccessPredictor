from pydantic import BaseModel, Field
from typing import List, Dict

class LeadInput(BaseModel):
    Sector_ID: int = Field(..., ge=0)
    Geographice_Location_ID: int = Field(..., ge=0)
    City_ID: int = Field(..., ge=0)
    Lead_Managment_Comment_ID: int = Field(..., ge=0)
    MeetingDate: str = Field(...)

class PredictionResponse(BaseModel):
    probability_success_percent: float
    top_factors: List[Dict]
    meeting_insights: Dict
