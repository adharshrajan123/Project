
import React from "react";
import { Bar, Line } from "react-chartjs-2";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
} from "chart.js";


ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend
);

export default function Admin() {
 
  const diseaseData = {
    labels: ["Tomato Early Blight", "Potato Late Blight", "Apple Scab"],
    datasets: [
      {
        label: "Occurrences",
        data: [50, 40, 30],
        backgroundColor: ["#f87171", "#60a5fa", "#34d399"],
      },
    ],
  };


  const trendData = {
    labels: ["Jan", "Feb", "Mar", "Apr", "May"],
    datasets: [
      {
        label: "Predictions Over Time",
        data: [10, 20, 15, 25, 30],
        borderColor: "#4f46e5",
        backgroundColor: "rgba(79, 70, 229, 0.3)",
        fill: true,
        tension: 0.3,
      },
    ],
  };


  const options = {
    responsive: true,
    plugins: {
      legend: { display: true },
      title: { display: true, text: "Disease Statistics" },
    },
  };

  return (
    <div className="p-8 bg-gray-50 min-h-screen">
      <h1 className="text-3xl font-bold mb-8 text-center">Admin Dashboard</h1>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">

        <div className="bg-white rounded-2xl shadow p-6">
          <h2 className="text-xl font-semibold mb-4 text-center">
            Disease Occurrences
          </h2>
          <Bar data={diseaseData} options={options} />
        </div>


        <div className="bg-white rounded-2xl shadow p-6">
          <h2 className="text-xl font-semibold mb-4 text-center">
            Prediction Trends
          </h2>
          <Line data={trendData} options={options} />
        </div>
      </div>
    </div>
  );
}

