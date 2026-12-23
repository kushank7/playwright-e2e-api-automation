import { APIRequestContext, APIResponse } from '@playwright/test';
import { CreateProductPayload, UpdateProductPayload } from './schemas';

export class ProductApiClient {
  constructor(private readonly request: APIRequestContext) {}

  async getProducts(limit = 5, skip = 0): Promise<APIResponse> {
    return this.request.get('/products', { params: { limit, skip } });
  }

  async searchProducts(query: string): Promise<APIResponse> {
    return this.request.get('/products/search', { params: { q: query } });
  }

  async getProductById(id: number): Promise<APIResponse> {
    return this.request.get(`/products/${id}`);
  }

  async createProduct(payload: CreateProductPayload): Promise<APIResponse> {
    return this.request.post('/products/add', { data: payload });
  }

  async updateProduct(id: number, payload: UpdateProductPayload): Promise<APIResponse> {
    return this.request.put(`/products/${id}`, { data: payload });
  }

  async deleteProduct(id: number): Promise<APIResponse> {
    return this.request.delete(`/products/${id}`);
  }
}
