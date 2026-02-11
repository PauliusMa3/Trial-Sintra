import { z } from 'zod';
import { Platform, Tone } from './enums';

export const ProductSchema = z.object({
  name: z.string()
    .min(1, 'Product name is required')
    .max(200, 'Product name must be less than 200 characters')
    .trim()
    .refine((val) => val.length > 0, 'Product name cannot be only whitespace'),
  description: z.string()
    .min(10, 'Product description must be at least 10 characters')
    .max(5000, 'Product description must be less than 5000 characters to avoid token limits')
    .trim()
    .refine((val) => val.length >= 10, 'Product description must be at least 10 non-whitespace characters'),
  price: z.number()
    .positive('Price must be a positive number')
    .finite('Price must be a finite number')
    .max(1000000000, 'Price is unreasonably large'),
  category: z.string()
    .max(100, 'Category must be less than 100 characters')
    .trim()
    .optional()
    .transform((val) => val && val.length > 0 ? val : undefined),
  tone: z.nativeEnum(Tone)
    .optional()
    .default(Tone.Friendly),
});

export const GenerateRequestSchema = z.object({
  product: ProductSchema,
  competitorInsights: z.string().optional(),
});

export const SocialMediaPostSchema = z.object({
  platform: z.nativeEnum(Platform),
  content: z.string()
    .min(1, 'Post content cannot be empty')
    .max(5000, 'Post content is too long'),
});

export const SocialMediaPostResponseSchema = z.object({
  posts: z.array(SocialMediaPostSchema)
});

export const CompetitorAnalysisRequestSchema = z.object({
  product: ProductSchema,
});

export const GenerateResponseSchema = z.object({
  posts: z.array(SocialMediaPostSchema),
  generated_at: z.string(),
  count: z.number(),
});

export type Product = z.infer<typeof ProductSchema>;
export type SocialMediaPost = z.infer<typeof SocialMediaPostSchema>;
