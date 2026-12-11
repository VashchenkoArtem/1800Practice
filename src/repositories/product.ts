import { isStructuredError } from "@prisma/orm-postgres/utils";
import type { ProductRepositoryContract } from "../domain/products/repository.js";
import type { Database } from "../prisma/db.js";
import { ConflictError, NotFoundError } from "../shared/errors.js";

export function createProductRepository(
	db: Database,
): ProductRepositoryContract {
	return {
		async getAllProducts({ take, categoryId }) {
			const query = db.orm.public.Product.orderBy((product) => {
				return product.id.asc();
			})
				.include("category")
				.where({ categoryId });

			if (!take) {
				return query.all();
			}

			return query.limit(take).all();
		},

		async createProduct(product) {
			try {
				const { categoryId, ...fields } = product;
				return db.orm.public.Product.create({
					...fields,
					category: (category) => category.connect({ id: categoryId }),
				});
			} catch (error) {
				if (error instanceof Error && "sqlState" in error) {
					if (error.sqlState === "23505") {
						throw new ConflictError("Product")
					}

					if (
						isStructuredError(error) &&
						error.code === "ORM.RELATION_ROW_MISSING"
					) {
						throw new NotFoundError("Category");
					}
				}
				throw error;
			}
		},

		async findProductById(id) {
			return db.orm.public.Product.where({ id }).include("category").first();
		},

		async findProductByTitle(name) {
			return db.orm.public.Product.where({ name }).include("category").first();
		},
	};
}
