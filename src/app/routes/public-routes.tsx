// src/app/routes/public-routes.tsx

import type { RouteObject } from "react-router-dom";

import { AuthLayout } from "@/core/ui/layouts/AuthLayout";
import { LoginPage } from "@/modules/auth/ui/pages/LoginPage";

export const publicRoutes: RouteObject[] = [
  {
    element: <AuthLayout />,
    children: [
      {
        path: "/login",
        element: <LoginPage />,
      },
    ],
  },
];