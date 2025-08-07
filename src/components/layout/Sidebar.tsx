"use client";

const quickStats = {
  totalTasks: 20,
  inProgress: 10,
  dueSoon: 3,
};

const recentActivity = [
  { type: "completed", message: "Task completed", user: "John Doe" },
  { type: "started", message: "Sprint started", user: "Alice Green" },
  { type: "assigned", message: "New task assigned", user: "Bob Smith" },
];
const navigationItems = [
  { title: "Backlog", count: 72, isActive: true },
  { title: "Active Sprint", count: 8, isActive: false },
  { title: "Timeline", count: 3, isActive: false },
];

export function Sidebar() {
  return (
    <div className="w-64 bg-gray-50 border-r border-gray-200 h-screen flex flex-col">
      <div className="p-4 border-b border-gray-200">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-black text-white rounded-lg flex items-center justify-center text-sm font-bold">
            TF
          </div>
          <div>
            <h2 className="text-lg font-semibold">TaskFlow</h2>
            <p className="text-sm text-gray-500">Project Management</p>
          </div>
        </div>
      </div>

      {/* Navigation */}
      <div className="flex-1 overflow-y-auto">
        <div className="p-4">
          <h3 className="text-xs font-medium text-gray-500 uppercase tracking-wide mb-3">
            Navigation
          </h3>
          <div className="space-y-1">
            {navigationItems.map((item) => (
              <div
                key={item.title}
                className={`flex items-center justify-between px-3 py-2 rounded-md cursor-pointer ${
                  item.isActive
                    ? "bg-gray-100 text-gray-900"
                    : "text-gray-600 hover:bg-gray-50"
                }`}
              >
                <span className="text-sm font-medium">{item.title}</span>
                <span className="text-xs bg-gray-200 px-2 py-1 rounded-full">
                  {item.count}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Quick Stats */}
        <div className="p-4 border-t border-gray-100">
          <h3 className="text-xs font-medium text-gray-500 uppercase tracking-wide mb-3">
            Quick Stats
          </h3>
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-sm text-gray-600">Total Tasks</span>
              <span className="font-semibold">{quickStats.totalTasks}</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm text-gray-600">In Progress</span>
              <span className="font-semibold">{quickStats.inProgress}</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm text-gray-600">Due Soon</span>
              <span className="font-semibold">{quickStats.dueSoon}</span>
            </div>
          </div>
        </div>

        {/* Recent Activity */}
        <div className="p-4 border-t border-gray-100">
          <h3 className="text-xs font-medium text-gray-500 uppercase tracking-wide mb-3">
            Recent Activity
          </h3>
          <div className="space-y-2">
            {recentActivity.map((activity, index) => (
              <div key={index} className="flex items-center gap-2 text-sm">
                <div
                  className={`w-2 h-2 rounded-full ${
                    activity.type === "completed"
                      ? "bg-green-500"
                      : activity.type === "started"
                      ? "bg-blue-500"
                      : "bg-orange-500"
                  }`}
                />
                <div className="flex-1">
                  <p className="text-gray-600">{activity.message}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* User Profile */}
      <div className="p-4 border-t border-gray-200">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-gray-300 rounded-full flex items-center justify-center">
            <span className="text-sm font-medium">JD</span>
          </div>
          <div className="flex-1">
            <p className="text-sm font-medium">John Doe</p>
            <p className="text-xs text-gray-500">john@example.com</p>
          </div>
        </div>
      </div>
    </div>
  );
}
