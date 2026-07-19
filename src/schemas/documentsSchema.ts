import { z } from "zod";

export const documentsSchema = z.object({
  panCard: z.any().optional(),
  aadhaarCard: z.any().optional(),
  salarySlip: z.any().optional(),
  bankStatement: z.any().optional(),
});

export type DocumentsFormData = z.infer<typeof documentsSchema>;