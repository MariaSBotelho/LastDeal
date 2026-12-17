import { api } from './api';

export interface ProductResponse {
  id: string;
  name: string;
  description: string;
  priceOld: number;
  priceCurrent: number;
  dueDate: string;
  status: string;
  companyId: string;
  companyName: string;
  categoryId: string;
  categoryName: string;
}

export interface ReservationRequest {
  productId: string;
  customerId: string;
  customerName: string;
  customerPhone: string;
}

export interface ReservationResponse {
  id: string;
  reservationCode: string; // Código gerado para apresentar na loja
  status: string;
  productName: string;
  companyName: string;
}

export const productService = {
  // Vitrine pública de produtos do banco
  async getPublicProducts(): Promise<ProductResponse[]> {
    const response = await api.get<ProductResponse[]>('/api/products/public');
    return response.data;
  },

  // Busca por nome (Produto ou Estabelecimento)
  async searchProducts(query: string): Promise<ProductResponse[]> {
    const products = await this.getPublicProducts();
    const term = query.toLocaleLowerCase('pt-BR').trim();
    return products.filter(p => `${p.name} ${p.companyName} ${p.description || ''}`.toLocaleLowerCase('pt-BR').includes(term));
  },

  // Filtro por categoria
  async getByCategory(categoryId: string): Promise<ProductResponse[]> {
    const response = await api.get<ProductResponse[]>(`/api/products/category/${categoryId}`);
    return response.data;
  },

  // Cálculo de distância via CEP (Grafo no back-end)
  async calculateDistanceByCep(cep: string) {
    const response = await api.get(`/api/companies/distance?cep=${cep}`);
    return response.data;
  },

  // Efetuar reserva (Gera código de retirada e notifica loja)
  async reserveProduct(data: ReservationRequest): Promise<ReservationResponse> {
    const response = await api.post<ReservationResponse>('/api/products/reserve', data);
    return response.data;
  },

  // Histórico de reservas do cliente
  async getCustomerReservations(customerId: string): Promise<ReservationResponse[]> {
    const response = await api.get<ReservationResponse[]>(`/api/reservations/customer/${customerId}`);
    return response.data;
  },

  // Métricas globais de desperdício evitado (kg salvos)
  async getGlobalMetrics() {
    const response = await api.get('/api/metrics/global');
    return response.data;
  }
};