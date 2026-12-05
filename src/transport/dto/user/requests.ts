import z from "zod";


export const userSchema = z.object({ 
	email: z.string().trim().toLowerCase().pipe(z.email().max(255)),
	password: z.string().max(36).min(8)
})
export type UserRequest = z.infer<typeof userSchema>

