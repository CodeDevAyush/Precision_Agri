from fastapi import FastAPI
from agri_model import predict_crop_outcome

app = FastAPI()

@app.post("/predict")
def predict(data: dict):
    result = predict_crop_outcome(**data)
    return result
