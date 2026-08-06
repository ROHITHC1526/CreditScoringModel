import joblib

# Load processed data
X_train, X_test, y_train, y_test = joblib.load("models/processed_data.pkl")

print("X_train Shape:", X_train.shape)

# Calculate medians
numeric_medians = X_train.median(numeric_only=True)

# Save medians
joblib.dump(numeric_medians, "models/numeric_medians.pkl")

print("numeric_medians.pkl created successfully!")