"use client"

import { useState } from "react"
import Sidebar from "@/components/sidebar"
import Header from "@/components/header"
import OverviewPage from "@/components/pages/overview"
import ProjectsPage from "@/components/pages/projects"
import ProfilePage from "@/components/pages/profile"

export default function Home() {
  const [currentPage, setCurrentPage] = useState<"overview" | "projects" | "profile">("overview")

  return (
    <div className="flex h-screen bg-background">
      <Sidebar currentPage={currentPage} setCurrentPage={setCurrentPage} />
      <div className="flex-1 flex flex-col overflow-hidden">
        <Header />
        <main className="flex-1 overflow-auto">
          {currentPage === "overview" && <OverviewPage />}
          {currentPage === "projects" && <ProjectsPage />}
          {currentPage === "profile" && <ProfilePage />}
        </main>
      </div>
    </div>
  )
}
