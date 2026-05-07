import { useState } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm, type Resolver } from "react-hook-form";
import { createContactSchema, type CreateContactFormData } from "../../model/contact.schemas";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/shared/components/ui/dialog";
import { Button } from "@/shared/components/ui/button";
import { Plus } from "lucide-react";
import { Label } from "@/shared/components/ui/label";
import { Input } from "@/shared/components/ui/input";
import { useCreateContactMutation } from "../../api/contactsApi";
import { toast } from "sonner";


function CreateContactModal() {
    const [open, setOpen] = useState(false);
    const [createContact, { isLoading }] = useCreateContactMutation();
    const {
        register,
        handleSubmit,
        reset,
        formState: { errors, isSubmitting },

    } = useForm<CreateContactFormData>({
        resolver: zodResolver(createContactSchema) as Resolver<CreateContactFormData>,
    });

    // Handle form submission
    const onSubmit = async (data: CreateContactFormData) => {
        const token = localStorage.getItem('token');
        try {
            await createContact(data).unwrap();
            toast.success("Contacto creado exitosamente");
            reset();
            setOpen(false);
        } catch (error) {
            console.error("Error creating contact:", error);
            toast.error("Error creating contact");
        }
    }

    const handleCancel = () => {
        reset();
        setOpen(false);
    }

    return (
        <Dialog open={open} onOpenChange={setOpen}>
            <DialogTrigger asChild>
                <Button className="bg-[#1E3A5F] hover:bg-[#274B78]">
                    <Plus className="mr-2 h-4 w-4" />
                    Nuevo contacto
                </Button>
            </DialogTrigger>
            <DialogContent className="sm:max-w-md">
                <DialogHeader>
                    <DialogTitle>Nuevo contacto</DialogTitle>
                </DialogHeader>

                {/* 3. Formulario */}
                <form onSubmit={handleSubmit(onSubmit, (errors) => console.log(errors))} className="space-y-4 pt-2">

                    {/* Alias */}
                    <div className="space-y-1">
                        <Label htmlFor="alias">Alias</Label>
                        <Input
                            id="alias"
                            placeholder="Ej: Juan Pérez"
                            {...register("alias")}
                            className={errors.alias ? "border-red-500" : ""}
                        />
                        {errors.alias && (
                            <p className="text-xs text-red-500">{errors.alias.message}</p>
                        )}
                    </div>

                    {/* Número */}
                    <div className="space-y-1">
                        <Label htmlFor="contactUserNumber">Número de teléfono</Label>
                        <Input
                            id="contactUserNumber"
                            placeholder="Ej: 3001234567"
                            {...register("contactUserNumber")}
                            className={errors.contactUserNumber ? "border-red-500" : ""}
                        />
                        {errors.contactUserNumber && (
                            <p className="text-xs text-red-500">{errors.contactUserNumber.message}</p>
                        )}
                    </div>

                    {/* Acciones */}
                    <div className="flex justify-end gap-2 pt-2">
                        <Button
                            type="button"
                            variant="outline"
                            onClick={handleCancel}
                        >
                            Cancelar
                        </Button>
                        <Button
                            type="submit"
                            disabled={isSubmitting}
                            className="bg-[#1E3A5F] hover:bg-[#274B78]"
                        >
                            {isLoading ? "Guardando..." : "Guardar"}
                        </Button>
                    </div>
                </form>
            </DialogContent>
        </Dialog>
    )
}

export default CreateContactModal