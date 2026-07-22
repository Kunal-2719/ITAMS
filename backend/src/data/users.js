// These plain-text passwords are only for the temporary in-memory Phase 2 version.
// They must be replaced with hashed passwords when MySQL and bcrypt are added in a later phase.

const users = [
  {
    id: 1,
    name: "Admin User",
    email: "admin@itams.com",
    password: "admin123",
    role: "admin",
  },
  {
    id: 2,
    name: "Asset Manager User",
    email: "manager@itams.com",
    password: "manager123",
    role: "asset_manager",
  },
  {
    id: 3,
    name: "Employee User",
    email: "employee@itams.com",
    password: "employee123",
    role: "employee",
  },
];

export default users;
