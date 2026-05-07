// src/modules/contacts/model/contact.schemas.ts

import { z } from "zod";

export const createContactSchema = z.object({
  contactUserNumber: z.string()
    .trim()
    .min(7, "El número debe tener mínimo 7 dígitos")
    .max(15, "El número no puede superar los 15 dígitos")
    .regex(/^\d+$/, "Solo puede contener dígitos"),
  alias: z.string()
    .trim()
    .min(2, "El alias debe tener mínimo 2 caracteres")
    .max(60, "El alias no puede superar los 60 caracteres"),
});

export const updateContactSchema = z.object({
  alias: z.string()
    .trim()
    .min(2, "El alias debe tener mínimo 2 caracteres")
    .max(60, "El alias no puede superar los 60 caracteres"),
});

export type CreateContactFormData = z.infer<typeof createContactSchema>;
export type UpdateContactFormData = z.infer<typeof updateContactSchema>;