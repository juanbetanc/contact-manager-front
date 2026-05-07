// src/app/routes/PrivateRoute.tsx

import { Navigate, Outlet } from "react-router-dom";
import { useAppSelector } from "@/core/hooks/useAppSelector";

export function PrivateRoute() {
  const token = useAppSelector((state) => state.auth.accessToken);

if (!token) return <Navigate to="/login" />;

  return <Outlet />;
}