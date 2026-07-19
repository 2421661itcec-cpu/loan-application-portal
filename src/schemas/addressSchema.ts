import { z } from "zod";

export const addressSchema = z.object({
  houseNumber: z
    .string()
    .min(1, "House number is required"),

  street: z
    .string()
    .min(2, "Street is required"),

  city: z
    .string()
    .min(2, "City is required"),

  state: z
    .string()
    .min(2, "State is required"),

  pincode: z
    .string()
    .regex(/^[1-9][0-9]{5}$/, "Enter a valid 6-digit pincode"),

  country: z
    .string()
    .min(2, "Country is required"),
});

export type AddressFormData = z.infer<typeof addressSchema>;