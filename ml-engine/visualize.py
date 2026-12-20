import pandas as pd
import matplotlib.pyplot as plt
import os

# Dataset location
BASE_DIR = os.path.dirname(__file__)
DATA_PATH = os.path.join(
    BASE_DIR,
    "data",
    "Metro_Interstate_Traffic_Volume.csv"
)

# Load dataset
df = pd.read_csv(DATA_PATH)

# Convert date_time column
df["date_time"] = pd.to_datetime(df["date_time"])

# Extract hour
df["hour"] = df["date_time"].dt.hour

# Calculate average traffic by hour
hourly_traffic = df.groupby("hour")["traffic_volume"].mean()

# Create output folder
output_folder = os.path.join(BASE_DIR, "graphs")
os.makedirs(output_folder, exist_ok=True)

# Graph 1: Hourly Traffic Pattern
plt.figure(figsize=(10, 5))
hourly_traffic.plot(kind="line", marker="o")
plt.title("Average Traffic Volume by Hour")
plt.xlabel("Hour of Day")
plt.ylabel("Average Traffic Volume")
plt.xticks(range(24))
plt.grid(True)
plt.tight_layout()

plt.savefig(os.path.join(output_folder, "hourly_traffic.png"))
plt.close()

# Graph 2: Traffic Volume Distribution
plt.figure(figsize=(10, 5))
plt.hist(df["traffic_volume"], bins=30, edgecolor="black")
plt.title("Traffic Volume Distribution")
plt.xlabel("Traffic Volume")
plt.ylabel("Frequency")
plt.grid(True)
plt.tight_layout()

plt.savefig(os.path.join(output_folder, "traffic_distribution.png"))
plt.close()

print("Traffic graphs generated successfully!")
print("Check ml-engine/graphs folder.")