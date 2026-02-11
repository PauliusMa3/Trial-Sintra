import { Request, Response, NextFunction } from 'express';
import { randomUUID } from 'crypto';
import { createRequestLogger } from '../utils/logger';

declare module 'express-serve-static-core' {
  interface Request {
    id: string;
    log: ReturnType<typeof createRequestLogger>;
  }
}

export function correlationIdMiddleware(req: Request, res: Response, next: NextFunction) {
  req.id = randomUUID();
  req.log = createRequestLogger(req.id, req.method, req.path);
  res.setHeader('X-Request-ID', req.id);
  next();
}
