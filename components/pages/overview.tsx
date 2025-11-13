"use client"

import { DollarSign, FolderOpen, CheckCircle2, AlertCircle } from "lucide-react"
import StatCard from "@/components/stat-card"
import RecentActivityList from "@/components/recent-activity-list"
import EarningsChart from "@/components/charts/earnings-chart"
import TasksChart from "@/components/charts/tasks-chart"

export default function OverviewPage() {
  return (
    <div className="p-8 space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-foreground mb-2">Dashboard Overview</h1>
        <p className="text-muted-foreground">Welcome to your freelance management hub</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard
          title="Total Projects"
          value="12"
          description="Active & completed"
          icon={<FolderOpen className="w-6 h-6" />}
          color="cyan"
          delay={0}
        />
        <StatCard
          title="Total Earnings"
          value="$24,580"
          description="This month"
          icon={<DollarSign className="w-6 h-6" />}
          color="green"
          delay={100}
        />
        <StatCard
          title="Tasks Due"
          value="5"
          description="Next 7 days"
          icon={<AlertCircle className="w-6 h-6" />}
          color="orange"
          delay={200}
        />
        <StatCard
          title="Completed"
          value="89%"
          description="Project completion"
          icon={<CheckCircle2 className="w-6 h-6" />}
          color="purple"
          delay={300}
        />
      </div>

      {/* Charts and Activity */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <EarningsChart />
        </div>
        <div>
          <TasksChart />
        </div>
      </div>

      {/* Recent Activity */}
      <RecentActivityList />
    </div>
  )
}
