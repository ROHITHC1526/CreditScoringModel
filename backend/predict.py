from pathlib import Path
import joblib
import pandas as pd
from xgboost import XGBClassifier

# ==============================
# Paths
# ==============================

BASE_DIR = Path(__file__).resolve().parent

MODEL_PATH = BASE_DIR / "models" / "best_credit_model.json"
SCALER_PATH = BASE_DIR / "models" / "scaler.pkl"
FEATURE_COLUMNS_PATH = BASE_DIR / "models" / "feature_columns.pkl"
LABEL_ENCODERS_PATH = BASE_DIR / "models" / "label_encoders.pkl"
NUMERIC_MEDIANS_PATH = BASE_DIR / "models" / "numeric_medians.pkl"

# ==============================
# Load Files
# ==============================

model = XGBClassifier()
model.load_model(MODEL_PATH)

scaler = joblib.load(SCALER_PATH)
feature_columns = joblib.load(FEATURE_COLUMNS_PATH)
label_encoders = joblib.load(LABEL_ENCODERS_PATH)
numeric_medians = joblib.load(NUMERIC_MEDIANS_PATH)


# ==============================
# Prediction Function
# ==============================

def predict_credit(request):

    # Create dataframe using training medians
    df = pd.DataFrame([numeric_medians])

    # Ensure every feature exists
    for col in feature_columns:
        if col not in df.columns:
            df[col] = 0

    df = df.reindex(columns=feature_columns)

    # ==========================
    # User Input
    # ==========================

    df["CNT_CHILDREN"] = request.children

    df["AMT_INCOME_TOTAL"] = request.income
    df["AMT_CREDIT"] = request.credit_amount
    df["AMT_ANNUITY"] = request.annuity
    df["AMT_GOODS_PRICE"] = request.goods_price

    df["DAYS_BIRTH"] = -(request.age * 365)
    df["DAYS_EMPLOYED"] = -(request.employment_days)

    df["CODE_GENDER"] = request.gender
    df["FLAG_OWN_CAR"] = request.own_car
    df["FLAG_OWN_REALTY"] = request.own_house

    df["NAME_CONTRACT_TYPE"] = "Cash loans"
    df["NAME_TYPE_SUITE"] = "Unaccompanied"

    df["NAME_INCOME_TYPE"] = request.income_type
    df["NAME_EDUCATION_TYPE"] = request.education
    df["NAME_FAMILY_STATUS"] = request.family_status
    df["NAME_HOUSING_TYPE"] = request.housing_type
    df["OCCUPATION_TYPE"] = request.occupation

    df["WEEKDAY_APPR_PROCESS_START"] = "MONDAY"
    df["ORGANIZATION_TYPE"] = "Business Entity Type 3"
    df["EMERGENCYSTATE_MODE"] = "No"

    # ==========================
    # Engineered Features
    # ==========================

    df["AGE_YEARS"] = request.age

    df["EMPLOYMENT_YEARS"] = request.employment_days / 365.0

    df["CREDIT_GOODS_RATIO"] = (
        request.credit_amount / max(request.goods_price, 1)
    )

    df["ANNUITY_INCOME_RATIO"] = (
        request.annuity / max(request.income, 1)
    )
    df["LOAN_INCOME_RATIO"] = (
    request.credit_amount / max(request.income, 1)
)

    # ==========================
    # Encode Categorical Columns
    # ==========================

    for column, encoder in label_encoders.items():

        if column in df.columns:

            try:
                df[column] = encoder.transform(
                    df[column].astype(str)
                )

            except ValueError:

                df[column] = 0

    # ==========================
    # Ensure scaler columns exist
    # ==========================

    numeric_columns = list(scaler.feature_names_in_)

    for col in numeric_columns:
        if col not in df.columns:
            df[col] = numeric_medians.get(col, 0)

    df[numeric_columns] = scaler.transform(
        df[numeric_columns].astype(float)
    )

    # ==========================
    # Final Column Order
    # ==========================


    df = df[feature_columns]

    # ==========================
    # Prediction
    # ==========================
    print("\nFinal columns:")
    print(df.columns.tolist())

    print("\nShape:", df.shape)

    print("\nEngineered features:")

    for col in [
        "AGE_YEARS",
        "EMPLOYMENT_YEARS",
        "LOAN_INCOME_RATIO",
        "ANNUITY_INCOME_RATIO",
        "CREDIT_GOODS_RATIO"
        ]:
        print(col, "->", col in df.columns)

    # Predict probability
    probability = model.predict_proba(df)[0][1]

        # Best threshold from optimization
    THRESHOLD = 0.15

    prediction = 1 if probability >= THRESHOLD else 0

    # ==========================
    # Risk Level
    # ==========================

    if probability < 0.15:
        risk = "Approved"
    elif probability < 0.35:
        risk = "Needs Manual Review"
    else:
        risk = "High Default Risk"

    # ==========================
    # Return
    # ==========================

    return {

        "prediction": int(prediction),

        "risk_level": risk,

        "default_probability": round(
            float(probability),
            4
        ),

        "risk_percentage": round(
            float(probability * 100),
            2
        )

    }