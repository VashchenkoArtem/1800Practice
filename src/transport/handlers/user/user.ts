import type {
	UserServiceContract,
} from "../../../services/user/user.types";
import type { UserHandlerContract } from "./user.types";
import { clearUserTokens, readRefreshToken, setUserTokens } from "../../cookies/user";

export function createUserHandler(
	service: UserServiceContract,
): UserHandlerContract {
	return {
		async register(req, res) {
				const { email, password } = req.body;

				const user = await service.register({ email, password });
				res.status(201).json(user);
		},

		async login(req, res) {
				const { email, password } = req.body;

				const result = await service.login({ email, password });

				setUserTokens(res, {
					accessToken: result.accessToken,
					refreshToken: result.refreshToken,
				});
				res.status(200).json(result.user);
		},
		async refresh(req, res) {
			const refreshToken = readRefreshToken(req);
				const tokens = await service.refresh(refreshToken);
				setUserTokens(res, tokens);
				res.status(200).json({ message: "tokens update" });
		},

		async me(req, res) {
			const userId = res.locals.userId;
			const user = await service.me(userId);
			res.status(200).json(user);
		},

		async logout(req, res) {
			const refreshToken = readRefreshToken(req);

			await service.logout(
				typeof refreshToken === "string" ? refreshToken : undefined,
			);
			clearUserTokens(res)
			res.status(200).json({ message: "Logged out" });
		},
	};
}
