
import { api } from './api';

export interface CompanyResponse {
  id: string;
  name: string;
  description: string;
  addressCep: string;
  addressStreet: string;
  addressNeighbor: string;
  addressNumber: string;
  addressCity: string;
  addressUf: string;
  addressComplement: string;
  whatsapp: string;
  website: string;
  status: string;
}

export const companyService = {
  async getActiveCompanies(): Promise<CompanyResponse[]> {
    const response = await api.get<CompanyResponse[]>('/api/companies');
    return response.data;
  },

  async getById(id: string): Promise<CompanyResponse> {
    const response = await api.get<CompanyResponse>(`/api/companies/${id}`);
    return response.data;
  }
};
