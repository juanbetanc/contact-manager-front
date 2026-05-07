// src/core/ui/layouts/DashboardLayout.tsx

import { Outlet } from "react-router-dom";
import { Users } from "lucide-react";

export function DashboardLayout() {
  return (
    <div className="min-h-screen bg-[#F7F9FC]">
      <header className="border-b border-[#D8E0EA] bg-white">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4">
          <div className="flex items-center gap-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#1E3A5F] text-white">
              <Users className="h-5 w-5" />
            </div>

            <div>
              <p className="text-sm font-semibold text-[#172033]">
                Contact Manager
              </p>
              <p className="text-xs text-[#667085]">
                Gestiona tus contactos y amigos en común
              </p>
            </div>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-4 py-8">
        <Outlet />
      </main>
    </div>
  );
}