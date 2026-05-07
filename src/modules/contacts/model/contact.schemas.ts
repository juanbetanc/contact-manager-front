// src/modules/contacts/model/contact.schemas.ts

import { z } from "zod";

export const createContactSchema = z.object({
  email: z.email().min(5, "El correo electrónico debe tener mínimo 5 caracteres").max(255, "El correo electrónico no puede superar los 255 caracteres"),
  number: z.string()
    .trim()
    .min(7, "El número de teléfono debe tener mínimo 7 dígitos")
    .max(15, "El número de teléfono no puede superar los 15 dígitos")
    .regex(/^\d+$/, "El número de teléfono solo puede contener dígitos"),
  alias: z
    .string()
    .trim()
    .min(2, "El alias debe tener mínimo 2 caracteres")
    .max(60, "El alias no puede superar los 60 caracteres"),
});

export const updateContactSchema = z.object({
  email: z.email().min(5, "El correo electrónico debe tener mínimo 5 caracteres").max(255, "El correo electrónico no puede superar los 255 caracteres"),
  number: z.string()
    .trim()
    .min(7, "El número de teléfono debe tener mínimo 7 dígitos")
    .max(15, "El número de teléfono no puede superar los 15 dígitos")
    .regex(/^\d+$/, "El número de teléfono solo puede contener dígitos"),
  alias: z
    .string()
    .trim()
    .min(2, "El alias debe tener mínimo 2 caracteres")
    .max(60, "El alias no puede superar los 60 caracteres"),
});

export type CreateContactFormData = z.infer<typeof createContactSchema>;
export type UpdateContactFormData = z.infer<typeof updateContactSchema>;