import joblib
import pandas as pd
import matplotlib.pyplot as plt

from xgboost import XGBClassifier

# Load data
X_train, X_test, y_train, y_test = joblib.load("../models/processed_data.pkl")

# Load best model
model = XGBClassifier()
model.load_model("../models/best_credit_model.json")

# Feature Importance
importance = pd.DataFrame({
    "Feature": X_train.columns,
    "Importance": model.feature_importances_
})

importance = importance.sort_values(
    by="Importance",
    ascending=False
)

print(importance.head(30))

plt.figure(figsize=(10,15))
plt.barh(
    importance["Feature"][:30],
    importance["Importance"][:30]
)
plt.gca().invert_yaxis()
plt.title("Top 30 Important Features")
plt.tight_layout()
plt.show()