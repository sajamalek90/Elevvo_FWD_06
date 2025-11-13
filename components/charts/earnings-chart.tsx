"use client"

import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from "recharts"

const data = [
  { month: "Jan", earnings: 2400 },
  { month: "Feb", earnings: 1398 },
  { month: "Mar", earnings: 3200 },
  { month: "Apr", earnings: 2780 },
  { month: "May", earnings: 1890 },
  { month: "Jun", earnings: 3490 },
  { month: "Jul", earnings: 2100 },
  { month: "Aug", earnings: 4300 },
]

const colors = ["#06b6d4", "#0ea5e9", "#3b82f6", "#8b5cf6", "#d946ef", "#84cc16", "#f59e0b", "#ec4899"]

export default function EarningsChart() {
  return (
    <div className="bg-white border-2 border-cyan-200 rounded-lg p-6">
      <h2 className="text-xl font-bold text-gray-900 mb-6">Monthly Earnings</h2>
      <ResponsiveContainer width="100%" height={300}>
        <BarChart data={data}>
          <CartesianGrid strokeDasharray="3 3" stroke="#e0e7ff" />
          <XAxis dataKey="month" stroke="#6b7280" />
          <YAxis stroke="#6b7280" />
          <Tooltip
            contentStyle={{
              backgroundColor: "#ffffff",
              border: "2px solid #06b6d4",
              borderRadius: "8px",
              color: "#1f2937",
            }}
            labelStyle={{ color: "#1f2937" }}
          />
          <Bar dataKey="earnings" radius={[8, 8, 0, 0]} isAnimationActive={true}>
            {data.map((entry, index) => (
              <Cell key={`cell-${index}`} fill={colors[index]} />
            ))}
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </div>
  )
}
