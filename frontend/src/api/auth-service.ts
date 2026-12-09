import { api } from "./client";
import type { User } from "../types/user";

// POST /auth/login yanıtı
export interface LoginResponse {
  token: string;
  user: User;
}

// POST /auth/register → 201, oluşturulan kullanıcı
export async function register(
  name: string,
  email: string,
  password: string,
): Promise<User> {
  const response = await api.post<User>("/auth/register", {
    name,
    email,
    password,
  });
  return response.data;
}

// POST /auth/login → { token, user }
export async function login(
  email: string,
  password: string,
): Promise<LoginResponse> {
  const response = await api.post<LoginResponse>("/auth/login", {
    email,
    password,
  });
  return response.data;
}

// GET /auth/me → token'ın sahibi (token'ı interceptor ekler)
export async function getCurrentUser(): Promise<User> {
  const response = await api.get<User>("/auth/me");
  return response.data;
}