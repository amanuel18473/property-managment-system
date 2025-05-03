import {
  Building2,
  Users,
  DollarSign,
  TrendingUp,
  MessageSquare,
  FileText,
} from "lucide-react";

const stats = [
  {
    name: "Total Properties",
    value: "245",
    icon: Building2,
    change: "+12%",
    changeType: "increase",
  },
  {
    name: "Active Users",
    value: "1,234",
    icon: Users,
    change: "+8%",
    changeType: "increase",
  },
  {
    name: "Total Revenue",
    value: "$45,231",
    icon: DollarSign,
    change: "+23%",
    changeType: "increase",
  },
  {
    name: "Conversion Rate",
    value: "3.2%",
    icon: TrendingUp,
    change: "-2%",
    changeType: "decrease",
  },
];

const recentActivities = [
  {
    id: 1,
    type: "New Property",
    description: "New property listed in Downtown",
    time: "2 hours ago",
  },
  {
    id: 2,
    type: "User Registration",
    description: "New user registered",
    time: "3 hours ago",
  },
  {
    id: 3,
    type: "Payment",
    description: "Payment received for Property #123",
    time: "5 hours ago",
  },
  {
    id: 4,
    type: "Inquiry",
    description: "New inquiry for Property #456",
    time: "6 hours ago",
  },
];

export default function AdminDashboard() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold text-gray-900">
          Dashboard Overview
        </h1>
        <p className="mt-1 text-sm text-gray-500">
          Welcome back! Here's what's happening with your properties today.
        </p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat) => (
          <div
            key={stat.name}
            className="relative overflow-hidden rounded-lg bg-white px-4 py-5 shadow sm:px-6 sm:py-6"
          >
            <dt>
              <div className="absolute rounded-md bg-gray-50 p-3">
                <stat.icon
                  className="h-6 w-6 text-gray-600"
                  aria-hidden="true"
                />
              </div>
              <p className="ml-16 truncate text-sm font-medium text-gray-500">
                {stat.name}
              </p>
            </dt>
            <dd className="ml-16 flex items-baseline">
              <p className="text-2xl font-semibold text-gray-900">
                {stat.value}
              </p>
              <p
                className={`ml-2 flex items-baseline text-sm font-semibold ${
                  stat.changeType === "increase"
                    ? "text-green-600"
                    : "text-red-600"
                }`}
              >
                {stat.change}
              </p>
            </dd>
          </div>
        ))}
      </div>

      {/* Recent Activity */}
      <div className="bg-white shadow rounded-lg">
        <div className="px-4 py-5 sm:px-6 border-b">
          <h3 className="text-lg font-medium leading-6 text-gray-900">
            Recent Activity
          </h3>
        </div>
        <div className="divide-y divide-gray-200">
          {recentActivities.map((activity) => (
            <div key={activity.id} className="px-4 py-4 sm:px-6">
              <div className="flex items-center justify-between">
                <p className="text-sm font-medium text-gray-900">
                  {activity.type}
                </p>
                <p className="text-sm text-gray-500">{activity.time}</p>
              </div>
              <p className="mt-1 text-sm text-gray-500">
                {activity.description}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Quick Actions */}
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        <button className="flex items-center justify-center rounded-lg border border-gray-300 bg-white px-4 py-6 text-sm font-medium text-gray-700 shadow-sm hover:bg-gray-50">
          <MessageSquare className="mr-2 h-5 w-5" />
          View Messages
        </button>
        <button className="flex items-center justify-center rounded-lg border border-gray-300 bg-white px-4 py-6 text-sm font-medium text-gray-700 shadow-sm hover:bg-gray-50">
          <FileText className="mr-2 h-5 w-5" />
          Generate Reports
        </button>
        <button className="flex items-center justify-center rounded-lg border border-gray-300 bg-white px-4 py-6 text-sm font-medium text-gray-700 shadow-sm hover:bg-gray-50">
          <Building2 className="mr-2 h-5 w-5" />
          Add New Property
        </button>
      </div>
    </div>
  );
}
