import joblib
import optuna

from xgboost import XGBClassifier
from sklearn.metrics import roc_auc_score

# ===============================
# Load Data
# ===============================

X_train, X_test, y_train, y_test = joblib.load("../models/processed_data.pkl")


# ===============================
# Objective Function
# ===============================

def objective(trial):

    params = {

        "n_estimators": trial.suggest_int("n_estimators",100,500),

        "max_depth": trial.suggest_int("max_depth",3,10),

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
            10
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

        "random_state":42,

        "eval_metric":"logloss"

    }

    model = XGBClassifier(**params)

    model.fit(X_train,y_train)

    probability = model.predict_proba(X_test)[:,1]

    score = roc_auc_score(
        y_test,
        probability
    )

    return score


# ===============================
# Run Study
# ===============================

study = optuna.create_study(
    direction="maximize"
)

study.optimize(
    objective,
    n_trials=50
)

print("="*60)

print("Best ROC AUC :",study.best_value)

print("\nBest Parameters:\n")

for key,value in study.best_params.items():

    print(key,":",value)