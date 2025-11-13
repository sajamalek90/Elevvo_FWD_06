"use client"

import type React from "react"

interface StatCardProps {
  title: string
  value: string | number
  description: string
  icon: React.ReactNode
  color: "cyan" | "purple" | "green" | "orange"
  delay: number
}

const colorMap = {
  cyan: "from-cyan-500 to-blue-500",
  purple: "from-purple-500 to-pink-500",
  green: "from-green-500 to-emerald-500",
  orange: "from-orange-500 to-red-500",
}

export default function StatCard({ title, value, description, icon, color, delay }: StatCardProps) {
  return (
    <div
      className="bg-white border-2 border-cyan-200 rounded-lg p-6 hover:border-cyan-400 transition-all duration-300 animate-slide-in-up hover:shadow-lg hover:shadow-cyan-200/50"
      style={{ animationDelay: `${delay}ms` }}
    >
      <div className="flex items-start justify-between">
        <div>
          <p className="text-sm text-gray-500 mb-2">{title}</p>
          <h3 className="text-3xl font-bold text-gray-900 mb-1">{value}</h3>
          <p className="text-xs text-gray-400">{description}</p>
        </div>
        <div
          className={`w-12 h-12 bg-gradient-to-br ${colorMap[color]} rounded-lg flex items-center justify-center text-white shadow-lg`}
        >
          {icon}
        </div>
      </div>
    </div>
  )
}
