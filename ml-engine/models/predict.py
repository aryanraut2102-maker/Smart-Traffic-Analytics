import sys
import json
import joblib
import os
import pandas as pd

BASE_DIR = os.path.dirname(os.path.dirname(__file__))

MODEL_PATH = os.path.join(
    BASE_DIR,
    "models",
    "traffic_model.pkl"
)

model = joblib.load(MODEL_PATH)

try:
    input_data = json.loads(sys.argv[1])

    features = pd.DataFrame([{
        "temp": float(input_data["temp"]),
        "rain_1h": float(input_data["rain_1h"]),
        "snow_1h": float(input_data["snow_1h"]),
        "clouds_all": float(input_data["clouds_all"]),
        "hour": int(input_data["hour"]),
        "day": int(input_data["day"]),
        "month": int(input_data["month"]),
        "day_of_week": int(input_data["day_of_week"])
    }])

    prediction = model.predict(features)[0]

    print(json.dumps({
        "predicted_traffic": round(float(prediction), 2)
    }))

except Exception as error:
    print(json.dumps({
        "error": str(error)
    }))
    sys.exit(1)