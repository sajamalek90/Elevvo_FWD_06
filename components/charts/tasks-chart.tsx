"use client"

import { PieChart, Pie, Cell, ResponsiveContainer, Legend, Tooltip } from "recharts"

const data = [
  { name: "Completed", value: 45 },
  { name: "In Progress", value: 30 },
  { name: "Pending", value: 15 },
  { name: "On Hold", value: 10 },
]

const COLORS = ["#10b981", "#06b6d4", "#f59e0b", "#ef4444"]

export default function TasksChart() {
  return (
    <div className="bg-white border-2 border-cyan-200 rounded-lg p-6">
      <h2 className="text-xl font-bold text-gray-900 mb-6">Tasks Distribution</h2>
      <ResponsiveContainer width="100%" height={300}>
        <PieChart>
          <Pie
            data={data}
            cx="50%"
            cy="50%"
            labelLine={false}
            label={({ name, value }) => `${name}: ${value}`}
            outerRadius={80}
            fill="#8884d8"
            dataKey="value"
            isAnimationActive={true}
          >
            {data.map((entry, index) => (
              <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
            ))}
          </Pie>
          <Tooltip
            contentStyle={{
              backgroundColor: "#ffffff",
              border: "2px solid #06b6d4",
              borderRadius: "8px",
              color: "#1f2937",
            }}
            labelStyle={{ color: "#1f2937" }}
          />
          <Legend />
        </PieChart>
      </ResponsiveContainer>
    </div>
  )
}
