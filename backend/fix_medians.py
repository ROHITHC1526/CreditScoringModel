import os
import joblib
import pandas as pd
from pathlib import Path

# Compute raw medians from original application_train.csv
DATA_PATH = Path("../dataset/application_train.csv")
if not DATA_PATH.exists():
    print("Dataset not found at", DATA_PATH)
    exit()

print("Loading dataset...")
df = pd.read_csv(DATA_PATH)

# Drop TARGET
if "TARGET" in df.columns:
    X = df.drop("TARGET", axis=1)
else:
    X = df

# Numerical columns
num_cols = X.select_dtypes(include=["int64", "float64"]).columns

print("Calculating raw medians for numeric columns...")
raw_medians = X[num_cols].median()

# Ensure we have all columns in scaler.feature_names_in_
scaler = joblib.load("models/scaler.pkl")
scaler_features = list(scaler.feature_names_in_)

# Filter raw medians to match scaler features exactly
raw_medians_filtered = raw_medians[scaler_features]

# Dump to numeric_medians.pkl
joblib.dump(raw_medians_filtered.to_dict(), "models/numeric_medians.pkl")
print("Saved raw medians to models/numeric_medians.pkl")
