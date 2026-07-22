import { Users, Package, UserCog, Wrench } from "lucide-react";
import DashboardLayout from "../components/DashboardLayout.jsx";
import StatCard from "../components/StatCard.jsx";
import { useAuth } from "../context/AuthContext.jsx";

export default function AdminDashboard() {
  const { user } = useAuth();

  return (
    <DashboardLayout>
      <div className="space-y-8">
        <div>
          <h1 className="text-2xl font-semibold text-gray-900">
            Admin Dashboard
          </h1>
          <p className="mt-2 text-gray-600">Welcome, {user?.name}.</p>
          <p className="mt-1 text-sm text-gray-500">
            View a summary of users and IT assets across the organisation.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <StatCard
            title="Total Users"
            value="42"
            description="Registered system users"
            icon={Users}
          />
          <StatCard
            title="Total Assets"
            value="128"
            description="Assets recorded across the organisation"
            icon={Package}
          />
          <StatCard
            title="Asset Managers"
            value="4"
            description="Users responsible for asset management"
            icon={UserCog}
          />
          <StatCard
            title="Assets Under Maintenance"
            value="7"
            description="Assets currently being serviced"
            icon={Wrench}
          />
        </div>

        <section className="rounded-lg border border-gray-200 bg-white p-6 shadow-sm">
          <h2 className="text-lg font-semibold text-gray-900">Admin Overview</h2>
          <p className="mt-2 text-sm text-gray-600">
            Future versions of ITAMS may allow administrators to manage users,
            roles and organisation-wide asset records.
          </p>
        </section>
      </div>
    </DashboardLayout>
  );
}
