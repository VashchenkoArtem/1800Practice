import { type RequestHandler, Router } from "express";
import type { UserHandlerContract } from "../handlers/user/user.types";
import { validate } from "../middlewares/validate";
import { userSchema } from "../dto/user/requests";

export function createUserRouter(
	handler: UserHandlerContract,
	requireAuth: RequestHandler,
) {
	const router = Router();

	router.post("/register", validate({ body: userSchema }), handler.register);
	router.post("/login", validate({ body: userSchema }), handler.login);
	router.post("/refresh", handler.refresh);
	router.get("/me", requireAuth, handler.me);
	router.post("/logout", handler.logout);
	return router;
}
