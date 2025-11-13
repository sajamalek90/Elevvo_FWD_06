"use client"

import { BarChart3, FolderOpen, Settings, Zap } from "lucide-react"

interface SidebarProps {
  currentPage: string
  setCurrentPage: (page: "overview" | "projects" | "profile") => void
}

export default function Sidebar({ currentPage, setCurrentPage }: SidebarProps) {
  const menuItems = [
    { id: "overview", label: "Dashboard", icon: BarChart3 },
    { id: "projects", label: "Projects", icon: FolderOpen },
    { id: "profile", label: "Settings", icon: Settings },
  ]

  return (
    <aside className="w-64 bg-sidebar border-r border-sidebar-border flex flex-col">
      {/* Logo */}
      <div className="p-6 border-b border-sidebar-border">
        <div className="flex items-center gap-2">
          <div className="w-10 h-10 bg-gradient-to-br from-cyan-500 to-lime-400 rounded-lg flex items-center justify-center shadow-lg shadow-cyan-400/50">
            <Zap className="w-6 h-6 text-white" />
          </div>
          <h1 className="text-xl font-bold text-sidebar-foreground">FreeLance</h1>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 p-4 space-y-2">
        {menuItems.map((item) => {
          const Icon = item.icon
          const isActive = currentPage === item.id
          return (
            <button
              key={item.id}
              onClick={() => setCurrentPage(item.id as any)}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-all duration-300 ${
                isActive
                  ? "bg-gradient-to-r from-cyan-500 to-lime-400 text-white shadow-lg shadow-cyan-400/30"
                  : "text-sidebar-foreground hover:bg-cyan-500/10"
              }`}
            >
              <Icon className="w-5 h-5" />
              <span className="font-medium">{item.label}</span>
            </button>
          )
        })}
      </nav>

      {/* Footer */}
      <div className="p-4 border-t border-sidebar-border">
        <p className="text-xs text-sidebar-foreground/60">© 2025 FreeLance Pro</p>
      </div>
    </aside>
  )
}
