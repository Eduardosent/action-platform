import { z } from 'zod';

export const placeOfferSchema = z.object({
  project: z.string().min(1, "Select a project"),
  payment_mint: z.string().min(1, "Select a payment mint"),
  amount: z.coerce.number().int("Amount must be a whole number").positive().finite(),
  price: z.coerce.number().int("Price must be a whole number").positive().finite(),
  target: z
    .string()
    .min(32, "Invalid Pubkey length")
    .max(44, "Invalid Pubkey length")
    .regex(/^[1-9A-HJ-NP-Za-km-z]*$/, "Invalid Base58 character")
    .nullable()
    .or(z.literal(""))
});

export type PlaceOfferFormValues = z.infer<typeof placeOfferSchema>;