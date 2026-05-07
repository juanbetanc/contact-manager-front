import { Outlet } from "react-router-dom";
import { UsersRound } from "lucide-react";

export function AuthLayout() {
  return (
    <main className="min-h-screen bg-[#F7F9FC]">
      <div className="grid min-h-screen grid-cols-1 lg:grid-cols-2">
        <section className="flex items-center justify-center px-6 py-10">
          <div className="w-full max-w-md">
            <div className="mb-8 flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#1E3A5F] text-white shadow-sm">
                <UsersRound className="h-6 w-6" />
              </div>

              <div>
                <h1 className="text-lg font-semibold tracking-tight text-[#172033]">
                  Contact Manager
                </h1>
                <p className="text-sm text-[#667085]">
                  Gestiona tus contactos de forma sencilla
                </p>
              </div>
            </div>

            <div className="rounded-3xl border border-[#D8E0EA] bg-white p-6 shadow-sm sm:p-8">
              <Outlet />
            </div>
          </div>
        </section>

        <section className="hidden border-l border-[#D8E0EA] bg-[#E8EEF6] lg:flex lg:items-center lg:justify-center">
          <div className="max-w-lg px-10">
            <div className="mb-8 rounded-3xl border border-white/70 bg-white/60 p-6 shadow-sm backdrop-blur">
              <div className="mb-5 flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-[#667085]">
                    Resumen de contactos
                  </p>
                  <h2 className="mt-1 text-3xl font-semibold text-[#172033]">
                    128 contactos
                  </h2>
                </div>

                <div className="rounded-2xl bg-[#1E3A5F] px-3 py-2 text-sm font-medium text-white">
                  +12%
                </div>
              </div>

              <div className="space-y-3">
                <div className="rounded-2xl border border-[#D8E0EA] bg-white p-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="font-medium text-[#172033]">
                        Amigos en común
                      </p>
                      <p className="text-sm text-[#667085]">
                        Encuentra conexiones entre usuarios
                      </p>
                    </div>
                    <span className="rounded-full bg-[#E8EEF6] px-3 py-1 text-sm font-medium text-[#1E3A5F]">
                      24
                    </span>
                  </div>
                </div>

                <div className="rounded-2xl border border-[#D8E0EA] bg-white p-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="font-medium text-[#172033]">
                        Contactos recientes
                      </p>
                      <p className="text-sm text-[#667085]">
                        Últimos usuarios agregados
                      </p>
                    </div>
                    <span className="rounded-full bg-[#E8EEF6] px-3 py-1 text-sm font-medium text-[#1E3A5F]">
                      8
                    </span>
                  </div>
                </div>

                <div className="rounded-2xl border border-[#D8E0EA] bg-white p-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="font-medium text-[#172033]">
                        Red de contactos
                      </p>
                      <p className="text-sm text-[#667085]">
                        Visualiza relaciones entre usuarios
                      </p>
                    </div>
                    <span className="rounded-full bg-[#E8EEF6] px-3 py-1 text-sm font-medium text-[#1E3A5F]">
                      Activa
                    </span>
                  </div>
                </div>
              </div>
            </div>

            <h2 className="text-3xl font-semibold tracking-tight text-[#172033]">
              Tu red de contactos, organizada y segura.
            </h2>

            <p className="mt-4 text-base leading-7 text-[#667085]">
              Administra tus contactos, consulta relaciones en común y mantén
              tu información organizada desde una interfaz limpia y profesional.
            </p>
          </div>
        </section>
      </div>
    </main>
  );
}