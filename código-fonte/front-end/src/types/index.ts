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
  customerName: string;
  customerPhone: string;
}