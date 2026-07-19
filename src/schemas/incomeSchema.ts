import { z } from "zod";

export const incomeSchema = z.object({
  monthlyIncome: z
    .string()
    .min(1, "Monthly Income is required"),

  otherIncome: z.string(),

  existingEmi: z.string(),

  monthlyExpenses: z.string(),
});

export type IncomeFormData = z.infer<typeof incomeSchema>;