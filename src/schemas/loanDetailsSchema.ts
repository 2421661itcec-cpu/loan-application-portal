import { z } from "zod";

export const loanDetailsSchema = z.object({
  loanAmount: z.string().min(1, "Loan Amount is required"),
  loanTenure: z.string().min(1, "Loan Tenure is required"),
  loanPurpose: z.string().min(1, "Purpose is required"),
  preferredEmi: z.string().optional(),
});

export type LoanDetailsFormData = z.infer<typeof loanDetailsSchema>;