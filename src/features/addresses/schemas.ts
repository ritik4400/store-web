import { z } from "zod";

const required = (message: string) => z.string().trim().min(1, message);

export const addressSchema = z.object({
  fullName: required("Enter the full name."),
  phoneNumber: required("Enter a phone number."),
  line1: required("Enter the address."),
  line2: z.string().trim(),
  city: required("Enter the city."),
  state: required("Enter the state."),
  postalCode: required("Enter the PIN code."),
  country: required("Enter the country."),
  isDefault: z.boolean(),
});

export type AddressValues = z.infer<typeof addressSchema>;