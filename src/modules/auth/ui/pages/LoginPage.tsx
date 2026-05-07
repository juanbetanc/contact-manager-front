import { LoginForm } from "../components/LoginForm";

export function LoginPage() {
  return (
    <div>
      <div className="mb-6">
        <span className="inline-flex rounded-full bg-[#E8EEF6] px-3 py-1 text-xs font-medium text-[#1E3A5F]">
          Acceso seguro
        </span>

        <h2 className="mt-4 text-2xl font-semibold tracking-tight text-[#172033]">
          Iniciar sesión
        </h2>

        <p className="mt-2 text-sm leading-6 text-[#667085]">
          Ingresa tus credenciales para acceder a tu gestor de contactos.
        </p>
      </div>

      <LoginForm />

      <div className="mt-6 rounded-2xl border border-[#D8E0EA] bg-[#F7F9FC] p-4">
        <p className="text-xs leading-5 text-[#667085]">
          Por seguridad, nunca compartas tus credenciales. Más adelante este
          módulo podrá integrarse con JWT y rutas privadas.
        </p>
      </div>
    </div>
  );
}