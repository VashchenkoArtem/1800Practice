import type { RefreshSessionRepositoryContract } from "../../domain/refresh-session/repository";
import type { UserRepositoryContract } from "../../domain/user/repository";
import { UnauthorizedError } from "../../shared/errors";
import type {
	PasswordHasherContract,
	UserServiceContract,
	UserServiceDependencies,
} from "./user.types";

export function createUserService(
	dependencies: UserServiceDependencies,
): UserServiceContract {
	const { repository, refreshSessionRepository, passwordHasher, tokenHasher } =
		dependencies;

	return {
		async register(data) {
			const { email, password } = data;

			const hashPassword = await passwordHasher.hashPassword(password);

			const user = await repository.createUser({
				email: email.trim(),
				passwordHash: hashPassword,
			});

			return {
				id: user.id,
				email: user.email,
			};
		},

		async login(data) {
			const { email, password } = data;

			const user = await repository.getUserByEmail(email.trim());

			if (
				!user ||
				!(await passwordHasher.verifyPassword(user.passwordHash, password))
			) {
				throw new UnauthorizedError();
			}

			const refreshToken = tokenHasher.signRefreshToken(user.id);

			await refreshSessionRepository.create({
				userId: user.id,
				tokenHash: tokenHasher.hashRefreshToken(refreshToken),
				expiresAt: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000),
			});

			return {
				user: {
					id: user.id,
					email: user.email,
				},
				accessToken: tokenHasher.signAccessToken(user.id),
				refreshToken: tokenHasher.signRefreshToken(user.id),
			};
		},
		async refresh(refreshToken) {
			const userId = tokenHasher.verifyRefreshToken(refreshToken);
			const oldHash = tokenHasher.hashRefreshToken(refreshToken);

			const session = await refreshSessionRepository.getByHash(oldHash);

			if (!session) {
				throw new UnauthorizedError();
			}

			if (userId !== session.userId || session.expiresAt <= new Date()) {
				throw new UnauthorizedError();
			}

			const user = await repository.getUserById(userId);
			if (!user) {
				throw new UnauthorizedError();
			}

			const newRefreshToken = tokenHasher.signRefreshToken(user.id);
			const isChanged = refreshSessionRepository.update(
				oldHash,
				tokenHasher.hashRefreshToken(newRefreshToken),
				new Date(Date.now() + 7 * 24 * 60 * 60 * 1000),
			);
			if (!isChanged) {
				throw new UnauthorizedError();
			}
			return {
				accessToken: tokenHasher.signAccessToken(user.id),
				refreshToken: newRefreshToken,
			};
		},
		async me(id) {
			const user = await repository.getUserById(id);

			if (!user) {
				throw new UnauthorizedError();
			}
			return {
				id: user.id,
				email: user.email,
			};
		},
		async logout(refreshToken) {
			console.log(refreshToken);
			if (!refreshToken) return;
			await refreshSessionRepository.delete(
				tokenHasher.hashRefreshToken(refreshToken),
			);
		},
	};
}
