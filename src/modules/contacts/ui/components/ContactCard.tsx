import ContactDetailsModal from "../components/ContactDetailsModal";
import type { Contact } from "../../model/contact.types";
import EditContactModal from "./EditContactModal";
import DeleteContactModal from "./DeleteContactModal";

function ContactCard({ contacts }: { contacts: Contact[] }) {
    return (
        <>
            <div className="space-y-3">
                {contacts.map((contact) => (
                    <article
                        key={contact.id}
                        className="flex items-center justify-between rounded-xl border border-[#D8E0EA] bg-[#FDFEFF] p-4 transition hover:border-[#1E3A5F]/40 hover:shadow-sm"
                    >
                        <div>
                            <h2 className="font-medium text-[#172033]">
                                {contact.alias}
                            </h2>
                        </div>


                        <div className="flex items-center gap-2">
                            <ContactDetailsModal contact={contact} />

                            <EditContactModal contact={contact} />

                            <DeleteContactModal contact={contact} />
                        </div>
                    </article>
                ))}
            </div>
        </>
    )
}

export default ContactCard