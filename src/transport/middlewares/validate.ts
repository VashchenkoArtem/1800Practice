import type { RequestHandler } from "express";
import type { ZodError, ZodType } from "zod";
import type { ValidationErrorResponse, ValidationIssue } from "../dto/common";
import { ValidationError } from "../../shared/errors";

interface RequestSchemas {
    body?: ZodType,
    params?: ZodType,
    query?: ZodType
};

function toIssues(error: ZodError): ValidationIssue[] {
    return error.issues.map((e) => ({path: e.path.toString(), message: e.message}));
}

export function validate(
  schemas: RequestSchemas,
): RequestHandler<unknown, ValidationErrorResponse> {
  return (req, res, next) => {
    if (schemas.params) {
      const result = schemas.params.safeParse(req.params);
      if (!result.success) {
        throw new ValidationError(
          "Invalid route parameters", 
          400, 
          toIssues(result.error)
        )
      }
      req.params = result.data;
    }

    if (schemas.query) {
      const result = schemas.query.safeParse(req.query);
      if (!result.success) {
        throw new ValidationError(
          "Invalid query parameters", 
          400, 
          toIssues(result.error)
        )
      }
      Object.defineProperty(req, "query", {
        value: result.data,
        writable: true,
        configurable: true,
        enumerable: true,
      });
    }

    if (schemas.body) {
      const result = schemas.body.safeParse(req.body);
      if (!result.success) {
        throw new ValidationError(
          "Invalid body parameters", 
          422, 
          toIssues(result.error)
        )
      }
      req.body = result.data;
    }

    next();
  };
}