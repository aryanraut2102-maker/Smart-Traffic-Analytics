
import pandas as pd
import os
import joblib

from sklearn.ensemble import RandomForestRegressor
from sklearn.metrics import mean_absolute_error, r2_score

BASE_DIR = os.path.dirname(os.path.dirname(__file__))

DATA_PATH = os.path.join(
    BASE_DIR,
    "data",
    "Metro_Interstate_Traffic_Volume.csv"
)

MODEL_PATH = os.path.join(
    BASE_DIR,
    "models",
    "traffic_model.pkl"
)

df = pd.read_csv(DATA_PATH)

df["date_time"] = pd.to_datetime(df["date_time"])

df["hour"] = df["date_time"].dt.hour
df["day"] = df["date_time"].dt.day
df["month"] = df["date_time"].dt.month
df["day_of_week"] = df["date_time"].dt.day_of_week

features = [
    "temp",
    "rain_1h",
    "snow_1h",
    "clouds_all",
    "hour",
    "day",
    "month",
    "day_of_week"
]

X = df[features]
y = df["traffic_volume"]

split_index = int(len(df) * 0.8)

X_train = X.iloc[:split_index]
X_test = X.iloc[split_index:]

y_train = y.iloc[:split_index]
y_test = y.iloc[split_index:]

model = RandomForestRegressor(
    n_estimators=20,
    max_depth=12,
    min_samples_leaf=2,
    random_state=42,
    n_jobs=1
)

model.fit(X_train, y_train)

predictions = model.predict(X_test)

print("MODEL PERFORMANCE")
print("-----------------")
print("MAE:", mean_absolute_error(y_test, predictions))
print("R2 Score:", r2_score(y_test, predictions))

os.makedirs(os.path.dirname(MODEL_PATH), exist_ok=True)

joblib.dump(model, MODEL_PATH, compress=3)

print("Lightweight model trained and saved successfully!")
