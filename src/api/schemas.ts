import { z } from 'zod';

export const ProductSchema = z.object({
  id: z.number().int().positive(),
  title: z.string().min(1),
  description: z.string().min(1),
  category: z.string().min(1),
  price: z.number().nonnegative(),
  rating: z.number().min(0).max(5).optional(),
  stock: z.number().int().nonnegative().optional(),
  brand: z.string().optional(),
});

export const ProductListResponseSchema = z.object({
  products: z.array(ProductSchema),
  total: z.number().int().nonnegative(),
  skip: z.number().int().nonnegative(),
  limit: z.number().int().nonnegative(),
});

export const CreateProductResponseSchema = z.object({
  id: z.number().int().positive(),
  title: z.string().min(1),
  price: z.number().nonnegative(),
  category: z.string().min(1),
  description: z.string().min(1),
});

export const UpdateProductResponseSchema = z.object({
  id: z.number().int().positive(),
  title: z.string().min(1),
  price: z.number().nonnegative(),
});

export const DeleteProductResponseSchema = ProductSchema.extend({
  isDeleted: z.literal(true),
  deletedOn: z.string().datetime(),
});

export const ApiErrorSchema = z.object({
  message: z.string().min(1),
});

export type CreateProductPayload = {
  title: string;
  description: string;
  category: string;
  price: number;
};

export type UpdateProductPayload = Partial<CreateProductPayload>;
