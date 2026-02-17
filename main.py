from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from agri_model import predict_crop_outcome
from weather import fetch_weather

app = FastAPI()

# Add CORS middleware to allow frontend requests
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173", "http://127.0.0.1:5173"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get("/")
def root():
    return {"status": "running", "message": "Precision Agriculture API"}

@app.post("/predict")
def predict(data: dict):

    weather_data = fetch_weather(data["region"])

    data["temperature"] = weather_data["temperature"]
    data["humidity"] = weather_data["humidity"]
    data["rainfall"] = weather_data["rainfall"]

    result = predict_crop_outcome(**data)

    return result
