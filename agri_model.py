import joblib
import numpy as np

yield_model = joblib.load("models/yield_model.pkl")
disease_model = joblib.load("models/disease_model.pkl")

# Crop-specific parameters
CROP_PARAMS = {
    'wheat': {'optimal_temp': (15, 25), 'optimal_moisture': (40, 60), 'optimal_ph': (6.0, 7.5), 'disease_sensitivity': 1.0, 'drought_sensitivity': 1.2},
    'rice': {'optimal_temp': (20, 35), 'optimal_moisture': (60, 80), 'optimal_ph': (5.5, 7.0), 'disease_sensitivity': 1.3, 'drought_sensitivity': 1.5},
    'corn': {'optimal_temp': (18, 32), 'optimal_moisture': (50, 70), 'optimal_ph': (5.8, 7.0), 'disease_sensitivity': 1.1, 'drought_sensitivity': 1.0},
    'soybean': {'optimal_temp': (20, 30), 'optimal_moisture': (45, 65), 'optimal_ph': (6.0, 7.0), 'disease_sensitivity': 0.9, 'drought_sensitivity': 1.1},
    'cotton': {'optimal_temp': (21, 35), 'optimal_moisture': (35, 55), 'optimal_ph': (5.8, 8.0), 'disease_sensitivity': 1.2, 'drought_sensitivity': 0.8},
}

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
    crop = CROP_PARAMS.get(crop_type, CROP_PARAMS['wheat'])

    # Yield prediction with crop-specific adjustments
    yield_prediction = float(yield_model.predict(features)[0])
    
    # Adjust yield based on optimal conditions for crop
    temp_min, temp_max = crop['optimal_temp']
    if temp_min <= temperature <= temp_max:
        yield_prediction *= 1.1  # Bonus for optimal temp
    elif temperature < temp_min - 5 or temperature > temp_max + 5:
        yield_prediction *= 0.8  # Penalty for extreme temp
    
    ph_min, ph_max = crop['optimal_ph']
    if ph_min <= soil_ph <= ph_max:
        yield_prediction *= 1.05  # Bonus for optimal pH
    
    yield_prediction = max(yield_prediction, 0)
    yield_prediction = min(yield_prediction, 8)
    yield_prediction = round(yield_prediction, 2)

    # Disease risk with crop sensitivity
    disease_prob = disease_model.predict_proba(features)[0][1]
    disease_score = disease_prob * 100 * crop['disease_sensitivity']
    
    # High humidity increases disease risk
    if humidity > 80:
        disease_score *= 1.2
    disease_score = min(round(disease_score, 2), 100)

    # Drought risk with crop sensitivity
    moist_min, moist_max = crop['optimal_moisture']
    if soil_moisture < moist_min * 0.5 and rainfall < 50:
        drought_score = 90 * crop['drought_sensitivity']
    elif soil_moisture < moist_min:
        drought_score = 65 * crop['drought_sensitivity']
    else:
        drought_score = 25
    drought_score = min(round(drought_score, 2), 100)

    return {
        "yield_prediction": yield_prediction,
        "disease_risk_score": disease_score,
        "drought_risk_score": drought_score
    }
