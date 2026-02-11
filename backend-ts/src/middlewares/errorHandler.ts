import { Request, Response, NextFunction } from "express";
import { ZodError } from "zod";
import { HTTPError } from "../utils/errors";

export function errorHandler(err: Error, req: Request, res: Response, _next: NextFunction) {
  const requestId = req.id;

  if (err instanceof HTTPError) {
    if (err.statusCode >= 500 || err.statusCode === 429) {
      req.log.error("Request failed", {
        statusCode: err.statusCode,
        code: err.code,
        cause: err.cause,
      });
    }
    return res.status(err.statusCode).json({ ...err.toJSON(), requestId });
  }

  if (err instanceof SyntaxError && 'body' in err) {
    return res.status(400).json({
      code: "invalid_json",
      message: "The request body contains invalid JSON",
      requestId,
    });
  }

  if (err instanceof ZodError) {
    req.log.warn('Request validation error', {
      errors: err.issues.map((e) => ({ field: e.path.join("."), message: e.message })),
    });

    return res.status(400).json({
      code: "validation_failed",
      message: 'Request validation failed',
      details: err.issues.map((e) => ({
        field: e.path.join("."),
        message: e.message,
      })),
      requestId,
    });
  }

  req.log.error('Unhandled error (no service caught this)', {
    name: err.name,
    message: err.message,
    stack: err.stack,
  });

  res.status(500).json({
    code: "internal_server_error",
    message: "An unexpected error occurred",
    requestId,
  });
}
