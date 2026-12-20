const express = require("express");
const cors = require("cors");
const multer = require("multer");
const fs = require("fs");
const path = require("path");
const { spawn } = require("child_process");

const app = express();

app.use(cors());
app.use(express.json());

const PORT = process.env.PORT || 5000;

const DATA_PATH = path.join(
    __dirname,
    "..",
    "ml-engine",
    "data"
);

const ANALYTICS_PATH = path.join(
    __dirname,
    "..",
    "ml-engine",
    "analytics.json"
);

fs.mkdirSync(DATA_PATH, { recursive: true });

const storage = multer.diskStorage({
    destination: (req, file, cb) => {
        cb(null, DATA_PATH);
    },
    filename: (req, file, cb) => {
        cb(null, "uploaded_traffic_dataset.csv");
    }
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

app.get("/", (req, res) => {
    res.json({
        message: "Smart Traffic Analytics API is running!"
    });
});

app.get("/api/health", (req, res) => {
    res.json({ status: "Online" });
});

app.get("/api/analytics", (req, res) => {
    if (!fs.existsSync(ANALYTICS_PATH)) {
        return res.status(404).json({
            error: "Analytics data not found."
        });
    }

    res.json(
        JSON.parse(fs.readFileSync(ANALYTICS_PATH, "utf8"))
    );
});

app.post("/api/upload", (req, res) => {

    upload.single("dataset")(req, res, (error) => {

        if (error) {
            return res.status(400).json({
                error: error.message
            });
        }

        if (!req.file) {
            return res.status(400).json({
                error: "Please select a CSV file."
            });
        }

        const pythonPath = path.join(
            __dirname,
            "..",
            ".venv",
            "Scripts",
            "python.exe"
        );

        const scriptPath = path.join(
            __dirname,
            "..",
            "ml-engine",
            "analyze_upload.py"
        );

        const python = spawn(pythonPath, [
            scriptPath,
            req.file.path
        ]);

        let output = "";
        let errorOutput = "";

        python.stdout.on("data", data => {
            output += data.toString();
        });

        python.stderr.on("data", data => {
            errorOutput += data.toString();
        });

        python.on("close", code => {

            if (code !== 0) {
                return res.status(400).json({
                    error: "Dataset analysis failed.",
                    details: errorOutput
                });
            }

            try {
                res.json(JSON.parse(output));
            } catch {
                res.status(500).json({
                    error: "Invalid analysis response."
                });
            }

        });

    });

});

app.post("/api/predict", (req, res) => {

    const pythonPath = path.join(
        __dirname,
        "..",
        ".venv",
        "Scripts",
        "python.exe"
    );

    const scriptPath = path.join(
        __dirname,
        "..",
        "ml-engine",
        "models",
        "predict.py"
    );

    const python = spawn(pythonPath, [
        scriptPath,
        JSON.stringify(req.body)
    ]);

    let output = "";
    let errorOutput = "";

    python.stdout.on("data", data => {
        output += data.toString();
    });

    python.stderr.on("data", data => {
        errorOutput += data.toString();
    });

    python.on("close", code => {

        if (code !== 0) {
            return res.status(500).json({
                error: "Prediction failed.",
                details: errorOutput
            });
        }

        try {
            res.json(JSON.parse(output));
        } catch {
            res.status(500).json({
                error: "Invalid prediction response."
            });
        }

    });

});

app.listen(PORT, "0.0.0.0", () => {
    console.log(`Backend running on http://localhost:${PORT}`);
});
