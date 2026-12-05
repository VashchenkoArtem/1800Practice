import type { Request, Response } from "express";
import type { CategoryRequest } from "../../dto/category/requests";
import type { CategoryResponse } from "../../dto/category/responses";

export interface CategoryHandlers {
	getCategories(req: Request, res: Response): Promise<void>;
	getCategoryById(req: Request, res: Response): Promise<void>;
	createCategory(
		req: Request<{}, {}, CategoryRequest>,
		res: Response<CategoryResponse | { message: string }>,
	): Promise<void>;
}
