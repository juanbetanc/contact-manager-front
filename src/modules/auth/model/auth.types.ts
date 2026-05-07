// src/modules/auth/model/auth.types.ts
export type LoginRequest = {
  email: string;
  password: string;
};

export type RegisterRequest = {
  firstName: string;
  lastName: string;
  number: string;
  email: string;
  password: string;
};

export type AuthResponse = {
  token: string;
};