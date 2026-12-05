import z from "zod";

export const categorySchema = z.object({ 
	name: z.string().trim(),
})
export type CategoryRequest = z.infer<typeof categorySchema>