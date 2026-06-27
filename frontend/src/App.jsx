import { useEffect, useState } from "react";
import axios from "axios";
import "./App.css";
import SupplierForm from "./components/SupplierForm";
import { saveAs } from "file-saver";
import Sidebar from "./components/Sidebar";
import Navbar from "./components/Navbar";
import DashboardCards from "./components/DashboardCards";
import SearchToolbar from "./components/SearchToolbar";
import SupplierTable from "./components/SupplierTable";

import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  Legend,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid
} from "recharts";

function App() {
  const [stats, setStats] = useState(null);
  const [rankings, setRankings] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [riskFilter, setRiskFilter] = useState("All");
  const [sortOrder, setSortOrder] = useState("desc");

  const fetchData = () => {
    axios
      .get("http://127.0.0.1:8000/dashboard/stats")
      .then((response) => {
        setStats(response.data);
      })
      .catch((error) => {
        console.error("Error fetching dashboard stats:", error);
      });

    axios
      .get("http://127.0.0.1:8000/suppliers/rankings")
      .then((response) => {
        setRankings(response.data);
      })
      .catch((error) => {
        console.error("Error fetching rankings:", error);
      });
  };
  const deleteSupplier = async (id) => {
  const confirmDelete = window.confirm(
    "Are you sure you want to delete this supplier?"
  );

  if (!confirmDelete) return;

  try {
    await axios.delete(
      `http://127.0.0.1:8000/suppliers/${id}`
    );

    fetchData();

    alert("Supplier deleted successfully!");
  } catch (error) {
    console.error(error);
    alert("Error deleting supplier.");
  }
};
  const exportCSV = () => {
  const headers = [
    "Supplier Name",
    "Trust Score",
    "Risk Level"
  ];

  const rows = filteredRankings.map((supplier) => [
    supplier.supplier_name,
    supplier.trust_score,
    supplier.risk_level
  ]);

  const csvContent = [
    headers,
    ...rows
  ]
    .map((row) => row.join(","))
    .join("\n");

  const blob = new Blob([csvContent], {
    type: "text/csv;charset=utf-8;",
  });

  saveAs(blob, "supplier_report.csv");
};

  useEffect(() => {
    fetchData();
  }, []);

  if (!stats) {
    return <h1>Loading Dashboard...</h1>;
  }

  const chartData = [
    {
      name: "Low Risk",
      value: stats.low_risk,
    },
    {
      name: "Medium Risk",
      value: stats.medium_risk,
    },
    {
      name: "High Risk",
      value: stats.high_risk,
    },
  ];

  const COLORS = [
    "#22c55e",
    "#facc15",
    "#ef4444",
  ];

  const barData = rankings.slice(0, 10).map((supplier) => ({
    name: supplier.supplier_name,
    trust_score: supplier.trust_score,
  }));

  const filteredRankings = rankings
  .filter((supplier) => {
    const matchesSearch = supplier.supplier_name
      .toLowerCase()
      .includes(searchTerm.toLowerCase());

    const matchesRisk =
      riskFilter === "All" ||
      supplier.risk_level === riskFilter;

    return matchesSearch && matchesRisk;
  })
  .sort((a, b) => {
    if (sortOrder === "asc") {
      return a.trust_score - b.trust_score;
    }
    return b.trust_score - a.trust_score;
  });

  return (
    <div className="layout">

    <Sidebar />

    <main className="main-content">

      <Navbar />

      <div className="dashboard">
      <h1>TrustAI Dashboard</h1>

      <SupplierForm refreshDashboard={fetchData} />

      <DashboardCards stats={stats} />

      <SearchToolbar
        searchTerm={searchTerm}
        setSearchTerm={setSearchTerm}
        riskFilter={riskFilter}
        setRiskFilter={setRiskFilter}
        sortOrder={sortOrder}
        setSortOrder={setSortOrder}
        exportCSV={exportCSV}
      />
      <SupplierTable
        filteredRankings={filteredRankings}
        deleteSupplier={deleteSupplier}
      />

      <h2 className="table-title">Risk Distribution</h2>

      <div className="chart-container">
        <PieChart width={500} height={300}>
          <Pie
            data={chartData}
            cx="50%"
            cy="50%"
            outerRadius={100}
            dataKey="value"
            label
          >
            {chartData.map((entry, index) => (
              <Cell
                key={index}
                fill={COLORS[index]}
              />
            ))}
          </Pie>

          <Tooltip />
          <Legend />
        </PieChart>
      </div>

      <h2 className="table-title">
        Trust Score Comparison
      </h2>

      <div className="chart-container">
        <BarChart
          width={1000}
          height={400}
          data={barData}
        >
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="name" />
          <YAxis />
          <Tooltip />
          <Legend />

          <Bar
            dataKey="trust_score"
            fill="#3b82f6"
          />
        </BarChart>
      </div>

      </div> {/* dashboard */}

    </main>

  </div>
  );
}

export default App;
