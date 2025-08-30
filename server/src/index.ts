import { initTRPC } from '@trpc/server';
import { createHTTPServer } from '@trpc/server/adapters/standalone';
import 'dotenv/config';
import cors from 'cors';
import superjson from 'superjson';
import { z } from 'zod';

// Import schemas
import { 
  createJewelryItemInputSchema,
  updateJewelryItemInputSchema,
  contactFormInputSchema,
  jewelryFilterInputSchema,
  jewelryCategorySchema
} from './schema';

// Import handlers
import { createJewelryItem } from './handlers/create_jewelry_item';
import { getJewelryItems, getFeaturedJewelryItems, getJewelryItemsByCategory } from './handlers/get_jewelry_items';
import { getJewelryItemById } from './handlers/get_jewelry_item';
import { updateJewelryItem } from './handlers/update_jewelry_item';
import { deleteJewelryItem } from './handlers/delete_jewelry_item';
import { submitContactForm } from './handlers/submit_contact_form';
import { getContactSubmissions } from './handlers/get_contact_submissions';

const t = initTRPC.create({
  transformer: superjson,
});

const publicProcedure = t.procedure;
const router = t.router;

const appRouter = router({
  // Health check endpoint
  healthcheck: publicProcedure.query(() => {
    return { status: 'ok', timestamp: new Date().toISOString() };
  }),

  // Jewelry item management
  createJewelryItem: publicProcedure
    .input(createJewelryItemInputSchema)
    .mutation(({ input }) => createJewelryItem(input)),

  getJewelryItems: publicProcedure
    .input(jewelryFilterInputSchema.optional())
    .query(({ input }) => getJewelryItems(input)),

  getJewelryItemById: publicProcedure
    .input(z.number())
    .query(({ input }) => getJewelryItemById(input)),

  getFeaturedJewelryItems: publicProcedure
    .query(() => getFeaturedJewelryItems()),

  getJewelryItemsByCategory: publicProcedure
    .input(jewelryCategorySchema)
    .query(({ input }) => getJewelryItemsByCategory(input)),

  updateJewelryItem: publicProcedure
    .input(updateJewelryItemInputSchema)
    .mutation(({ input }) => updateJewelryItem(input)),

  deleteJewelryItem: publicProcedure
    .input(z.number())
    .mutation(({ input }) => deleteJewelryItem(input)),

  // Contact form
  submitContactForm: publicProcedure
    .input(contactFormInputSchema)
    .mutation(({ input }) => submitContactForm(input)),

  // Admin endpoints (for managing contact submissions)
  getContactSubmissions: publicProcedure
    .query(() => getContactSubmissions()),
});

export type AppRouter = typeof appRouter;

async function start() {
  const port = process.env['SERVER_PORT'] || 2022;
  const server = createHTTPServer({
    middleware: (req, res, next) => {
      cors()(req, res, next);
    },
    router: appRouter,
    createContext() {
      return {};
    },
  });
  server.listen(port);
  console.log(`TRPC server listening at port: ${port}`);
}

start();