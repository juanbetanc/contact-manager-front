import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/shared/components/ui/dialog"
import { Trash } from "lucide-react"
import type { Contact } from "../../model/contact.types"
import { useState } from "react";

function DeleteContactModal({ contact }: { contact: Contact }) {
    const [open, setOpen] = useState(false);
    const handleDelete = () => {
        // Implementa la lógica para eliminar el contacto aquí
        console.log("Eliminando contacto:", contact.id);
        setOpen(false);
    };
    return (
        <Dialog open={open} onOpenChange={setOpen}>
            <DialogTrigger>
                {/* <Button variant="outline"> */}
                <Trash className="h-6 w-6 text-[#0A3E8A] cursor-pointer" />
                {/* </Button> */}
            </DialogTrigger>
            <DialogContent>
                <DialogHeader>
                    <DialogTitle>Está seguro de eliminar este contacto?</DialogTitle>
                </DialogHeader>
                <p className="text-sm text-[#667085]">
                    Una vez eliminado, no podrás recuperar este contacto. Esta acción no se puede deshacer.
                </p>
                <button className="bg-[#1E3A5F] text-white py-2 px-4 rounded-md hover:bg-[#274B78]" onClick={handleDelete}>
                    Eliminar
                </button>
                <button className="bg-[#F0F2F5] text-[#172033] py-2 px-4 rounded-md hover:bg-[#E2E8F0]" onClick={() => { console.log("Cancelando eliminación:", contact.id); setOpen(false); }}>
                    Cancelar
                </button>
            </DialogContent>
        </Dialog>
    )
}

export default DeleteContactModal