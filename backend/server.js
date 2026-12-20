
const express = require("express");
const cors = require("cors");
const multer = require("multer");
const fs = require("fs");
const path = require("path");
const { spawn } = require("child_process");

const app = express();

const allowedOrigins = [
    "https://smart-traffic-analytics-black.vercel.app",
    "http://localhost:5173"
];

app.use(cors({
    origin: function (origin, callback) {
        if (!origin || allowedOrigins.includes(origin)) {
            callback(null, true);
        } else {
            callback(new Error("Not allowed by CORS"));
        }
    },
    methods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
    allowedHeaders: ["Content-Type", "Authorization"]
}));

app.use(express.json());

const PORT = process.env.PORT || 5000;

// Project paths
const PROJECT_ROOT = path.join(__dirname, "..");
const DATA_PATH = path.join(PROJECT_ROOT, "ml-engine", "data");
const ANALYTICS_PATH = path.join(PROJECT_ROOT, "ml-engine", "analytics.json");
const PREDICT_SCRIPT = path.join(PROJECT_ROOT, "ml-engine", "models", "predict.py");
const MODEL_PATH = path.join(PROJECT_ROOT, "ml-engine", "models", "traffic_model.pkl");

const PYTHON = process.env.PYTHON || "python3";

fs.mkdirSync(DATA_PATH, { recursive: true });

const storage = multer.diskStorage({
    destination: (req, file, cb) => cb(null, DATA_PATH),
    filename: (req, file, cb) => cb(null, "uploaded_traffic_dataset.csv")
});

const upload = multer({
    storage,
    limits: { fileSize: 50 * 1024 * 1024 },
    fileFilter: (req, file, cb) => {
        if (path.extname(file.originalname).toLowerCase() === ".csv") {
            cb(null, true);
        } else {
            cb(new Error("Only CSV files are allowed."));
        }
    }
});

function runPython(scriptPath, args, res) {
    if (!fs.existsSync(scriptPath)) {
        return res.status(500).json({
            error: "Python script not found.",
            path: scriptPath
        });
    }

    const python = spawn(PYTHON, [scriptPath, ...args]);

    let output = "";
    let errorOutput = "";
    let responded = false;

    python.stdout.on("data", data => output += data.toString());
    python.stderr.on("data", data => errorOutput += data.toString());

    python.on("error", error => {
        responded = true;
        return res.status(500).json({
            error: "Could not start Python.",
            details: error.message
        });
    });

    python.on("close", code => {
        if (responded) return;

        if (code !== 0) {
            return res.status(500).json({
                error: "Python execution failed.",
                details: errorOutput
            });
        }

        try {
            const result = JSON.parse(output);
            if (result.error) {
                return res.status(500).json(result);
            }
            return res.json(result);
        } catch {
            return res.status(500).json({
                error: "Invalid Python response.",
                details: output
            });
        }
    });
}

app.get("/", (req, res) => {
    res.json({ message: "Smart Traffic Analytics API is running!" });
});

app.get("/api/health", (req, res) => {
    res.json({ status: "Online" });
});

app.get("/api/analytics", (req, res) => {
    if (!fs.existsSync(ANALYTICS_PATH)) {
        return res.status(404).json({ error: "Analytics data not found." });
    }

    try {
        res.json(JSON.parse(fs.readFileSync(ANALYTICS_PATH, "utf8")));
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

app.post("/api/predict", (req, res) => {
    if (!fs.existsSync(MODEL_PATH)) {
        return res.status(503).json({
            error: "Trained model not found. Please train the model during deployment."
        });
    }

    runPython(PREDICT_SCRIPT, [JSON.stringify(req.body)], res);
});

app.post("/api/upload", (req, res) => {
    upload.single("dataset")(req, res, error => {
        if (error) {
            return res.status(400).json({ error: error.message });
        }

        if (!req.file) {
            return res.status(400).json({ error: "Please select a CSV file." });
        }

        const scriptPath = path.join(PROJECT_ROOT, "ml-engine", "analyze_upload.py");

        runPython(scriptPath, [req.file.path], res);
    });
});

app.listen(PORT, "0.0.0.0", () => {
    console.log(`Backend running on port ${PORT}`);
});
