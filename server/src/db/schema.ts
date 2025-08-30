import { serial, text, pgTable, timestamp, boolean, pgEnum } from 'drizzle-orm/pg-core';

// Define jewelry category enum
export const jewelryCategoryEnum = pgEnum('jewelry_category', ['rings', 'brooches', 'earrings', 'pendants', 'cuff_links']);

// Jewelry items table
export const jewelryItemsTable = pgTable('jewelry_items', {
  id: serial('id').primaryKey(),
  title: text('title').notNull(),
  description: text('description').notNull(),
  materials: text('materials').notNull(),
  size: text('size').notNull(),
  image_url: text('image_url').notNull(),
  category: jewelryCategoryEnum('category').notNull(),
  featured: boolean('featured').default(false).notNull(),
  created_at: timestamp('created_at').defaultNow().notNull(),
  updated_at: timestamp('updated_at').defaultNow().notNull(),
});

// Contact submissions table
export const contactSubmissionsTable = pgTable('contact_submissions', {
  id: serial('id').primaryKey(),
  name: text('name').notNull(),
  email: text('email').notNull(),
  subject: text('subject').notNull(),
  message: text('message').notNull(),
  created_at: timestamp('created_at').defaultNow().notNull(),
});

// TypeScript types for the table schemas
export type JewelryItem = typeof jewelryItemsTable.$inferSelect; // For SELECT operations
export type NewJewelryItem = typeof jewelryItemsTable.$inferInsert; // For INSERT operations

export type ContactSubmission = typeof contactSubmissionsTable.$inferSelect; // For SELECT operations
export type NewContactSubmission = typeof contactSubmissionsTable.$inferInsert; // For INSERT operations

// Important: Export all tables for proper query building
export const tables = { 
  jewelryItems: jewelryItemsTable,
  contactSubmissions: contactSubmissionsTable
};