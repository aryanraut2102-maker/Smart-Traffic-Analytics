import { useEffect, useState } from "react";
import axios from "axios";
import jsPDF from "jspdf";
import autoTable from "jspdf-autotable";

import {
  FileText,
  Download,
  Database,
  TrendingUp,
  Activity,
  BarChart3,
  AlertCircle
} from "lucide-react";

function Reports() {

  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {

    const fetchReport = async () => {

      try {
        const response = await axios.get(
          "https://smart-traffic-backend-xvbs.onrender.com/api/analytics"
        );

        setData(response.data);

      } catch (err) {
        setError("Unable to load report data.");
      } finally {
        setLoading(false);
      }

    };

    fetchReport();

  }, []);

  const downloadPDF = () => {

    if (!data) return;

    const doc = new jsPDF();

    doc.setFontSize(20);
    doc.text("SMART TRAFFIC ANALYTICS", 14, 20);

    doc.setFontSize(11);
    doc.text("Traffic Analysis Report", 14, 30);

    doc.setFontSize(9);
    doc.text(
      "Dataset: Metro Interstate Traffic Volume",
      14,
      40
    );

    doc.text(
      "Location: Minneapolis-Saint Paul, Minnesota, USA",
      14,
      47
    );

    autoTable(doc, {
      startY: 58,
      head: [["Metric", "Value"]],
      body: [
        ["Total Records", data.total_records],
        ["Average Traffic", data.average_traffic],
        ["Median Traffic", data.median_traffic],
        ["Maximum Traffic", data.maximum_traffic],
        ["Minimum Traffic", data.minimum_traffic],
        ["Standard Deviation", data.standard_deviation]
      ],
      theme: "grid"
    });

    autoTable(doc, {
      startY: doc.lastAutoTable.finalY + 12,
      head: [["Hour", "Average Traffic Volume"]],
      body: data.hourly_traffic.map(item => [
        `${String(item.hour).padStart(2, "0")}:00`,
        item.traffic
      ]),
      theme: "striped"
    });

    doc.save("Smart_Traffic_Analytics_Report.pdf");

  };

  if (loading) {
    return <div className="glass-card">Loading report...</div>;
  }

  if (error) {
    return <div className="glass-card">{error}</div>;
  }

  const reportCards = [
    {
      title: "Dataset Records",
      value: data.total_records.toLocaleString("en-IN"),
      icon: Database
    },
    {
      title: "Average Traffic",
      value: data.average_traffic.toLocaleString("en-IN"),
      icon: TrendingUp
    },
    {
      title: "Maximum Traffic",
      value: data.maximum_traffic.toLocaleString("en-IN"),
      icon: BarChart3
    },
    {
      title: "Median Traffic",
      value: data.median_traffic.toLocaleString("en-IN"),
      icon: Activity
    }
  ];

  return (

    <div className="reports-page">

      <div className="dashboard-heading">

        <div>
          <p className="eyebrow">REPORTING MODULE</p>
          <h1>Traffic Reports</h1>
          <p>Statistical traffic analysis and downloadable reports.</p>
        </div>

        <button
          className="predict-button"
          onClick={downloadPDF}
        >
          <Download size={18} />
          DOWNLOAD PDF
        </button>

      </div>

      <div className="stats-grid">

        {reportCards.map((item) => {

          const Icon = item.icon;

          return (

            <div className="stat-card glass-card" key={item.title}>

              <div className="stat-top">
                <span>{item.title}</span>

                <div className="stat-icon blue">
                  <Icon size={21} />
                </div>
              </div>

              <h2>{item.value}</h2>

            </div>

          );

        })}

      </div>

      <div className="glass-card report-details">

        <div className="report-title">
          <FileText size={23} />
          <h2>Dataset Report Summary</h2>
        </div>

        <p>
          Dataset: Metro Interstate Traffic Volume
        </p>

        <p>
          Location: Minneapolis-Saint Paul, Minnesota, USA
        </p>

        <p>
          Road: Interstate 94 Westbound
        </p>

        <p>
          Total Observations: {data.total_records.toLocaleString("en-IN")}
        </p>

        <p>
          Standard Deviation: {data.standard_deviation}
        </p>

        <p>
          Minimum Traffic Volume: {data.minimum_traffic}
        </p>

      </div>

      <div className="glass-card report-details">

        <h2>Hourly Traffic Summary</h2>

        <div className="report-table-wrapper">

          <table className="report-table">

            <thead>
              <tr>
                <th>Hour</th>
                <th>Average Traffic Volume</th>
              </tr>
            </thead>

            <tbody>

              {data.hourly_traffic.map(item => (

                <tr key={item.hour}>
                  <td>
                    {String(item.hour).padStart(2, "0")}:00
                  </td>

                  <td>
                    {item.traffic.toLocaleString("en-IN")}
                  </td>
                </tr>

              ))}

            </tbody>

          </table>

        </div>

      </div>

    </div>

  );

}

export default Reports;