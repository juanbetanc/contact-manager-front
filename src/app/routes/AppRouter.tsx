// src/app/routes/AppRouter.tsx

import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import { ContactsPage } from "@/modules/contacts/ui/pages/ContactsPage";
import { LoginPage } from "@/modules/auth/ui/pages/LoginPage";
import { DashboardLayout } from "@/core/ui/layouts/DashboardLayout";
import { AuthLayout } from "@/core/ui/layouts/AuthLayout";

export function AppRouter() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<AuthLayout />}>
          <Route path="/login" element={<LoginPage />} />
        </Route>

        <Route element={<DashboardLayout />}>
          <Route path="/contacts" element={<ContactsPage />} />
        </Route>

        <Route path="/" element={<Navigate to="/contacts" replace />} />
        <Route path="*" element={<Navigate to="/contacts" replace />} />
      </Routes>
    </BrowserRouter>
  );
}