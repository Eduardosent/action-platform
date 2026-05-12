import { z } from 'zod';

export const proposalSchema = z.object({
  title: z.string().min(5, "Title is too short").max(100, "Title is too long"),
  symbol: z.string().min(2, "Symbol too short").max(8, "Max 8 characters").toUpperCase(),
  target_funding: z.coerce.number().positive("Funding must be greater than 0"),
  total_shares: z.coerce.number().int().min(1, "Must have at least 1 share"),
  purchase_limit: z.preprocess(
    (val) => (val === "" ? null : val),
    z.coerce.number().int("No decimals allowed").min(1, "Limit too low").max(100, "Max 100%").nullable()
  ),
  description: z.string().min(20, "Description is too short").max(500, "Description is too long"),
  images: z.array(z.instanceof(File)).min(1, "Upload at least one image"),
  documents: z.array(z.instanceof(File)).default([]),
}).refine((data) => {
  return data.target_funding % data.total_shares === 0;
}, {
  message: "The resulting Share Price must be a whole number (no decimals).",
  path: ["target_funding"],
});

export type ProposalFormValues = z.infer<typeof proposalSchema>;

export class Proposal {
  constructor(private data: ProposalFormValues) {}

  toFormData(): FormData {
    const formData = new FormData();
    
    // Inyectamos el cálculo del share_price automáticamente
    const sharePrice = this.data.target_funding / this.data.total_shares;
    
    Object.entries({ ...this.data, share_price: sharePrice }).forEach(([key, value]) => {
      if (value === null || value === undefined) return;
      
      if (Array.isArray(value)) {
        value.forEach(file => { if (file instanceof File) formData.append(key, file); });
      } else {
        formData.append(key, value.toString());
      }
    });

    return formData;
  }
}