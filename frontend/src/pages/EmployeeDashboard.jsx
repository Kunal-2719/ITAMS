import { Package, Activity, Wrench } from "lucide-react";
import DashboardLayout from "../components/DashboardLayout.jsx";
import StatCard from "../components/StatCard.jsx";
import { useAuth } from "../context/AuthContext.jsx";

export default function EmployeeDashboard() {
  const { user } = useAuth();

  return (
    <DashboardLayout>
      <div className="space-y-8">
        <div>
          <h1 className="text-2xl font-semibold text-gray-900">
            Employee Dashboard
          </h1>
          <p className="mt-2 text-gray-600">Welcome, {user?.name}.</p>
          <p className="mt-1 text-sm text-gray-500">
            View a summary of the IT assets currently assigned to you.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          <StatCard
            title="My Assigned Assets"
            value="3"
            description="Assets currently assigned to you"
            icon={Package}
          />
          <StatCard
            title="Active Assets"
            value="2"
            description="Assigned assets currently in use"
            icon={Activity}
          />
          <StatCard
            title="Assets Under Service"
            value="1"
            description="Assigned assets currently being serviced"
            icon={Wrench}
          />
        </div>

        <section className="rounded-lg border border-gray-200 bg-white p-6 shadow-sm">
          <h2 className="text-lg font-semibold text-gray-900">
            My Asset Overview
          </h2>
          <p className="mt-2 text-sm text-gray-600">
            Future versions of ITAMS may allow employees to view asset details
            and submit support or maintenance requests.
          </p>
        </section>
      </div>
    </DashboardLayout>
  );
}
