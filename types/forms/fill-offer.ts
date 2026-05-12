import { z } from 'zod';

export const fillOfferSchema = z.object({
  amount: z.coerce.number().int("Amount must be a whole number").positive().finite(),
});

export type FillOfferFormValues = z.infer<typeof fillOfferSchema>;