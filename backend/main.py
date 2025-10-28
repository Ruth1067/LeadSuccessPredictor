from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from models import LeadInput, PredictionResponse
from data_utils import load_historical_data, calculate_statistics
from ai_client import predict_with_ai
from config import PORT

app = FastAPI(title="Lead Success Predictor API", version="1.0.0")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

historical_data = load_historical_data()

@app.get("/")
async def root():
    return {"message": "API פעיל"}

@app.post("/predict", response_model=PredictionResponse)
async def predict_lead_success(lead: LeadInput):
    stats = calculate_statistics(historical_data)
    prediction = predict_with_ai(lead, stats)
    return prediction
