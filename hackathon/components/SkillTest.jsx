// SkillTest.jsx
import React from "react";
import { Radar } from "react-chartjs-2";
import {
  Chart as ChartJS,
  RadialLinearScale,
  PointElement,
  LineElement,
  Filler,
  Tooltip,
  Legend,
} from "chart.js";

// Register Chart.js components
ChartJS.register(RadialLinearScale, PointElement, LineElement, Filler, Tooltip, Legend);

// Chart data
const data = {
  labels: ["HTML", "CSS", "JavaScript", "React", "AI"],
  datasets: [
    {
      label: "Skill Level",
      data: [80, 70, 90, 75, 60], // scores
      backgroundColor: "rgba(168, 85, 247, 0.3)", // purple transparent fill
      borderColor: "#a855f7", // purple border
      borderWidth: 2,
      pointBackgroundColor: "#ec4899", // pink points
    },
  ],
};

// Chart options
const options = {
  responsive: true,
  maintainAspectRatio: false,
  scales: {
    r: {
      angleLines: { color: "#444" }, // grid lines
      grid: { color: "#555" },
      suggestedMin: 0,
      suggestedMax: 100,
      ticks: {
        backdropColor: "transparent",
        color: "#aaa",
      },
      pointLabels: {
        color: "#fff", // skill names color
        font: { size: 14 },
      },
    },
  },
  plugins: {
    legend: {
      labels: {
        color: "#fff",
      },
    },
  },
};

export default function SkillTest() {
  return (
    <div className="h-[450px] flex items-center justify-center bg-gradient-to-br from-black via-purple-950 to-black text-white rounded-2xl p-6 shadow-lg">
      <Radar data={data} options={options} />
    </div>
  );
}
