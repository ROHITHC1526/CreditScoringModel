import joblib
import pandas as pd
from xgboost import XGBClassifier
from pathlib import Path

BASE_DIR = Path(__file__).resolve().parent
MODEL_PATH = BASE_DIR / "models" / "best_credit_model.json"
SCALER_PATH = BASE_DIR / "models" / "scaler.pkl"
FEATURE_COLUMNS_PATH = BASE_DIR / "models" / "feature_columns.pkl"
LABEL_ENCODERS_PATH = BASE_DIR / "models" / "label_encoders.pkl"
NUMERIC_MEDIANS_PATH = BASE_DIR / "models" / "numeric_medians.pkl"

model = XGBClassifier()
model.load_model(MODEL_PATH)
scaler = joblib.load(SCALER_PATH)
feature_columns = joblib.load(FEATURE_COLUMNS_PATH)
label_encoders = joblib.load(LABEL_ENCODERS_PATH)
numeric_medians = joblib.load(NUMERIC_MEDIANS_PATH)

class MockRequest:
    def __init__(self, **kwargs):
        for k, v in kwargs.items():
            setattr(self, k, v)

def run_predict(req):
    df = pd.DataFrame([numeric_medians])
    for col in feature_columns:
        if col not in df.columns:
            df[col] = 0
    df = df.reindex(columns=feature_columns)

    df["CNT_CHILDREN"] = req.children
    df["AMT_INCOME_TOTAL"] = req.income
    df["AMT_CREDIT"] = req.credit_amount
    df["AMT_ANNUITY"] = req.annuity
    df["AMT_GOODS_PRICE"] = req.goods_price
    df["DAYS_BIRTH"] = -(req.age * 365)
    df["DAYS_EMPLOYED"] = -req.employment_days
    df["CODE_GENDER"] = req.gender
    df["FLAG_OWN_CAR"] = req.own_car
    df["FLAG_OWN_REALTY"] = req.own_house
    df["NAME_CONTRACT_TYPE"] = "Cash loans"
    df["NAME_TYPE_SUITE"] = "Unaccompanied"
    df["NAME_INCOME_TYPE"] = req.income_type
    df["NAME_EDUCATION_TYPE"] = req.education
    df["NAME_FAMILY_STATUS"] = req.family_status
    df["NAME_HOUSING_TYPE"] = req.housing_type
    df["OCCUPATION_TYPE"] = req.occupation
    df["WEEKDAY_APPR_PROCESS_START"] = "MONDAY"
    df["ORGANIZATION_TYPE"] = "Business Entity Type 3"
    df["EMERGENCYSTATE_MODE"] = "No"

    for column, encoder in label_encoders.items():
        if column in df.columns:
            try:
                df[column] = encoder.transform(df[column].astype(str))
            except ValueError:
                df[column] = 0

    numeric_columns = list(scaler.feature_names_in_)
    df[numeric_columns] = scaler.transform(df[numeric_columns].astype(float))

    prob = model.predict_proba(df)[0][1]
    pred = model.predict(df)[0]
    return pred, prob

# Test cases
req1 = MockRequest(
    children=0, income=100000.0, credit_amount=200000.0, annuity=10000.0, goods_price=200000.0,
    age=45, employment_days=5000, gender="F", own_car="Y", own_house="Y",
    income_type="Working", education="Higher education", family_status="Married",
    housing_type="House / apartment", occupation="Managers"
)

req2 = MockRequest(
    children=3, income=20000.0, credit_amount=800000.0, annuity=50000.0, goods_price=800000.0,
    age=22, employment_days=100, gender="M", own_car="N", own_house="N",
    income_type="Working", education="Secondary / secondary special", family_status="Single / not married",
    housing_type="With parents", occupation="Laborers"
)

print("Req 1 (High income, Higher education, low credit ratio, age 45):", run_predict(req1))
print("Req 2 (Low income, Secondary edu, high credit ratio, age 22):", run_predict(req2))
