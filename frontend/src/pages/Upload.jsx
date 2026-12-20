import { useState } from "react";
import axios from "axios";

import {
  Upload,
  FileSpreadsheet,
  CheckCircle,
  AlertCircle,
  Database,
  BarChart3
} from "lucide-react";

function UploadPage() {

  const [file, setFile] = useState(null);
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError] = useState("");

  const handleFileChange = (event) => {
    setFile(event.target.files[0]);
    setResult(null);
    setError("");
  };

  const handleUpload = async () => {

    if (!file) {
      setError("Please select a CSV file first.");
      return;
    }

    if (!file.name.toLowerCase().endsWith(".csv")) {
      setError("Only CSV files are supported.");
      return;
    }

    const formData = new FormData();
    formData.append("dataset", file);

    setLoading(true);
    setError("");
    setResult(null);

    try {

      const response = await axios.post(
        "https://smart-traffic-backend-xvbs.onrender.com/api/upload",
        formData
      );

      setResult(response.data);

    } catch (err) {

      setError(
        err.response?.data?.error ||
        "Dataset upload failed. Check backend connection."
      );

    } finally {
      setLoading(false);
    }

  };

  return (

    <div className="upload-page">

      <div className="dashboard-heading">

        <div>
          <p className="eyebrow">DATA MANAGEMENT MODULE</p>

          <h1>Dataset Upload</h1>

          <p>
            Upload your traffic dataset for statistical analysis.
          </p>
        </div>

      </div>

      <div className="glass-card upload-container">

        <div className="upload-icon">
          <Upload size={35} />
        </div>

        <h2>Upload Traffic Dataset</h2>

        <p className="upload-description">
          Select a CSV file containing traffic volume information.
        </p>

        <label className="upload-dropzone">

          <FileSpreadsheet size={40} />

          <h3>
            {file ? file.name : "Choose CSV Dataset"}
          </h3>

          <p>
            Click here to browse your files
          </p>

          <input
            type="file"
            accept=".csv,text/csv"
            onChange={handleFileChange}
            hidden
          />

        </label>

        {file && (

          <div className="selected-file">

            <FileSpreadsheet size={20} />

            <div>
              <strong>{file.name}</strong>

              <p>
                {(file.size / (1024 * 1024)).toFixed(2)} MB
              </p>
            </div>

            <CheckCircle size={20} />

          </div>

        )}

        <button
          className="predict-button upload-button"
          onClick={handleUpload}
          disabled={loading || !file}
        >

          {loading ? (
            "ANALYSING DATASET..."
          ) : (
            <>
              <Upload size={18} />
              UPLOAD & ANALYSE
            </>
          )}

        </button>

        {error && (

          <div className="upload-error">
            <AlertCircle size={19} />
            {error}
          </div>

        )}

        {result && (

          <div className="upload-result">

            <div className="upload-success">
              <CheckCircle size={22} />
              Dataset analysed successfully!
            </div>

            <h3>Dataset Analysis Results</h3>

            <div className="upload-results-grid">

              <div>
                <Database size={20} />
                <span>Total Records</span>
                <strong>
                  {result.total_records.toLocaleString("en-IN")}
                </strong>
              </div>

              <div>
                <BarChart3 size={20} />
                <span>Total Columns</span>
                <strong>{result.total_columns}</strong>
              </div>

              <div>
                <Database size={20} />
                <span>Missing Values</span>
                <strong>{result.missing_values}</strong>
              </div>

              <div>
                <BarChart3 size={20} />
                <span>Average Traffic</span>
                <strong>
                  {result.average_traffic.toLocaleString("en-IN")}
                </strong>
              </div>

              <div>
                <BarChart3 size={20} />
                <span>Maximum Traffic</span>
                <strong>{result.maximum_traffic}</strong>
              </div>

              <div>
                <BarChart3 size={20} />
                <span>Minimum Traffic</span>
                <strong>{result.minimum_traffic}</strong>
              </div>

            </div>

          </div>

        )}

      </div>

    </div>

  );

}

export default UploadPage;