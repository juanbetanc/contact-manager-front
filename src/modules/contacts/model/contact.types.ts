// src/modules/contacts/model/contact.types.ts

// import type { number } from "zod";

export type Contact = {
  id: number;
  alias: string;
  createdAt: string;
  email: string;
  number: string;
  contactUser: {
    id: number;
    firstName: string;
    lastName: string;
    email?: string;
    number: string;
  };
};

export type CreateContactRequest = {
  contactUserNumber: string;
  alias: string;
};

export type UpdateContactRequest = {
  id: number;
  alias: string;
};

export type MutualFriend = {
  id: number;
  username: string;
  email?: string;
};