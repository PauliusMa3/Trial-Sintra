import { Router, Request, Response } from "express";
import { env } from "../utils/config";
import { checkOpenAIHealth } from "../utils/healthCheck";

const router = Router();

router.get("/health", async (_req: Request, res: Response) => {
  const openaiStatus = await checkOpenAIHealth();

  const allHealthy = openaiStatus.operational;

  const healthcheck = {
    status: allHealthy ? 'healthy' : 'degraded',
    timestamp: new Date().toISOString(),
    uptime: process.uptime(),
    environment: env.NODE_ENV,
    checks: {
      openai: {
        configured: !!env.OPENAI_API_KEY,
        operational: openaiStatus.operational,
        ...(openaiStatus.error && { error: openaiStatus.error }),
      },
    }
  };

  const statusCode = allHealthy ? 200 : 503;
  res.status(statusCode).json(healthcheck);
});

export default router;
