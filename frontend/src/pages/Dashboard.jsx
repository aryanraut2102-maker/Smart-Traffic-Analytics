import { useEffect, useState } from "react";
import axios from "axios";

import {
  Activity,
  Car,
  TrendingUp,
  Database,
  Clock,
  BarChart3
} from "lucide-react";

import {
  AreaChart,
  Area,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer
} from "recharts";

import StatCard from "../components/StatCard";

const API_BASE_URL = "https://smart-traffic-backend-xvbs.onrender.com";

function Dashboard() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await axios.get(
          `${API_BASE_URL}/api/analytics`
        );

        setData(response.data);
      } catch (err) {
        console.error("Dashboard API Error:", err);
        setError("Unable to load traffic analytics. Please try again.");
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  if (loading) {
    return (
      <div className="glass-card" style={{ padding: "30px" }}>
        Loading traffic dashboard...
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

  const hourlyData = data.hourly_traffic.map((item) => ({
    time: `${String(item.hour).padStart(2, "0")}:00`,
    traffic: item.traffic
  }));

  const metrics = [
    {
      title: "Total Records",
      value: data.total_records.toLocaleString("en-IN"),
      change: "Actual dataset records",
      icon: Database,
      color: "blue"
    },
    {
      title: "Average Traffic",
      value: Math.round(data.average_traffic).toLocaleString("en-IN"),
      change: "Vehicles per hour",
      icon: TrendingUp,
      color: "purple"
    },
    {
      title: "Maximum Traffic",
      value: data.maximum_traffic.toLocaleString("en-IN"),
      change: "Highest recorded volume",
      icon: Car,
      color: "cyan"
    },
    {
      title: "Median Traffic",
      value: data.median_traffic.toLocaleString("en-IN"),
      change: "Vehicles per hour",
      icon: Activity,
      color: "green"
    }
  ];

  return (
    <div className="dashboard">

      <div className="dashboard-heading">
        <div>
          <p className="eyebrow">
            INTELLIGENT TRANSPORT ANALYTICS
          </p>

          <h1>Traffic Intelligence</h1>

          <p>
            Historical traffic dataset insights and analytics.
          </p>
        </div>

        <div className="glass-card">
          <Activity size={20} />
          <span> DATA CONNECTED</span>
        </div>
      </div>

      {/* Statistics */}

      <div className="stats-grid">
        {metrics.map((item) => (
          <StatCard
            key={item.title}
            title={item.title}
            value={item.value}
            change={item.change}
            icon={item.icon}
            color={item.color}
          />
        ))}
      </div>

      {/* Main Hourly Chart */}

      <div className="glass-card chart-card">
        <div className="chart-header">
          <div>
            <h3>Hourly Traffic Pattern</h3>
            <p>Average traffic volume across 24 hours</p>
          </div>

          <Clock size={22} />
        </div>

        <div className="chart-container">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={hourlyData}>
              <defs>
                <linearGradient
                  id="trafficGradient"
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
                dataKey="time"
                stroke="#8995ae"
                tick={{ fontSize: 11 }}
              />

              <YAxis stroke="#8995ae" />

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
                fill="url(#trafficGradient)"
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Traffic Bar Chart */}

      <div className="glass-card chart-card">
        <div className="chart-header">
          <div>
            <h3>Hourly Traffic Comparison</h3>
            <p>Traffic volume distribution by hour</p>
          </div>

          <BarChart3 size={22} />
        </div>

        <div className="chart-container">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={hourlyData}>
              <CartesianGrid
                strokeDasharray="3 3"
                stroke="#26334f"
              />

              <XAxis
                dataKey="time"
                stroke="#8995ae"
                tick={{ fontSize: 10 }}
              />

              <YAxis stroke="#8995ae" />

              <Tooltip />

              <Bar
                dataKey="traffic"
                fill="#895bff"
                radius={[5, 5, 0, 0]}
              />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Dataset Information */}

      <div className="glass-card analytics-info">
        <h3>Dataset Information</h3>

        <p>Dataset: Metro Interstate Traffic Volume</p>

        <p>Location: Minneapolis–Saint Paul, Minnesota, USA</p>

        <p>Road: Interstate 94 Westbound</p>

        <p>
          Total Records: {data.total_records.toLocaleString("en-IN")}
        </p>

        <p>
          Minimum Traffic: {data.minimum_traffic.toLocaleString("en-IN")}
        </p>

        <p>
          Standard Deviation: {data.standard_deviation.toLocaleString("en-IN")}
        </p>
      </div>

    </div>
  );
}

export default Dashboard;