import { useEffect, useState } from "react";
import axios from "axios";

import {
  Activity,
  TrendingUp,
  BarChart3,
  Clock,
  Database,
  ArrowUpRight
} from "lucide-react";

import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer
} from "recharts";

const API_BASE_URL = "https://smart-traffic-backend-xvbs.onrender.com";

function Analytics() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchAnalytics = async () => {
      try {
        const response = await axios.get(
          `${API_BASE_URL}/api/analytics`
        );

        setData(response.data);
      } catch (err) {
        console.error("Analytics API Error:", err);
        setError("Unable to connect to analytics API.");
      } finally {
        setLoading(false);
      }
    };

    fetchAnalytics();
  }, []);

  if (loading) {
    return (
      <div className="glass-card" style={{ padding: "30px" }}>
        Loading actual traffic analytics...
      </div>
    );
  }

  if (error || !data) {
    return (
      <div className="glass-card" style={{ padding: "30px" }}>
        {error || "No analytics data available."}
      </div>
    );
  }

  const metrics = [
    {
      title: "Total Records",
      value: data.total_records.toLocaleString("en-IN"),
      icon: Database,
      color: "blue"
    },
    {
      title: "Average Traffic",
      value: data.average_traffic.toLocaleString("en-IN"),
      icon: TrendingUp,
      color: "purple"
    },
    {
      title: "Maximum Traffic",
      value: data.maximum_traffic.toLocaleString("en-IN"),
      icon: BarChart3,
      color: "cyan"
    },
    {
      title: "Median Traffic",
      value: data.median_traffic.toLocaleString("en-IN"),
      icon: Activity,
      color: "green"
    }
  ];

  const chartData = data.hourly_traffic.map((item) => ({
    hour: `${String(item.hour).padStart(2, "0")}:00`,
    traffic: item.traffic
  }));

  return (
    <div className="analytics-page">

      <div className="dashboard-heading">
        <div>
          <p className="eyebrow">DATA INTELLIGENCE MODULE</p>
          <h1>Traffic Analytics</h1>
          <p>
            Real statistical insights from the traffic dataset.
          </p>
        </div>
      </div>

      {/* Statistics Cards */}

      <div className="stats-grid">
        {metrics.map((item) => {
          const Icon = item.icon;

          return (
            <div
              className="stat-card glass-card"
              key={item.title}
            >
              <div className="stat-top">
                <span>{item.title}</span>

                <div className={`stat-icon ${item.color}`}>
                  <Icon size={21} />
                </div>
              </div>

              <h2>{item.value}</h2>

              <p className="stat-change">
                Actual dataset statistics
              </p>
            </div>
          );
        })}
      </div>

      {/* Hourly Traffic Chart */}

      <div className="glass-card chart-card">

        <div className="chart-header">
          <div>
            <h3>Hourly Traffic Analysis</h3>
            <p>
              Average traffic volume across 24 hours
            </p>
          </div>

          <Clock size={22} />
        </div>

        <div className="chart-container">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={chartData}>

              <defs>
                <linearGradient
                  id="analyticsGradient"
                  x1="0"
                  y1="0"
                  x2="0"
                  y2="1"
                >
                  <stop
                    offset="5%"
                    stopColor="#3987ff"
                    stopOpacity={0.4}
                  />

                  <stop
                    offset="95%"
                    stopColor="#3987ff"
                    stopOpacity={0}
                  />
                </linearGradient>
              </defs>

              <CartesianGrid
                strokeDasharray="3 3"
                stroke="#26334f"
              />

              <XAxis
                dataKey="hour"
                stroke="#8995ae"
                tick={{ fontSize: 11 }}
              />

              <YAxis
                stroke="#8995ae"
                tick={{ fontSize: 11 }}
              />

              <Tooltip
                contentStyle={{
                  background: "#111b32",
                  border: "1px solid #3987ff",
                  borderRadius: "10px",
                  color: "#fff"
                }}
              />

              <Area
                type="monotone"
                dataKey="traffic"
                stroke="#3987ff"
                strokeWidth={3}
                fill="url(#analyticsGradient)"
              />

            </AreaChart>
          </ResponsiveContainer>
        </div>

      </div>

      {/* Statistical Summary */}

      <div className="glass-card analytics-info">

        <h2>Statistical Summary</h2>

        <div className="analytics-summary-row">
          <span>Minimum Traffic</span>
          <strong>
            {data.minimum_traffic.toLocaleString("en-IN")}
          </strong>
        </div>

        <div className="analytics-summary-row">
          <span>Standard Deviation</span>
          <strong>
            {data.standard_deviation.toLocaleString("en-IN")}
          </strong>
        </div>

        <div className="analytics-summary-row">
          <span>Dataset Records</span>
          <strong>
            {data.total_records.toLocaleString("en-IN")}
          </strong>
        </div>

        <div className="analytics-summary-row">
          <span>Analysis Status</span>

          <strong className="analytics-success">
            <ArrowUpRight size={16} />
            Connected
          </strong>
        </div>

      </div>

    </div>
  );
}

export default Analytics;