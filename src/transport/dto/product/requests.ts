import z from "zod";

export const productSchema = z.object({ 
	name: z.string().trim(),
	price: z.number().int().positive(),
	image: z.string(),
	categoryId: z.number().int().positive()
})
export type ProductRequest = z.infer<typeof productSchema>

export const productQuerySchema = z.object({
	take: z.coerce.number().int().positive().optional(),
	categoryId: z.coerce.number().int().positive().optional()
});
export type ProductQuery = z.infer<typeof productQuerySchema>