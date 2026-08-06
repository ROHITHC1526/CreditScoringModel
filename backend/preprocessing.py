import os
import joblib
import pandas as pd
import numpy as np

from sklearn.model_selection import train_test_split
from sklearn.preprocessing import LabelEncoder, StandardScaler
from imblearn.over_sampling import SMOTE

# -----------------------------
# Paths
# -----------------------------
DATA_PATH = os.path.join("..", "dataset", "application_train.csv")

OUTPUT_DIR = "outputs"
MODEL_DIR = "models"

os.makedirs(OUTPUT_DIR, exist_ok=True)
os.makedirs(MODEL_DIR, exist_ok=True)

# -----------------------------
# Load Dataset
# -----------------------------
df = pd.read_csv(DATA_PATH)

print("="*60)
print("Original Shape:", df.shape)

# -----------------------------
# Remove Duplicates
# -----------------------------
df.drop_duplicates(inplace=True)

print("After Removing Duplicates:", df.shape)

# -----------------------------
# Drop columns with >50% missing values
# -----------------------------
missing_percent = (df.isnull().sum() / len(df)) * 100

drop_columns = missing_percent[missing_percent > 50].index

print(f"\nDropping {len(drop_columns)} columns with >50% missing values.")

df.drop(columns=drop_columns, inplace=True)

print("Shape:", df.shape)

# -----------------------------
# Separate Target
# -----------------------------
y = df["TARGET"]

X = df.drop("TARGET", axis=1)

# ==========================================
# Feature Engineering
# ==========================================

# Loan to Income Ratio
if "AMT_CREDIT" in X.columns and "AMT_INCOME_TOTAL" in X.columns:
    X["LOAN_INCOME_RATIO"] = X["AMT_CREDIT"] / (X["AMT_INCOME_TOTAL"] + 1)

# Annuity to Income Ratio
if "AMT_ANNUITY" in X.columns and "AMT_INCOME_TOTAL" in X.columns:
    X["ANNUITY_INCOME_RATIO"] = X["AMT_ANNUITY"] / (X["AMT_INCOME_TOTAL"] + 1)

# Credit to Goods Price
if "AMT_CREDIT" in X.columns and "AMT_GOODS_PRICE" in X.columns:
    X["CREDIT_GOODS_RATIO"] = X["AMT_CREDIT"] / (X["AMT_GOODS_PRICE"] + 1)

# Age in Years
if "DAYS_BIRTH" in X.columns:
    X["AGE_YEARS"] = abs(X["DAYS_BIRTH"]) / 365

# Employment in Years
if "DAYS_EMPLOYED" in X.columns:
    X["EMPLOYMENT_YEARS"] = abs(X["DAYS_EMPLOYED"]) / 365

# -----------------------------
# Numerical Columns
# -----------------------------
num_cols = X.select_dtypes(include=["int64","float64"]).columns

# Fill missing values
X[num_cols] = X[num_cols].fillna(X[num_cols].median())

# -----------------------------
# Categorical Columns
# -----------------------------
cat_cols = X.select_dtypes(include=["object"]).columns

label_encoders = {}

for col in cat_cols:

    X[col] = X[col].fillna(X[col].mode()[0])

    encoder = LabelEncoder()

    X[col] = encoder.fit_transform(X[col])

    label_encoders[col] = encoder

# -----------------------------
# Train Test Split
# -----------------------------
X_train, X_test, y_train, y_test = train_test_split(
    X,
    y,
    test_size=0.2,
    random_state=42,
    stratify=y
)
# -----------------------------
# Balance Training Data (SMOTE)
# -----------------------------

smote = SMOTE(
    random_state=42,
    sampling_strategy=1.0
)

X_train, y_train = smote.fit_resample(
    X_train,
    y_train
)

print("\nAfter SMOTE")
print(y_train.value_counts())

# -----------------------------
# Standard Scaling
# -----------------------------
scaler = StandardScaler()

X_train[num_cols] = scaler.fit_transform(X_train[num_cols])

X_test[num_cols] = scaler.transform(X_test[num_cols])
# ======================================
# Save preprocessing objects
# ======================================

joblib.dump(
    scaler,
    os.path.join(MODEL_DIR, "scaler.pkl")
)

joblib.dump(
    list(X.columns),
    os.path.join(MODEL_DIR, "feature_columns.pkl")
)

joblib.dump(
    label_encoders,
    os.path.join(MODEL_DIR, "label_encoders.pkl")
)

joblib.dump(
    X.median(numeric_only=True).to_dict(),
    os.path.join(MODEL_DIR, "numeric_medians.pkl")
)

joblib.dump(
    (X_train, X_test, y_train, y_test),
    os.path.join(MODEL_DIR, "processed_data.pkl")
)
print("\nPreprocessing Completed Successfully!")

print("\nSaved Files:")
print("../models/scaler.pkl")
print("../models/processed_data.pkl")