import os
import pandas as pd
import matplotlib.pyplot as plt
import seaborn as sns
import missingno as msno

# -----------------------------
# Create output folder
# -----------------------------
OUTPUT_DIR = "outputs"
os.makedirs(OUTPUT_DIR, exist_ok=True)

# -----------------------------
# Load Dataset
# -----------------------------
DATASET_PATH = os.path.join("..", "dataset", "application_train.csv")

df = pd.read_csv(DATASET_PATH)

print("=" * 60)
print("DATASET SHAPE")
print("=" * 60)
print(df.shape)

# -----------------------------
# Missing Values
# -----------------------------
missing = df.isnull().sum()
missing = missing[missing > 0].sort_values(ascending=False)

missing_percent = (missing / len(df)) * 100

missing_df = pd.DataFrame({
    "Missing Count": missing,
    "Missing %": missing_percent
})

print("\nTop Missing Columns")
print(missing_df.head(20))

missing_df.to_csv(os.path.join(OUTPUT_DIR, "missing_values.csv"))

# -----------------------------
# Target Distribution
# -----------------------------
plt.figure(figsize=(6,4))
sns.countplot(x="TARGET", data=df)
plt.title("Target Distribution")
plt.savefig(os.path.join(OUTPUT_DIR, "target_distribution.png"))
plt.close()

# -----------------------------
# Missing Value Visualization
# -----------------------------
plt.figure(figsize=(15,6))
msno.matrix(df)
plt.savefig(os.path.join(OUTPUT_DIR, "missing_matrix.png"))
plt.close()

# -----------------------------
# Correlation Heatmap
# -----------------------------
numeric_df = df.select_dtypes(include=["int64", "float64"])

corr = numeric_df.corr()

plt.figure(figsize=(15,12))
sns.heatmap(
    corr,
    cmap="coolwarm",
    center=0
)
plt.title("Correlation Heatmap")
plt.savefig(os.path.join(OUTPUT_DIR, "correlation_heatmap.png"))
plt.close()

print("\nEDA Completed Successfully!")
print(f"Results saved inside '{OUTPUT_DIR}' folder.")