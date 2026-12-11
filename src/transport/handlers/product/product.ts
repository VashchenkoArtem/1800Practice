import type { ProductServiceContract } from "../../../services/products/product.types.js";
import type { ProductHandlerContract } from "./product.types.js";

export function createProductHandler(
	productService: ProductServiceContract,
): ProductHandlerContract {
	return {
		async getAllProducts(req, res) {
			const { take, categoryId } = req.query;

			const takeNum = Number(take);
			const categoryIdNum = Number(categoryId);
			const products = await productService.getProducts(takeNum, categoryIdNum);
			res.status(200).json(products);
		},

		async getProductById(req, res) {
			const productId = Number(req.params.id);

			const product = await productService.findProduct(productId);

			res.status(200).json(product);
		},

		async createProduct(req, res) {
			const { name, price, image, categoryId } = req.body;
			
				const createdProduct = await productService.createNewProduct({
					name,
					price,
					image,
					categoryId,
				});

				res.status(201).json(createdProduct);
		},
	};
}
