from agri_model import predict_crop_outcome

test_input = {
    "crop_type": "wheat",
    "soil_moisture": 30,
    "soil_ph": 6.2,
    "temperature": 29,
    "humidity": 85,
    "rainfall": 120,
    "region": "Maharashtra"
}

result = predict_crop_outcome(**test_input)

print("Test Input:", test_input)
print("Prediction Output:", result)
