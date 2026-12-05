import { Router } from "express";
import type { CategoryHandlers } from "../handlers/category/category.types";
import { validate } from "../middlewares/validate";
import { idParamsSchema } from "../dto/common";
import { categorySchema } from "../dto/category/requests";

export function createCategoryRouter(handlers: CategoryHandlers) {
	const router = Router();
	router.get("/", handlers.getCategories);
	router.get("/:id", validate({ params: idParamsSchema }), handlers.getCategoryById);
	router.post("/", validate({ body: categorySchema }), handlers.createCategory);
	return router;
}
