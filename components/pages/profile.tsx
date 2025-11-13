"use client"

import type React from "react"

import { useState } from "react"
import { Mail, Lock, User, Save } from "lucide-react"

export default function ProfilePage() {
  const [formData, setFormData] = useState({
    name: "Saja Malek",
    email: "saja@freelance.com",
    password: "••••••••",
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
  }

  return (
    <div className="p-8 space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-foreground mb-2">Profile Settings</h1>
        <p className="text-muted-foreground">Manage your profile information and preferences</p>
      </div>

      {/* Profile Form */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Main Form */}
        <div className="lg:col-span-2 space-y-6">
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Name Field */}
            <div className="bg-card border border-border rounded-lg p-6 animate-slide-in-up">
              <label className="flex items-center gap-3 mb-4">
                <User className="w-5 h-5 text-accent" />
                <span className="text-sm font-semibold text-foreground">Full Name</span>
              </label>
              <input
                type="text"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                className="w-full bg-secondary/30 border border-border rounded-lg px-4 py-2 text-foreground placeholder-muted-foreground focus:outline-none focus:border-accent"
              />
            </div>

            {/* Email Field */}
            <div
              className="bg-card border border-border rounded-lg p-6 animate-slide-in-up"
              style={{ animationDelay: "100ms" }}
            >
              <label className="flex items-center gap-3 mb-4">
                <Mail className="w-5 h-5 text-accent" />
                <span className="text-sm font-semibold text-foreground">Email Address</span>
              </label>
              <input
                type="email"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                className="w-full bg-secondary/30 border border-border rounded-lg px-4 py-2 text-foreground placeholder-muted-foreground focus:outline-none focus:border-accent"
              />
            </div>

            {/* Password Field */}
            <div
              className="bg-card border border-border rounded-lg p-6 animate-slide-in-up"
              style={{ animationDelay: "200ms" }}
            >
              <label className="flex items-center gap-3 mb-4">
                <Lock className="w-5 h-5 text-accent" />
                <span className="text-sm font-semibold text-foreground">Password</span>
              </label>
              <input
                type="password"
                value={formData.password}
                onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                className="w-full bg-secondary/30 border border-border rounded-lg px-4 py-2 text-foreground placeholder-muted-foreground focus:outline-none focus:border-accent"
              />
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              className="w-full bg-gradient-to-r from-accent to-primary hover:from-accent/90 hover:to-primary/90 text-accent-foreground font-semibold py-3 rounded-lg transition-all duration-300 flex items-center justify-center gap-2 hover:shadow-lg hover:shadow-accent/20"
            >
              <Save className="w-5 h-5" />
              Save Changes
            </button>
          </form>
        </div>

        {/* Sidebar Info */}
        <div className="space-y-6">
          {/* Avatar */}
          <div
            className="bg-card border border-border rounded-lg p-6 text-center animate-slide-in-up"
            style={{ animationDelay: "300ms" }}
          >
            <div className="w-24 h-24 bg-gradient-to-br from-accent to-primary rounded-lg mx-auto flex items-center justify-center mb-4">
              <User className="w-12 h-12 text-accent-foreground" />
            </div>
            <h3 className="text-lg font-bold text-foreground mb-1">Saja Malek</h3>
            <p className="text-sm text-muted-foreground">Pro Member Since 2024</p>
          </div>

          {/* Account Status */}
          <div
            className="bg-card border border-border rounded-lg p-6 animate-slide-in-up"
            style={{ animationDelay: "400ms" }}
          >
            <h4 className="font-semibold text-foreground mb-4">Account Status</h4>
            <ul className="space-y-3">
              <li className="flex items-center gap-2">
                <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></span>
                <span className="text-sm text-muted-foreground">Account Active</span>
              </li>
              <li className="flex items-center gap-2">
                <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></span>
                <span className="text-sm text-muted-foreground">Email Verified</span>
              </li>
              <li className="flex items-center gap-2">
                <span className="w-2 h-2 bg-amber-500 rounded-full"></span>
                <span className="text-sm text-muted-foreground">2FA Disabled</span>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  )
}
