import ContactCard from "../components/ContactCard";
import { useGetContactsByUserIdQuery } from '../../api/contactsApi';
function ContactsList() {
  const { data: contacts = [], isLoading, isError } = useGetContactsByUserIdQuery(3); // Replace 1 with the actual user ID

  return (
    <div className="rounded-2xl border border-[#D8E0EA] bg-white p-4 shadow-sm">
          {isLoading && (
            <p className="text-sm text-[#667085]">Cargando contactos...</p>
          )}

          {isError && (
            <p className="text-sm text-red-600">
              No se pudieron cargar los contactos.
            </p>
          )}

          {!isLoading && !isError && contacts.length === 0 && (
            <div className="flex flex-col items-center justify-center rounded-xl border border-dashed border-[#D8E0EA] py-12 text-center">
              <p className="text-sm font-medium text-[#172033]">
                Todavía no tienes contactos
              </p>
              <p className="mt-1 text-sm text-[#667085]">
                Agrega tu primer contacto para comenzar.
              </p>
            </div>
          )}

          <ContactCard contacts={contacts} />
        </div>
  )
}

export default ContactsList