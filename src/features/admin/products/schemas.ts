import { z } from "zod";

export const productSchema = z.object({
  categoryId: z.string().min(1, "Choose a category."),
  name: z.string().trim().min(1, "Enter a name."),
  sku: z.string().trim().min(1, "Enter a SKU."),
  description: z.string().trim(),
  price: z.number("Enter a price.").positive("Price must be above 0."),
  stockQuantity: z.number("Enter the stock.").int("Use a whole number.").min(0, "Stock cannot be negative."),
  isActive: z.boolean(),
});

export const imageSchema = z.object({
  url: z.url({ protocol: /^https$/, error: "Enter an https image URL." }),
  displayOrder: z.number("Enter a number.").int("Use a whole number.").min(0, "Use 0 or more."),
});

export type ProductValues = z.infer<typeof productSchema>;
export type ImageValues = z.infer<typeof imageSchema>;