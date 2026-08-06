import joblib

from xgboost import XGBClassifier

from sklearn.metrics import (
    accuracy_score,
    precision_score,
    recall_score,
    f1_score,
    roc_auc_score,
    classification_report,
    confusion_matrix
)

# =====================================
# Load Data
# =====================================

X_train, X_test, y_train, y_test = joblib.load("../models/processed_data.pkl")

# =====================================
# Best Parameters
# (Replace with your ORIGINAL best Optuna parameters)
# =====================================

model = XGBClassifier(

    n_estimators=473,
    max_depth=8,
    learning_rate=0.05035245724454105,

    subsample=0.7038105937599394,

    colsample_bytree=0.8301790064978068,

    min_child_weight=10,

    gamma=4.953150627769636,

    reg_alpha=1.318180172611814,

    reg_lambda=2.2915093509687665,

    random_state=42,

    eval_metric="logloss"

)

# =====================================
# Train
# =====================================

model.fit(X_train, y_train)

# =====================================
# Prediction
# =====================================

probability = model.predict_proba(X_test)[:, 1]

threshold = 0.30   # we'll experiment with this

prediction = (probability >= threshold).astype(int)

probability = model.predict_proba(X_test)[:,1]

# =====================================
# Metrics
# =====================================

print("="*60)

print("Accuracy :", accuracy_score(y_test,prediction))

print("Precision:", precision_score(y_test,prediction))

print("Recall   :", recall_score(y_test,prediction))

print("F1 Score :", f1_score(y_test,prediction))

print("ROC AUC  :", roc_auc_score(y_test,probability))

print("\nConfusion Matrix\n")

print(confusion_matrix(y_test,prediction))

print("\nClassification Report\n")

print(classification_report(y_test,prediction))

# =====================================
# Save Model
# =====================================

model.save_model("../models/best_credit_model.json")

joblib.dump(
    model,
    "../models/best_credit_model.pkl"
)

print("\nModel Saved Successfully")