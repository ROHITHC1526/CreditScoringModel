import joblib
import optuna
import numpy as np

from sklearn.model_selection import StratifiedKFold
from sklearn.metrics import roc_auc_score

from xgboost import XGBClassifier

# ===============================
# Load Data
# ===============================

X_train, X_test, y_train, y_test = joblib.load("../models/processed_data.pkl")

# ===============================
# Calculate Scale Pos Weight
# ===============================

negative = (y_train == 0).sum()
positive = (y_train == 1).sum()

scale_pos_weight = negative / positive

print("Scale Pos Weight :", scale_pos_weight)

# ===============================
# Cross Validation
# ===============================

cv = StratifiedKFold(
    n_splits=5,
    shuffle=True,
    random_state=42
)

# ===============================
# Optuna Objective Function
# ===============================

def objective(trial):

    params = {

        "n_estimators": trial.suggest_int("n_estimators", 100, 600),

        "max_depth": trial.suggest_int("max_depth", 3, 10),

        "learning_rate": trial.suggest_float(
            "learning_rate",
            0.01,
            0.3,
            log=True
        ),

        "subsample": trial.suggest_float(
            "subsample",
            0.6,
            1.0
        ),

        "colsample_bytree": trial.suggest_float(
            "colsample_bytree",
            0.6,
            1.0
        ),

        "min_child_weight": trial.suggest_int(
            "min_child_weight",
            1,
            15
        ),

        "gamma": trial.suggest_float(
            "gamma",
            0,
            5
        ),

        "reg_alpha": trial.suggest_float(
            "reg_alpha",
            0,
            5
        ),

        "reg_lambda": trial.suggest_float(
            "reg_lambda",
            0,
            5
        ),

        "scale_pos_weight": scale_pos_weight,

        "random_state": 42,

        "eval_metric": "logloss",

        "tree_method": "hist"

    }

    scores = []

    for train_idx, valid_idx in cv.split(X_train, y_train):

        X_tr = X_train.iloc[train_idx]
        X_val = X_train.iloc[valid_idx]

        y_tr = y_train.iloc[train_idx]
        y_val = y_train.iloc[valid_idx]

        model = XGBClassifier(**params)

        model.fit(
            X_tr,
            y_tr,
            verbose=False
        )

        prob = model.predict_proba(X_val)[:, 1]

        auc = roc_auc_score(
            y_val,
            prob
        )

        scores.append(auc)

    return np.mean(scores)

    # ===============================
# Run Optuna
# ===============================

study = optuna.create_study(
    direction="maximize"
)

study.optimize(
    objective,
    n_trials=50,
    show_progress_bar=True
)

print("=" * 60)
print("Best ROC AUC :", study.best_value)
print("=" * 60)

print("\nBest Parameters\n")

for key, value in study.best_params.items():
    print(f"{key}: {value}")    