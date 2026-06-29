import { apiRequest } from './http';
import type { AuthResponse, LoginInput, RegisterInput } from '../types/auth';

export function loginUser(input: LoginInput) {
  return apiRequest<AuthResponse>('/api/auth/login', {
    method: 'POST',
    body: input,
  });
}

export function registerUser(input: RegisterInput) {
  return apiRequest<AuthResponse>('/api/auth/register', {
    method: 'POST',
    body: input,
  });
}
