import pandas as pd

# Dataset path
DATA_PATH = "../dataset/application_train.csv"

# Load dataset
try:
    df = pd.read_csv(DATA_PATH)
    print("✅ Dataset loaded successfully!")
except FileNotFoundError:
    print("❌ Dataset not found. Check the path.")
    exit()

# Basic Information
print("\n========== DATASET SHAPE ==========")
print(df.shape)

print("\n========== FIRST 5 ROWS ==========")
print(df.head())

print("\n========== COLUMN INFORMATION ==========")
print(df.info())

print("\n========== MISSING VALUES ==========")
print(df.isnull().sum().sort_values(ascending=False).head(20))

print("\n========== TARGET DISTRIBUTION ==========")
print(df["TARGET"].value_counts())

print("\n========== TARGET PERCENTAGE ==========")
print(df["TARGET"].value_counts(normalize=True) * 100)

print("\n========== STATISTICAL SUMMARY ==========")
print(df.describe())