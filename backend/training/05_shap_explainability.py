import joblib
import shap
import pandas as pd
import matplotlib.pyplot as plt

from xgboost import XGBClassifier

# ===============================
# Load Data
# ===============================

X_train, X_test, y_train, y_test = joblib.load("../models/processed_data.pkl")

# ===============================
# Load Model
# ===============================

model = XGBClassifier()
model.load_model("../models/best_credit_model.json")

# ===============================
# SHAP Explainer
# ===============================

explainer = shap.TreeExplainer(model)

# Explain first customer
sample = X_test.iloc[[0]]

shap_values = explainer.shap_values(sample)

print("Prediction Probability:")
print(model.predict_proba(sample))

print("\nTop Feature Contributions")

importance = pd.DataFrame({

    "Feature": sample.columns,

    "SHAP Value": shap_values[0]

})

importance["Absolute"] = importance["SHAP Value"].abs()

importance = importance.sort_values(
    by="Absolute",
    ascending=False
)

print(importance.head(15))

# ===============================
# Plot
# ===============================

shap.initjs()

shap.plots.waterfall(
    shap.Explanation(
        values=shap_values[0],
        base_values=explainer.expected_value,
        data=sample.iloc[0],
        feature_names=sample.columns
    ),
    max_display=15
)