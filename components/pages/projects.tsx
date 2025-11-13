"use client"

import { Badge } from "@/components/ui/badge"
import { Calendar, MoreVertical } from "lucide-react"

interface Project {
  id: number
  name: string
  client: string
  status: "active" | "completed" | "pending"
  deadline: string
  progress: number
}

const projects: Project[] = [
  {
    id: 1,
    name: "E-commerce Website Redesign",
    client: "TechStore Inc",
    status: "active",
    deadline: "2025-12-20",
    progress: 65,
  },
  {
    id: 2,
    name: "Mobile App UI/UX",
    client: "StartupXYZ",
    status: "active",
    deadline: "2025-11-30",
    progress: 80,
  },
  {
    id: 3,
    name: "Brand Identity Package",
    client: "Creative Co",
    status: "completed",
    deadline: "2025-10-15",
    progress: 100,
  },
  {
    id: 4,
    name: "Content Writing - Blog Series",
    client: "Digital Marketing Pro",
    status: "pending",
    deadline: "2025-11-25",
    progress: 0,
  },
  {
    id: 5,
    name: "Database Optimization",
    client: "DataFlow Systems",
    status: "active",
    deadline: "2025-12-05",
    progress: 45,
  },
]

const statusConfig = {
  active: { label: "Active", color: "bg-cyan-500/20 text-cyan-300 border-cyan-500/30" },
  completed: { label: "Completed", color: "bg-green-500/20 text-green-300 border-green-500/30" },
  pending: { label: "Pending", color: "bg-amber-500/20 text-amber-300 border-amber-500/30" },
}

export default function ProjectsPage() {
  return (
    <div className="p-8 space-y-8">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-foreground mb-2">Projects</h1>
          <p className="text-muted-foreground">Manage and track all your client projects</p>
        </div>
      </div>

      {/* Projects Table */}
      <div className="bg-card border border-border rounded-lg overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-border bg-secondary/20">
                <th className="px-6 py-4 text-left text-sm font-semibold text-foreground">Project Name</th>
                <th className="px-6 py-4 text-left text-sm font-semibold text-foreground">Client</th>
                <th className="px-6 py-4 text-left text-sm font-semibold text-foreground">Status</th>
                <th className="px-6 py-4 text-left text-sm font-semibold text-foreground">Deadline</th>
                <th className="px-6 py-4 text-left text-sm font-semibold text-foreground">Progress</th>
                <th className="px-6 py-4 text-left text-sm font-semibold text-foreground">Actions</th>
              </tr>
            </thead>
            <tbody>
              {projects.map((project, index) => {
                const config = statusConfig[project.status]
                return (
                  <tr
                    key={project.id}
                    className="border-b border-border hover:bg-accent/5 transition-colors animate-slide-in-up"
                    style={{ animationDelay: `${index * 50}ms` }}
                  >
                    <td className="px-6 py-4">
                      <p className="font-medium text-foreground">{project.name}</p>
                    </td>
                    <td className="px-6 py-4 text-sm text-muted-foreground">{project.client}</td>
                    <td className="px-6 py-4">
                      <Badge className={`${config.color} border`}>{config.label}</Badge>
                    </td>
                    <td className="px-6 py-4 text-sm text-muted-foreground">
                      <div className="flex items-center gap-2">
                        <Calendar className="w-4 h-4" />
                        {new Date(project.deadline).toLocaleDateString()}
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="w-32 bg-secondary/30 rounded-full h-2 overflow-hidden">
                        <div
                          className="h-full bg-gradient-to-r from-cyan-500 to-accent rounded-full transition-all duration-500"
                          style={{ width: `${project.progress}%` }}
                        ></div>
                      </div>
                      <p className="text-xs text-muted-foreground mt-1">{project.progress}%</p>
                    </td>
                    <td className="px-6 py-4">
                      <button className="p-2 hover:bg-accent/10 rounded-lg transition-colors">
                        <MoreVertical className="w-4 h-4 text-muted-foreground" />
                      </button>
                    </td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}
