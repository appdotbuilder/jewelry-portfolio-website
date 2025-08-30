import { z } from 'zod';

// Jewelry category enum
export const jewelryCategorySchema = z.enum(['rings', 'brooches', 'earrings', 'pendants', 'cuff_links']);
export type JewelryCategory = z.infer<typeof jewelryCategorySchema>;

// Jewelry item schema
export const jewelryItemSchema = z.object({
  id: z.number(),
  title: z.string(),
  description: z.string(),
  materials: z.string(),
  size: z.string(),
  image_url: z.string(),
  category: jewelryCategorySchema,
  featured: z.boolean(),
  created_at: z.coerce.date(),
  updated_at: z.coerce.date()
});

export type JewelryItem = z.infer<typeof jewelryItemSchema>;

// Input schema for creating jewelry items
export const createJewelryItemInputSchema = z.object({
  title: z.string().min(1, "Title is required"),
  description: z.string().min(1, "Description is required"),
  materials: z.string().min(1, "Materials are required"),
  size: z.string().min(1, "Size is required"),
  image_url: z.string().url("Must be a valid URL"),
  category: jewelryCategorySchema,
  featured: z.boolean().default(false)
});

export type CreateJewelryItemInput = z.infer<typeof createJewelryItemInputSchema>;

// Input schema for updating jewelry items
export const updateJewelryItemInputSchema = z.object({
  id: z.number(),
  title: z.string().min(1, "Title is required").optional(),
  description: z.string().min(1, "Description is required").optional(),
  materials: z.string().min(1, "Materials are required").optional(),
  size: z.string().min(1, "Size is required").optional(),
  image_url: z.string().url("Must be a valid URL").optional(),
  category: jewelryCategorySchema.optional(),
  featured: z.boolean().optional()
});

export type UpdateJewelryItemInput = z.infer<typeof updateJewelryItemInputSchema>;

// Contact form schema
export const contactFormInputSchema = z.object({
  name: z.string().min(1, "Name is required"),
  email: z.string().email("Must be a valid email address"),
  subject: z.string().min(1, "Subject is required"),
  message: z.string().min(10, "Message must be at least 10 characters long")
});

export type ContactFormInput = z.infer<typeof contactFormInputSchema>;

// Contact form submission schema (with timestamp)
export const contactSubmissionSchema = z.object({
  id: z.number(),
  name: z.string(),
  email: z.string(),
  subject: z.string(),
  message: z.string(),
  created_at: z.coerce.date()
});

export type ContactSubmission = z.infer<typeof contactSubmissionSchema>;

// Filter schema for jewelry items
export const jewelryFilterInputSchema = z.object({
  category: jewelryCategorySchema.optional(),
  featured: z.boolean().optional()
});

export type JewelryFilterInput = z.infer<typeof jewelryFilterInputSchema>;