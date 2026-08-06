import joblib
import pandas as pd

from xgboost import XGBClassifier

from sklearn.metrics import (
    precision_score,
    recall_score,
    f1_score,
    accuracy_score
)

# ============================
# Load Data
# ============================

X_train, X_test, y_train, y_test = joblib.load("../models/processed_data.pkl")

# ============================
# Load Model
# ============================

model = XGBClassifier()
model.load_model("../models/best_credit_model.json")

# ============================
# Predict Probabilities
# ============================

probability = model.predict_proba(X_test)[:, 1]

# ============================
# Test Multiple Thresholds
# ============================

results = []

for threshold in [0.10,0.15,0.20,0.25,0.30,0.35,0.40,0.45,0.50]:

    prediction = (probability >= threshold).astype(int)

    results.append({

        "Threshold": threshold,

        "Accuracy": accuracy_score(y_test, prediction),

        "Precision": precision_score(y_test, prediction),

        "Recall": recall_score(y_test, prediction),

        "F1": f1_score(y_test, prediction)

    })

# ============================
# Results
# ============================

results = pd.DataFrame(results)

print("\n")
print(results)

print("\nBest Threshold (Highest F1):")

best = results.loc[results["F1"].idxmax()]

print(best)