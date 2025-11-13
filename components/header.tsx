"use client"

import { useState } from "react"
import { Bell, User } from "lucide-react"
import NotificationDropdown from "./notification-dropdown"

export default function Header() {
  const [showNotifications, setShowNotifications] = useState(false)

  return (
    <header className="bg-gradient-to-r from-cyan-50 to-blue-50 border-b border-cyan-200 h-16 flex items-center justify-between px-8">
      <div>
        <h2 className="text-2xl font-bold bg-gradient-to-r from-cyan-600 to-blue-600 bg-clip-text text-transparent">
          Welcome back, Saja Malek
        </h2>
      </div>

      <div className="flex items-center gap-4">
        {/* Notifications */}
        <div className="relative">
          <button
            onClick={() => setShowNotifications(!showNotifications)}
            className="relative p-2 hover:bg-cyan-500/10 rounded-lg transition-colors"
          >
            <Bell className="w-5 h-5 text-cyan-600" />
            <span className="absolute top-1 right-1 w-2 h-2 bg-lime-500 rounded-full"></span>
          </button>
          {showNotifications && <NotificationDropdown />}
        </div>

        {/* User Menu */}
        <div className="flex items-center gap-3 pl-4 border-l border-cyan-200">
          <div className="w-10 h-10 bg-gradient-to-br from-lime-400 to-cyan-500 rounded-lg flex items-center justify-center">
            <User className="w-5 h-5 text-white" />
          </div>
          <div>
            <p className="text-sm font-medium text-gray-800">Saja Malek</p>
            <p className="text-xs text-gray-500">Pro Member</p>
          </div>
        </div>
      </div>
    </header>
  )
}
