import dotenv from "dotenv";
dotenv.config();

import express, { Request, Response, NextFunction } from "express";
import cors from "cors";
import { env, config } from "./utils/config";
import { logger } from "./utils/logger";
import { correlationIdMiddleware } from "./middlewares/correlationId";
import { globalLimiter } from "./middlewares/rateLimiter";
import { errorHandler } from "./middlewares/errorHandler";
import healthController from "./controllers/healthController";
import postsController from "./controllers/postsController";

const app = express();
const PORT = env.PORT;

app.use(cors({
  origin: config.cors.origins,
  credentials: true,
}));

app.use(express.json({ limit: '100kb' }));

app.use(correlationIdMiddleware);
let isShuttingDown = false;
app.use((_req: Request, res: Response, next: NextFunction) => {
  if (isShuttingDown) {
    res.set('Connection', 'close');
    return res.status(503).json({
      error: 'Service unavailable',
      message: 'Server is shutting down, please retry shortly',
    });
  }
  next();
});

app.use(globalLimiter);

// Mount route controllers
app.use("/", healthController);
app.use("/api/v1/social-media-posts", postsController);

// Error handling (must be last)
app.use(errorHandler);

const server = app.listen(PORT, () => {
  logger.info('Server started', {
    port: PORT,
    environment: env.NODE_ENV,
    openai_configured: !!env.OPENAI_API_KEY,
    url: `http://localhost:${PORT}`,
  });
});

async function gracefulShutdown(signal: string): Promise<void> {
  if (isShuttingDown) {
    return;
  }
  isShuttingDown = true;

  logger.warn('Graceful shutdown initiated', { signal });

  server.close((err) => {
    if (err) {
      logger.error('Error during server shutdown', { error: err.message, stack: err.stack });
      process.exit(1);
    }

    logger.info('Server shutdown complete', { message: 'All in-flight requests completed' });
    process.exit(0);
  });

  const shutdownTimeout = setTimeout(() => {
    logger.error('Graceful shutdown timeout exceeded', {
      message: 'Forcing shutdown after 30s timeout'
    });
    process.exit(1);
  }, 30000);

  shutdownTimeout.unref();
}

process.on('SIGTERM', () => gracefulShutdown('SIGTERM'));
process.on('SIGINT', () => gracefulShutdown('SIGINT'));

process.on('uncaughtException', (err: Error) => {
  logger.error('Uncaught Exception', {
    error: err.message,
    stack: err.stack,
    name: err.name,
  });
  gracefulShutdown('uncaughtException');
});

process.on('unhandledRejection', (reason: unknown, promise: Promise<unknown>) => {
  logger.error('Unhandled Promise Rejection', {
    reason: reason instanceof Error ? reason.message : String(reason),
    promise: String(promise),
  });
  gracefulShutdown('unhandledRejection');
});
