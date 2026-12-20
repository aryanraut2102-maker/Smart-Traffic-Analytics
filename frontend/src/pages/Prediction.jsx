import { useState } from "react";
import axios from "axios";
import {
  BrainCircuit,
  CloudRain,
  Thermometer,
  Wind
} from "lucide-react";

const API_BASE_URL = "https://smart-traffic-backend-xvbs.onrender.com";

function Prediction() {
  const [form, setForm] = useState({
    temp: 288.5,
    rain_1h: 0,
    snow_1h: 0,
    clouds_all: 40,
    hour: 17,
    day: 15,
    month: 6,
    day_of_week: 1
  });

  const [prediction, setPrediction] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
  };

  const handlePredict = async (e) => {
    e.preventDefault();

    setLoading(true);
    setError("");
    setPrediction(null);

    try {
      const response = await axios.post(
        `${API_BASE_URL}/api/predict`,
        Object.fromEntries(
          Object.entries(form).map(([key, value]) => [
            key,
            Number(value)
          ])
        )
      );

      setPrediction(response.data.predicted_traffic);
    } catch (err) {
      console.error("Prediction API error:", err.response?.data || err.message);
      setError(
        err.response?.data?.details ||
        err.response?.data?.error ||
        err.message ||
        "Prediction failed."
      );
    } finally {
      setLoading(false);
    }
  };

  const fields = [
    ["temp", "Temperature (Kelvin)", Thermometer],
    ["rain_1h", "Rainfall (mm)", CloudRain],
    ["snow_1h", "Snowfall (mm)", CloudRain],
    ["clouds_all", "Cloud Coverage (%)", Wind],
    ["hour", "Hour (0–23)", BrainCircuit],
    ["day", "Day (1–31)", BrainCircuit],
    ["month", "Month (1–12)", BrainCircuit],
    ["day_of_week", "Weekday (0–6)", BrainCircuit]
  ];

  return (
    <div className="prediction-page">
      <div className="dashboard-heading">
        <div>
          <p className="eyebrow">MACHINE LEARNING MODULE</p>
          <h1>Traffic Prediction</h1>
          <p>Predict traffic volume using environmental and time inputs.</p>
        </div>
      </div>

      <div className="glass-card prediction-form-card">
        <h2>
          <BrainCircuit size={23} />
          Prediction Parameters
        </h2>

        <form onSubmit={handlePredict}>
          <div className="prediction-grid">
            {fields.map(([name, label, Icon]) => (
              <div className="prediction-field" key={name}>
                <label>{label}</label>
                <div className="prediction-input">
                  <Icon size={18} />
                  <input
                    type="number"
                    name={name}
                    value={form[name]}
                    onChange={handleChange}
                    step="any"
                    required
                  />
                </div>
              </div>
            ))}
          </div>

          <button
            type="submit"
            className="predict-button"
            disabled={loading}
          >
            {loading ? "ANALYSING..." : "GENERATE PREDICTION"}
          </button>
        </form>

        {prediction !== null && (
          <div className="prediction-result">
            <p>PREDICTED TRAFFIC VOLUME</p>
            <h1>{Math.round(prediction).toLocaleString("en-IN")}</h1>
            <span>Estimated vehicles per hour</span>
          </div>
        )}

        {error && <p className="prediction-error">{error}</p>}
      </div>
    </div>
  );
}

export default Prediction;