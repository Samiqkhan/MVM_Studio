import { Navigate, useLocation } from "react-router-dom";
import { getCurrentUser, ROLE_PERMISSIONS } from "@/data/auth";

const AdminRoute = ({ children }: { children: React.ReactNode }) => {
  const location = useLocation();
  const user = getCurrentUser();

  if (!user) {
    return <Navigate to="/admin/login" replace />;
  }

  const perms = ROLE_PERMISSIONS[user.role];
  if (!perms.allowedRoutes.includes(location.pathname)) {
    return <Navigate to={perms.defaultRoute} replace />;
  }

  return <>{children}</>;
};

export default AdminRoute;
