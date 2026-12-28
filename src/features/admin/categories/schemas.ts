import { z } from "zod";

export const categorySchema = z.object({
  name: z.string().trim().min(1, "Enter a name."),
  parentCategoryId: z.string(),
  isActive: z.boolean(),
});

export type CategoryValues = z.infer<typeof categorySchema>;