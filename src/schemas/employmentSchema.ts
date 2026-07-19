import { z } from "zod";

export const employmentSchema = z.object({
  employmentType: z.enum(["salaried", "selfEmployed"]),

  companyName: z.string().optional(),
  employeeId: z.string().optional(),
  designation: z.string().optional(),
  experience: z.string().optional(),
  monthlySalary: z.string().optional(),

  businessName: z.string().optional(),
  gstNumber: z.string().optional(),
  businessPan: z.string().optional(),
  annualTurnover: z.string().optional(),
  yearsInBusiness: z.string().optional(),
});

export type EmploymentFormData = z.infer<typeof employmentSchema>;