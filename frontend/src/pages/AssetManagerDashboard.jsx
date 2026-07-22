import { Package, CheckCircle, UserCheck, Wrench } from "lucide-react";
import DashboardLayout from "../components/DashboardLayout.jsx";
import StatCard from "../components/StatCard.jsx";
import { useAuth } from "../context/AuthContext.jsx";

export default function AssetManagerDashboard() {
  const { user } = useAuth();

  return (
    <DashboardLayout>
      <div className="space-y-8">
        <div>
          <h1 className="text-2xl font-semibold text-gray-900">
            Asset Manager Dashboard
          </h1>
          <p className="mt-2 text-gray-600">Welcome, {user?.name}.</p>
          <p className="mt-1 text-sm text-gray-500">
            View the current condition, availability and assignment status of IT
            assets.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <StatCard
            title="Total Managed Assets"
            value="128"
            description="Assets currently recorded in the system"
            icon={Package}
          />
          <StatCard
            title="Available Assets"
            value="35"
            description="Assets ready to be assigned"
            icon={CheckCircle}
          />
          <StatCard
            title="Assigned Assets"
            value="86"
            description="Assets currently assigned to employees"
            icon={UserCheck}
          />
          <StatCard
            title="Assets Under Maintenance"
            value="7"
            description="Assets currently being serviced"
            icon={Wrench}
          />
        </div>

        <section className="rounded-lg border border-gray-200 bg-white p-6 shadow-sm">
          <h2 className="text-lg font-semibold text-gray-900">
            Asset Management Overview
          </h2>
          <p className="mt-2 text-sm text-gray-600">
            Future versions of ITAMS may allow asset managers to add assets,
            assign assets to employees and update asset status.
          </p>
        </section>
      </div>
    </DashboardLayout>
  );
}
