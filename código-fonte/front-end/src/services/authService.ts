import { api } from './api';

export interface LoginRequest {
  credential: string;   // Alterado de 'email' para 'credential' (conforme a tabela tb_auth)
  password: string;     // Ou 'passwordDigest', dependendo de como o seu Controller recebe
}

export const authService = {
  async login(data: LoginRequest) {
    const response = await api.post('/api/auth/login', data);
    return response.data;
  },
};