import { expect, test } from '@playwright/test';
import { ProductApiClient } from '../../src/api/productApiClient';
import {
  ApiErrorSchema,
  CreateProductPayload,
  CreateProductResponseSchema,
  DeleteProductResponseSchema,
  ProductListResponseSchema,
  ProductSchema,
  UpdateProductResponseSchema,
} from '../../src/api/schemas';

test.describe('E-Commerce Products REST API', () => {
  test('GET /products returns paginated products matching schema @smoke @api', async ({
    request,
  }) => {
    const api = new ProductApiClient(request);
    const response = await api.getProducts(5, 0);

    expect(response.status()).toBe(200);
    expect(response.headers()['content-type']).toContain('application/json');

    const body: unknown = await response.json();
    const parsed = ProductListResponseSchema.parse(body);

    expect(parsed.limit).toBe(5);
    expect(parsed.skip).toBe(0);
    expect(parsed.products).toHaveLength(5);
    expect(parsed.total).toBeGreaterThanOrEqual(parsed.products.length);
  });

  test('GET /products/:id returns single product details @smoke @api', async ({ request }) => {
    const api = new ProductApiClient(request);
    const response = await api.getProductById(1);

    expect(response.status()).toBe(200);
    expect(response.headers()['content-type']).toContain('application/json');

    const body: unknown = await response.json();
    const product = ProductSchema.parse(body);

    expect(product.id).toBe(1);
    expect(product.price).toBeGreaterThan(0);
  });

  test('GET /products/search filters products by query @regression @api', async ({ request }) => {
    const api = new ProductApiClient(request);
    const response = await api.searchProducts('phone');

    expect(response.status()).toBe(200);

    const body: unknown = await response.json();
    const parsed = ProductListResponseSchema.parse(body);

    expect(parsed.products.length).toBeGreaterThan(0);
    expect(
      parsed.products.some(
        (p) =>
          p.title.toLowerCase().includes('phone') ||
          p.description.toLowerCase().includes('phone') ||
          p.category.toLowerCase().includes('phone'),
      ),
    ).toBe(true);
  });

  test('GET /products/:id returns 404 for non-existent product @regression @api', async ({
    request,
  }) => {
    const api = new ProductApiClient(request);
    const response = await api.getProductById(999999);

    expect(response.status()).toBe(404);

    const body: unknown = await response.json();
    const error = ApiErrorSchema.parse(body);

    expect(error.message).toContain('999999');
  });

  test('POST /products/add creates a product and validates response schema @smoke @api', async ({
    request,
  }) => {
    const api = new ProductApiClient(request);
    const payload: CreateProductPayload = {
      title: 'Playwright QA Mechanical Keyboard',
      description: 'Tactile keyboard built for automated end-to-end testing.',
      category: 'electronics',
      price: 129.99,
    };

    const response = await api.createProduct(payload);

    expect(response.status()).toBe(201);
    expect(response.headers()['content-type']).toContain('application/json');

    const body: unknown = await response.json();
    const created = CreateProductResponseSchema.parse(body);

    expect(created.id).toBeGreaterThan(0);
    expect(created.title).toBe(payload.title);
    expect(created.description).toBe(payload.description);
    expect(created.category).toBe(payload.category);
    expect(created.price).toBe(payload.price);
  });

  test('PUT /products/:id updates product fields and echoes changes @regression @api', async ({
    request,
  }) => {
    const api = new ProductApiClient(request);
    const updates = {
      title: 'Updated Product Title',
      price: 79.5,
    };

    const response = await api.updateProduct(1, updates);

    expect(response.status()).toBe(200);
    expect(response.headers()['content-type']).toContain('application/json');

    const body: unknown = await response.json();
    const updated = UpdateProductResponseSchema.parse(body);

    expect(updated.id).toBe(1);
    expect(updated.title).toBe(updates.title);
    expect(updated.price).toBe(updates.price);
  });

  test('DELETE /products/:id marks product deleted with timestamp @regression @api', async ({
    request,
  }) => {
    const api = new ProductApiClient(request);
    const response = await api.deleteProduct(1);

    expect(response.status()).toBe(200);
    expect(response.headers()['content-type']).toContain('application/json');

    const body: unknown = await response.json();
    const deleted = DeleteProductResponseSchema.parse(body);

    expect(deleted.id).toBe(1);
    expect(deleted.isDeleted).toBe(true);
    expect(Number.isNaN(Date.parse(deleted.deletedOn))).toBe(false);
  });
});
