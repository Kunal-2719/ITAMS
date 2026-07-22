export const ROLE_DASHBOARD_ROUTES = {
  admin: "/admin/dashboard",
  asset_manager: "/asset-manager/dashboard",
  employee: "/employee/dashboard",
};

export function getDashboardRoute(role) {
  return ROLE_DASHBOARD_ROUTES[role] || "/login";
}

export function formatRole(role) {
  const roleLabels = {
    admin: "Admin",
    asset_manager: "Asset Manager",
    employee: "Employee",
  };

  return roleLabels[role] || role;
}
