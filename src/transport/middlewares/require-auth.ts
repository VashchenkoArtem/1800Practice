import type { RequestHandler } from "express";
import { readAccessToken } from "../cookies/user";
import { UnauthorizedError } from "../../shared/errors";

export function createRequireAuth(
	verifyAccessToken: (token: string) => number,
): RequestHandler {
	return (req, res, next) => {
	const token = readAccessToken(req);
	if (!token){
		throw new UnauthorizedError()
	}
	res.locals.userId = verifyAccessToken(token);
	next();
	}
}