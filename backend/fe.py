import joblib

cols = joblib.load("models/feature_columns.pkl")

print(len(cols))
print(cols[-10:])