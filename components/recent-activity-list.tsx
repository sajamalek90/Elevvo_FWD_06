"use client"

import { ArrowUpRight, MessageSquare, FileText, CheckCircle } from "lucide-react"

interface Activity {
  id: number
  title: string
  description: string
  timestamp: string
  type: "milestone" | "message" | "document" | "complete"
}

const activities: Activity[] = [
  {
    id: 1,
    title: "Project Milestone Reached",
    description: "E-commerce redesign reached 65% completion",
    timestamp: "2 hours ago",
    type: "milestone",
  },
  {
    id: 2,
    title: "New Message from Client",
    description: "TechStore Inc sent a project update request",
    timestamp: "4 hours ago",
    type: "message",
  },
  {
    id: 3,
    title: "Invoice Generated",
    description: "Invoice #001-2025 created for Mobile App project",
    timestamp: "1 day ago",
    type: "document",
  },
  {
    id: 4,
    title: "Project Completed",
    description: "Brand Identity Package delivered successfully",
    timestamp: "3 days ago",
    type: "complete",
  },
]

const typeIcons = {
  milestone: <ArrowUpRight className="w-5 h-5" />,
  message: <MessageSquare className="w-5 h-5" />,
  document: <FileText className="w-5 h-5" />,
  complete: <CheckCircle className="w-5 h-5" />,
}

const typeColors = {
  milestone: "bg-cyan-500/20 text-cyan-600",
  message: "bg-blue-500/20 text-blue-600",
  document: "bg-purple-500/20 text-purple-600",
  complete: "bg-green-500/20 text-green-600",
}

export default function RecentActivityList() {
  return (
    <div className="bg-white border-2 border-cyan-200 rounded-lg p-6">
      <h2 className="text-xl font-bold text-gray-900 mb-6">Recent Activity</h2>
      <div className="space-y-4">
        {activities.map((activity, index) => (
          <div
            key={activity.id}
            className="flex items-start gap-4 p-4 bg-cyan-50 rounded-lg hover:bg-cyan-100 transition-colors animate-slide-in-up"
            style={{ animationDelay: `${index * 50}ms` }}
          >
            <div className={`p-3 rounded-lg ${typeColors[activity.type]} flex-shrink-0`}>
              {typeIcons[activity.type]}
            </div>
            <div className="flex-1">
              <h3 className="font-semibold text-gray-900">{activity.title}</h3>
              <p className="text-sm text-gray-600 mt-1">{activity.description}</p>
              <p className="text-xs text-gray-500 mt-2">{activity.timestamp}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
