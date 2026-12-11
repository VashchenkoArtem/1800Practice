import type { CategoryService } from "../../../services/category/category.types";
import type { CategoryHandlers } from "./category.types";

export function createCategoryHandlers(
	categoryService: CategoryService,
): CategoryHandlers {
	return {
		async getCategories(_req, res) {
				const categories = await categoryService.getCategories();
				res.status(200).json(categories);
		},

		async getCategoryById(req, res) {
				const id = Number(req.params.id);
				const category = await categoryService.getCategoryById(id);
				res.status(200).json(category);
		},
		async createCategory(req, res) {
				const { name } = req.body;
				const category = await categoryService.createCategory({ name });
				res.status(201).json(category);
		},
	};
}
