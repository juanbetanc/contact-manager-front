// src/modules/contacts/api/contactsApi.ts

import { baseApi } from "@/core/services/baseApi";
import type {
  Contact,
  CreateContactRequest,
  UpdateContactRequest,
  MutualFriend,
} from "../model/contact.types";

export const contactsApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    getContacts: builder.query<Contact[], void>({
      query: () => ({
        url: "/contacts",
        method: "GET",
      }),
      providesTags: ["Contacts"],
    }),

    getContactsByUserId: builder.query<Contact[], number>({
      query: (userId) => ({
        url: `/contacts/user/${userId}`,
        method: "GET",
      }),
      providesTags: ["Contacts"],
    }),

    createContact: builder.mutation<Contact, CreateContactRequest>({
      query: (body) => ({
        url: "/contacts",
        method: "POST",
        body,
      }),
      invalidatesTags: ["Contacts"],
    }),

    updateContact: builder.mutation<Contact, UpdateContactRequest>({
      query: ({ id, ...body }) => ({
        url: `/contacts/${id}`,
        method: "PATCH",
        body,
      }),
      invalidatesTags: ["Contacts"],
    }),

    deleteContact: builder.mutation<void, number>({
      query: (id) => ({
        url: `/contacts/${id}`,
        method: "DELETE",
      }),
      invalidatesTags: ["Contacts"],
    }),

    getMutualFriends: builder.query<
      MutualFriend[],
      { userId: number; otherUserId: number }
    >({
      query: ({ userId, otherUserId }) => ({
        url: `/users/${userId}/mutual-friends/${otherUserId}`,
        method: "GET",
      }),
      providesTags: ["Contacts"],
    }),
  }),
});

export const {
  useGetContactsQuery,
  useGetContactsByUserIdQuery,
  useCreateContactMutation,
  useUpdateContactMutation,
  useDeleteContactMutation,
  useGetMutualFriendsQuery,
} = contactsApi;