import joblib
import numpy as np

yield_model = joblib.load("models/yield_model.pkl")
disease_model = joblib.load("models/disease_model.pkl")

def predict_crop_outcome(
    crop_type,
    soil_moisture,
    soil_ph,
    temperature,
    humidity,
    rainfall,
    region
):

    features = np.array([[soil_moisture, soil_ph, temperature, humidity, rainfall]])

    yield_prediction = float(yield_model.predict(features)[0])
    yield_prediction = max(yield_prediction, 0)    
    yield_prediction = min(yield_prediction, 8)     
    yield_prediction = round(yield_prediction, 2)


    disease_prob = disease_model.predict_proba(features)[0][1]
    disease_score = round(disease_prob * 100, 2)

    # Drought rule
    if soil_moisture < 25 and rainfall < 50:
        drought_score = 90
    elif soil_moisture < 35:
        drought_score = 65
    else:
        drought_score = 25

    return {
        "yield_prediction": yield_prediction,
        "disease_risk_score": disease_score,
        "drought_risk_score": drought_score
    }
