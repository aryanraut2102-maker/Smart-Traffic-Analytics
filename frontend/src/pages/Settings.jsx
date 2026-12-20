import { useState } from "react";
import {
  Settings as SettingsIcon,
  Bell,
  Database,
  Sun,
  Save,
  Info,
  SlidersHorizontal,
} from "lucide-react";

const defaultSettings = {
  darkMode: true,
  notifications: true,
  autoRefresh: false,
  refreshInterval: "30",
  chartType: "Area Chart",
};

function getSavedSettings() {
  try {
    const saved = localStorage.getItem("trafficSettings");
    return saved
      ? { ...defaultSettings, ...JSON.parse(saved) }
      : defaultSettings;
  } catch {
    return defaultSettings;
  }
}

function Settings() {
  const [settings, setSettings] = useState(getSavedSettings);
  const [saved, setSaved] = useState(false);

  const handleChange = (key, value) => {
    setSettings((prev) => ({
      ...prev,
      [key]: value,
    }));
    setSaved(false);
  };

  const saveSettings = () => {
    localStorage.setItem("trafficSettings", JSON.stringify(settings));
    setSaved(true);
  };

  return (
    <div className="settings-page">
      <div className="page-heading">
        <div>
          <p className="welcome-text">SYSTEM CONFIGURATION</p>
          <h1>Settings</h1>
          <p>Manage your Smart Traffic Analytics preferences.</p>
        </div>
        <SettingsIcon size={30} />
      </div>

      <div className="settings-grid">
        <section className="glass-card settings-section">
          <h2><SlidersHorizontal size={20} /> General Preferences</h2>

          <div className="setting-row">
            <div>
              <h3>Automatic Data Refresh</h3>
              <p>Enable automatic dashboard refresh preference.</p>
            </div>
            <input
              type="checkbox"
              checked={settings.autoRefresh}
              onChange={(e) =>
                handleChange("autoRefresh", e.target.checked)
              }
            />
          </div>

          <div className="setting-row">
            <div>
              <h3>Refresh Interval</h3>
              <p>Select refresh interval in seconds.</p>
            </div>
            <select
              value={settings.refreshInterval}
              onChange={(e) =>
                handleChange("refreshInterval", e.target.value)
              }
            >
              <option value="15">15 Seconds</option>
              <option value="30">30 Seconds</option>
              <option value="60">60 Seconds</option>
            </select>
          </div>

          <div className="setting-row">
            <div>
              <h3>Default Chart Type</h3>
              <p>Preferred analytics chart.</p>
            </div>
            <select
              value={settings.chartType}
              onChange={(e) =>
                handleChange("chartType", e.target.value)
              }
            >
              <option>Area Chart</option>
              <option>Line Chart</option>
              <option>Bar Chart</option>
            </select>
          </div>
        </section>

        <section className="glass-card settings-section">
          <h2><Bell size={20} /> Notifications</h2>

          <div className="setting-row">
            <div>
              <h3>System Notifications</h3>
              <p>Manage notification preference.</p>
            </div>
            <input
              type="checkbox"
              checked={settings.notifications}
              onChange={(e) =>
                handleChange("notifications", e.target.checked)
              }
            />
          </div>
        </section>

        <section className="glass-card settings-section">
          <h2><Sun size={20} /> Appearance</h2>

          <div className="setting-row">
            <div>
              <h3>Dark Interface</h3>
              <p>Save your preferred appearance setting.</p>
            </div>
            <input
              type="checkbox"
              checked={settings.darkMode}
              onChange={(e) =>
                handleChange("darkMode", e.target.checked)
              }
            />
          </div>
        </section>

        <section className="glass-card settings-section">
          <h2><Database size={20} /> Dataset Information</h2>

          <div className="dataset-detail">
            <span>Dataset</span>
            <strong>Metro Interstate Traffic Volume</strong>
          </div>
          <div className="dataset-detail">
            <span>Total Records</span>
            <strong>48,204</strong>
          </div>
          <div className="dataset-detail">
            <span>Location</span>
            <strong>Minneapolis–Saint Paul, USA</strong>
          </div>
          <div className="dataset-detail">
            <span>Data Frequency</span>
            <strong>Hourly</strong>
          </div>
        </section>
      </div>

      <div className="settings-footer">
        <div>
          <Info size={17} />
          <span>Preferences are stored in this browser.</span>
        </div>

        <button className="save-settings-btn" onClick={saveSettings}>
          <Save size={17} />
          Save Settings
        </button>
      </div>

      {saved && (
        <p className="settings-success">
          Settings saved successfully!
        </p>
      )}
    </div>
  );
}

export default Settings;