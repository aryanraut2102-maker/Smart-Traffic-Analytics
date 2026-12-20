import pandas as pd
import json
import os

BASE_DIR = os.path.dirname(__file__)

DATA_PATH = os.path.join(
    BASE_DIR,
    "data",
    "Metro_Interstate_Traffic_Volume.csv"
)

df = pd.read_csv(DATA_PATH)

traffic = df["traffic_volume"]

# Convert date column
df["date_time"] = pd.to_datetime(df["date_time"])

# Hourly analysis
df["hour"] = df["date_time"].dt.hour

hourly = (
    df.groupby("hour")["traffic_volume"]
    .mean()
    .round(2)
)

# Statistics
analytics = {
    "total_records": int(len(df)),
    "average_traffic": round(float(traffic.mean()), 2),
    "median_traffic": round(float(traffic.median()), 2),
    "maximum_traffic": int(traffic.max()),
    "minimum_traffic": int(traffic.min()),
    "standard_deviation": round(float(traffic.std()), 2),
    "hourly_traffic": [
        {
            "hour": int(hour),
            "traffic": float(value)
        }
        for hour, value in hourly.items()
    ]
}

# Save JSON
OUTPUT_PATH = os.path.join(BASE_DIR, "analytics.json")

with open(OUTPUT_PATH, "w") as file:
    json.dump(analytics, file, indent=4)

print("Actual dataset analytics generated successfully!")
print(json.dumps(analytics, indent=4))