import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/shared/components/ui/dialog'
import { BookUser } from 'lucide-react'
import type { Contact } from '../../model/contact.types'

function ContactDetailsModal({ contact }: { contact: Contact }) {
    return (
        <Dialog>
            <DialogTrigger asChild>
                {/* <Button variant="outline"> */}
                <BookUser className="h-6 w-6 text-[#0A3E8A] cursor-pointer" />
                {/* </Button> */}
            </DialogTrigger>
            <DialogContent>
                <DialogHeader>
                    <DialogTitle>Detalles del contacto</DialogTitle>
                </DialogHeader>
                <p className="text-sm text-[#667085]">
                    {contact.contactUser.firstName} {contact.contactUser.lastName}
                </p>
                <p className="text-sm text-[#667085]">
                    {contact.contactUser.email}
                </p>
                <p className="text-sm text-[#667085]">
                    {contact.contactUser.number}
                </p>
            </DialogContent>
        </Dialog>
    )
}

export default ContactDetailsModal