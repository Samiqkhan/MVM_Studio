export type UserRole = "Admin";

export interface RolePermissions {
  defaultRoute: string;
  allowedRoutes: string[];
  canDelete: boolean;
}

export interface UserAccount {
  id: string;
  username: string;
  password: string;
  name: string;
  role: UserRole;
  phone: string;
  email: string;
}

export const ROLE_PERMISSIONS: Record<UserRole, RolePermissions> = {
  Admin: {
    defaultRoute: "/admin/portfolio",
    allowedRoutes: ["/admin", "/admin/portfolio", "/admin/inquiries"],
    canDelete: true,
  },
};

export const defaultUsers: UserAccount[] = [
  {
    id: "u-admin",
    username: "admin",
    password: "admin123",
    name: "MVM Owner (Admin)",
    role: "Admin",
    phone: "9840000001",
    email: "owner@mvmstudio.in",
  },
];

const USERS_KEY = "mvm_crm_users";
const SESSION_KEY = "mvm_crm_session";

export function getUserAccounts(): UserAccount[] {
  try {
    const raw = localStorage.getItem(USERS_KEY);
    if (!raw) return defaultUsers;
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) && parsed.length > 0 ? parsed : defaultUsers;
  } catch {
    return defaultUsers;
  }
}

export function getCurrentUser(): UserAccount | null {
  try {
    const raw = localStorage.getItem(SESSION_KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as UserAccount;
      if (parsed && parsed.role === "Admin") return parsed;
    }
    if (localStorage.getItem("mvm_admin_auth") === "true") {
      return defaultUsers[0];
    }
    return null;
  } catch {
    return null;
  }
}

export function getCurrentPermissions(): RolePermissions {
  return ROLE_PERMISSIONS.Admin;
}

export function loginWithCredentials(username: string, password: string): UserAccount | null {
  const users = getUserAccounts();
  const match = users.find(
    (u) =>
      u.role === "Admin" &&
      u.username.toLowerCase() === username.trim().toLowerCase() &&
      u.password === password
  );
  if (!match) return null;
  localStorage.setItem(SESSION_KEY, JSON.stringify(match));
  localStorage.setItem("mvm_admin_auth", "true");
  return match;
}

export function logoutSession() {
  localStorage.removeItem(SESSION_KEY);
  localStorage.removeItem("mvm_admin_auth");
}
