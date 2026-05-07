import { useState } from "react"
import type { Contact } from "../../model/contact.types"
import { updateContactSchema, type UpdateContactFormData } from "../../model/contact.schemas";
import { useForm, type Resolver } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Button } from "@/shared/components/ui/button";
import { Label } from "@/shared/components/ui/label";
import { Input } from "@/shared/components/ui/input";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/shared/components/ui/dialog";
import { Edit } from "lucide-react";


function EditContactModal({ contact }: { contact: Contact }) {
    const [open, setOpen] = useState(false)

    const {
        register,
        handleSubmit,
        reset,
        formState: { errors, isSubmitting },

    } = useForm<UpdateContactFormData>({
        resolver: zodResolver(updateContactSchema) as Resolver<UpdateContactFormData>,
        defaultValues: {
            alias: contact.alias,
            email: contact.contactUser.email || "",
            number: contact.contactUser.number,
        }
    });

    const onSubmit = async (data: UpdateContactFormData) => {
        try {
            console.log("Updating contact:", contact.id, data);
            // await updateContact({ id: contact.id, ...data }).unwrap();
            setOpen(false);
        } catch (error) {
            console.error("Error updating contact:", error);
        }
    };

    const handleCancel = () => {
        reset({ alias: contact.alias }); // ✅ restaura el valor original al cancelar
        setOpen(false);
    };

    return (
        <Dialog open={open} onOpenChange={setOpen}>
            <DialogTrigger asChild>
                <Edit className="h-6 w-6 text-[#0A3E8A] cursor-pointer" />
            </DialogTrigger>
            <DialogContent className="sm:max-w-md">
                <DialogHeader>
                    <DialogTitle>Editar contacto</DialogTitle>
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

                    {/* Email */}
                    <div className="space-y-1">
                        <Label htmlFor="email">Correo electrónico</Label>
                        <Input
                            id="email"
                            type="email"
                            placeholder="correo@ejemplo.com"
                            {...register("email")}
                            className={errors.email ? "border-red-500" : ""}
                        />
                        {errors.email && (
                            <p className="text-xs text-red-500">{errors.email.message}</p>
                        )}
                    </div>

                    {/* Número */}
                    <div className="space-y-1">
                        <Label htmlFor="number">Número de teléfono</Label>
                        <Input
                            id="number"
                            placeholder="Ej: 3001234567"
                            {...register("number")}
                            className={errors.number ? "border-red-500" : ""}
                        />
                        {errors.number && (
                            <p className="text-xs text-red-500">{errors.number.message}</p>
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
                            {isSubmitting ? "Guardando..." : "Guardar"}
                        </Button>
                    </div>
                </form>
            </DialogContent>
        </Dialog>
    )
}

export default EditContactModal