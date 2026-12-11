import type { UserRepositoryContract } from "../domain/user/repository.js";
import type { Database } from "../prisma/db.js";
import { ConflictError } from "../shared/errors.js";

export function createUserRepository(db: Database): UserRepositoryContract {
	return {
		async createUser(data) {
			try {
				const newUser = await db.orm.public.User.create(data);

				return newUser;
			} catch (error) {
				if (
					error instanceof Error &&
					"sqlState" in error &&
					error.sqlState == "23505"
				) {
					throw new ConflictError("Email");
				}

				throw error;
			}
		},

		async getUserByEmail(email) {
			return db.orm.public.User.where({ email }).first();
		},
		async getUserById(id) {
			return db.orm.public.User.where({ id }).first();
		},
	};
}
