import numpy as np
import pandas as pd
from sklearn.ensemble import RandomForestRegressor
from sklearn.linear_model import LogisticRegression
from sklearn.model_selection import train_test_split
import joblib
import os

np.random.seed(42)

n = 3000

data = pd.DataFrame({
    "soil_moisture": np.random.uniform(10, 80, n),
    "soil_ph": np.random.uniform(4.5, 8.5, n),
    "temperature": np.random.uniform(15, 45, n),
    "humidity": np.random.uniform(20, 95, n),
    "rainfall": np.random.uniform(0, 300, n),
})

# Yield formula (structured synthetic logic)
data["yield"] = (
    0.05 * data["soil_moisture"]
    + 0.04 * data["rainfall"]
    - 0.15 * abs(data["soil_ph"] - 6.5)
    - 0.07 * abs(data["temperature"] - 28)
    + np.random.normal(0, 0.5, n)
)

# Disease risk (classification target)
data["disease_risk"] = (
    (data["humidity"] > 75) & (data["temperature"] > 27)
).astype(int)

X = data[["soil_moisture","soil_ph","temperature","humidity","rainfall"]]

# Train Yield Model
X_train, X_test, y_train, y_test = train_test_split(X, data["yield"], test_size=0.2)
yield_model = RandomForestRegressor()
yield_model.fit(X_train, y_train)

# Train Disease Model
disease_model = LogisticRegression()
disease_model.fit(X, data["disease_risk"])

os.makedirs("models", exist_ok=True)
joblib.dump(yield_model, "models/yield_model.pkl")
joblib.dump(disease_model, "models/disease_model.pkl")

print("Models trained successfully.")
