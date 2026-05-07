// src/app/routes/PrivateRoute.tsx

import { Navigate, Outlet } from "react-router-dom";
import { useAppSelector } from "@/core/hooks/useAppSelector";

export function PrivateRoute() {
  const accessToken = useAppSelector((state) => state.auth.accessToken);

  if (!accessToken) {
    return <Navigate to="/login" replace />;
  }

  return <Outlet />;
}