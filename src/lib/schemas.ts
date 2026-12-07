import { z } from "zod";
const base = { name: z.string().trim().min(2).max(100), email: z.string().trim().email().max(160), phone: z.string().trim().min(7).max(32), interest: z.string().trim().max(100).optional(), message: z.string().trim().min(10).max(2000), website: z.string().max(0).optional(), formStartedAt: z.number().finite() };
export const contactSchema = z.object(base);
export const quoteSchema = z.object({ ...base, company: z.string().trim().min(2).max(120), product: z.string().trim().min(2).max(100), quantity: z.string().trim().min(1).max(100), area: z.string().trim().min(2).max(140) });
export type ContactInput = z.infer<typeof contactSchema>;
