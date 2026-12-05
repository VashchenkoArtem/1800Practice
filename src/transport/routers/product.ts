import { Router } from "express";
import type { ProductHandlerContract } from "../handlers/product/product.types.js";
import { validate } from "../middlewares/validate.js";
import { idParamsSchema } from "../dto/common.js";
import { productQuerySchema, productSchema } from "../dto/product/requests.js";

export function createProductRouter(handler: ProductHandlerContract) {
	const router = Router();

	router.get("/", validate({ query: productQuerySchema }), handler.getAllProducts);
	router.get("/:id", validate({ params: idParamsSchema }), handler.getProductById);
	router.post("/", validate({ body: productSchema }), handler.createProduct);

	return router;
}
