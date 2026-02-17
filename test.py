from agri_model import predict_crop_outcome, generate_recommendations

inputs = {
    "crop_type": "wheat",
    "soil_moisture": 22,
    "soil_ph": 5.2,
    "temperature": 32,
    "humidity": 85,
    "rainfall": 40,
    "region": "Maharashtra"
}

prediction = predict_crop_outcome(**inputs)
recommendations = generate_recommendations(**inputs, prediction_output=prediction)

print("Prediction:", prediction)
print("Recommendations:", recommendations)
