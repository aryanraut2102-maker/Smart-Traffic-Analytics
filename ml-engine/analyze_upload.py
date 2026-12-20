import pandas as pd
import json
import sys
import os

try:
    file_path = sys.argv[1]

    df = pd.read_csv(file_path)

    required_columns = [
        "date_time",
        "traffic_volume"
    ]

    missing_columns = [
        col for col in required_columns
        if col not in df.columns
    ]

    if missing_columns:
        raise ValueError(
            f"Missing required columns: {missing_columns}"
        )

    result = {
        "filename": os.path.basename(file_path),
        "total_records": int(len(df)),
        "total_columns": int(len(df.columns)),
        "columns": list(df.columns),
        "missing_values": int(df.isnull().sum().sum()),
        "average_traffic": round(
            float(df["traffic_volume"].mean()), 2
        ),
        "maximum_traffic": int(
            df["traffic_volume"].max()
        ),
        "minimum_traffic": int(
            df["traffic_volume"].min()
        )
    }

    print(json.dumps(result))

except Exception as error:
    print(json.dumps({"error": str(error)}))
    sys.exit(1)