// src/modules/contacts/ui/pages/ContactsPage.tsx
import ContactsList from "../components/ContactsList";
import CreateContactModal from "../components/CreateContactModal";

export function ContactsPage() {

  return (
    <section className="space-y-6">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight text-[#172033]">
            Mis contactos
          </h1>
          <p className="mt-1 text-sm text-[#667085]">
            Administra tus contactos y consulta amigos en común.
          </p>
        </div>

        <div>
          <CreateContactModal />
        </div>
      </div>

      <ContactsList />
    </section>
  );
}