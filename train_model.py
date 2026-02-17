import numpy as np
import pandas as pd
from sklearn.ensemble import RandomForestRegressor
from sklearn.linear_model import LogisticRegression
from sklearn.model_selection import train_test_split
from sklearn.metrics import r2_score, accuracy_score
import joblib
import os

# -----------------------------
# 1️⃣ Generate Synthetic Agro Data
# -----------------------------

np.random.seed(42)
n = 3000

data = pd.DataFrame({
    "soil_moisture": np.random.uniform(10, 80, n),
    "soil_ph": np.random.uniform(4.5, 8.5, n),
    "temperature": np.random.uniform(15, 45, n),
    "humidity": np.random.uniform(20, 95, n),
    "rainfall": np.random.uniform(0, 300, n),
})

# -----------------------------
# 2️⃣ Structured Yield Logic
# -----------------------------

data["yield"] = (
    0.05 * data["soil_moisture"]
    + 0.04 * data["rainfall"]
    - 0.15 * abs(data["soil_ph"] - 6.5)
    - 0.07 * abs(data["temperature"] - 28)
    + np.random.normal(0, 0.5, n)
)

# -----------------------------
# 3️⃣ Disease Classification Logic
# -----------------------------

data["disease_risk"] = (
    (data["humidity"] > 75) & (data["temperature"] > 27)
).astype(int)

# -----------------------------
# 4️⃣ Feature Matrix
# -----------------------------

X = data[["soil_moisture","soil_ph","temperature","humidity","rainfall"]]

# -----------------------------
# 5️⃣ Train Yield Model
# -----------------------------

X_train, X_test, y_train, y_test = train_test_split(
    X, data["yield"], test_size=0.2, random_state=42
)

yield_model = RandomForestRegressor()
yield_model.fit(X_train, y_train)

y_pred = yield_model.predict(X_test)
yield_r2 = r2_score(y_test, y_pred)

# -----------------------------
# 6️⃣ Train Disease Model
# -----------------------------

X_train_d, X_test_d, y_train_d, y_test_d = train_test_split(
    X, data["disease_risk"], test_size=0.2, random_state=42
)

disease_model = LogisticRegression()
disease_model.fit(X_train_d, y_train_d)

disease_pred = disease_model.predict(X_test_d)
disease_accuracy = accuracy_score(y_test_d, disease_pred)

# -----------------------------
# 7️⃣ Save Models
# -----------------------------

os.makedirs("models", exist_ok=True)

joblib.dump(yield_model, "models/yield_model.pkl")
joblib.dump(disease_model, "models/disease_model.pkl")

# -----------------------------
# 8️⃣ Print Evaluation Metrics
# -----------------------------

print("\nModel Training Complete\n")
print("Yield Model R2 Score:", round(yield_r2, 3))
print("Disease Model Accuracy:", round(disease_accuracy, 3))
print("\nModels saved in 'models/' directory.\n")
