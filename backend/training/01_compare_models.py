import joblib
import pandas as pd

from sklearn.linear_model import LogisticRegression
from sklearn.tree import DecisionTreeClassifier
from sklearn.ensemble import RandomForestClassifier

from xgboost import XGBClassifier
# pyrefly: ignore [missing-import]
from lightgbm import LGBMClassifier

from sklearn.metrics import (
    accuracy_score,
    precision_score,
    recall_score,
    f1_score,
    roc_auc_score
)

# ==========================
# Load Processed Data
# ==========================

X_train, X_test, y_train, y_test = joblib.load("../models/processed_data.pkl")

print("Training Shape :", X_train.shape)
print("Testing Shape  :", X_test.shape)

# ==========================
# Models
# ==========================

models = {

    "Logistic Regression":
        LogisticRegression(max_iter=1000),

    "Decision Tree":
        DecisionTreeClassifier(random_state=42),

    "Random Forest":
        RandomForestClassifier(
            n_estimators=200,
            random_state=42
        ),

    "XGBoost":
        XGBClassifier(
            random_state=42,
            eval_metric="logloss"
        ),

    "LightGBM":
        LGBMClassifier(random_state=42)

}

results = []

# ==========================
# Train Models
# ==========================

for name, model in models.items():

    print("\nTraining", name)

    model.fit(X_train, y_train)

    pred = model.predict(X_test)

    prob = model.predict_proba(X_test)[:,1]

    results.append({

        "Model": name,

        "Accuracy":
            accuracy_score(y_test,pred),

        "Precision":
            precision_score(y_test,pred),

        "Recall":
            recall_score(y_test,pred),

        "F1":
            f1_score(y_test,pred),

        "ROC_AUC":
            roc_auc_score(y_test,prob)

    })

# ==========================
# Results
# ==========================

results = pd.DataFrame(results)

results = results.sort_values(
    by="ROC_AUC",
    ascending=False
)

print("\n")
print("="*70)

print(results)

print("="*70)