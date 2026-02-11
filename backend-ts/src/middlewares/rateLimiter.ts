import rateLimit from "express-rate-limit";
import { Request, Response, NextFunction } from "express";
import { config } from "../utils/config";
import { HTTPError } from "../utils/errors";

function rateLimitHandler(errorCode: string, message: string) {
  return (_req: Request, _res: Response, next: NextFunction) => {
    next(new HTTPError(429, message, errorCode));
  };
}

export const globalLimiter = rateLimit({
  windowMs: config.rateLimits.global.windowMs,
  max: config.rateLimits.global.max,
  handler: rateLimitHandler(
    "rate_limit",
    "Too many requests from this IP, please try again later."
  ),
  standardHeaders: true,
  legacyHeaders: false,
});

export const generationLimiter = rateLimit({
  windowMs: config.rateLimits.generation.windowMs,
  max: config.rateLimits.generation.max,
  handler: rateLimitHandler(
    "generation_rate_limit",
    "Please wait before generating more posts. Try again in a few minutes."
  ),
  standardHeaders: true,
  legacyHeaders: false,
});
