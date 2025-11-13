"use client"

const activities = [
  { id: 1, text: "New project approved by Client A", time: "2 hours ago", type: "success" },
  { id: 2, text: "Invoice payment received - $2,500", time: "5 hours ago", type: "success" },
  { id: 3, text: "Project deadline approaching: Dashboard redesign", time: "1 day ago", type: "warning" },
]

export default function NotificationDropdown() {
  return (
    <div className="absolute right-0 top-full mt-2 w-80 bg-white border-2 border-cyan-200 rounded-lg shadow-xl z-50 animate-slide-in-up">
      <div className="p-4 border-b border-cyan-200">
        <h3 className="font-semibold text-gray-900">Recent Activities</h3>
      </div>
      <div className="max-h-96 overflow-y-auto">
        {activities.map((activity, index) => (
          <div
            key={activity.id}
            className="p-4 border-b border-cyan-100 last:border-b-0 hover:bg-cyan-50 transition-colors animate-slide-in-up"
            style={{ animationDelay: `${index * 0.1}s` }}
          >
            <div className="flex items-start gap-3">
              <div
                className={`w-2 h-2 rounded-full mt-2 flex-shrink-0 ${
                  activity.type === "success" ? "bg-green-500" : "bg-amber-500"
                }`}
              ></div>
              <div className="flex-1">
                <p className="text-sm text-gray-800">{activity.text}</p>
                <p className="text-xs text-gray-500 mt-1">{activity.time}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
      <div className="p-3 border-t border-cyan-200 text-center">
        <button className="text-xs text-cyan-600 hover:text-cyan-700 transition-colors font-semibold">
          View All Activities
        </button>
      </div>
    </div>
  )
}
