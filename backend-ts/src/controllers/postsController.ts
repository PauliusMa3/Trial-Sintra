import { Router, Request, Response, NextFunction } from "express";
import multer from "multer";
import { generateSocialMediaPosts } from "../services/generate";
import { streamCompetitorAnalysis } from "../services/competitorAnalysis";
import { GenerateRequestSchema, GenerateResponseSchema, CompetitorAnalysisRequestSchema } from "../constants/schemas";
import { HTTPError } from "../utils/errors";
import { generationLimiter } from "../middlewares/rateLimiter";
import { validateBody } from "../middlewares/validateBody";
import { imageUpload } from "../middlewares/imageValidation";
  
const router = Router();

router.post(
  "/",
  generationLimiter,
  imageUpload.array('images', 3),
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const { product, competitorInsights } = GenerateRequestSchema.parse({
        product: JSON.parse(req.body.product),
        competitorInsights: req.body.competitorInsights,
      });

      const images = req.files as Express.Multer.File[] | undefined;
      const posts = await generateSocialMediaPosts(product, images, competitorInsights);

      const response = GenerateResponseSchema.parse({
        posts,
        generated_at: new Date().toISOString(),
        count: posts.length,
      });

      res.json(response);
    } catch (error) {
      if (error instanceof multer.MulterError) {
        if (error.code === 'LIMIT_FILE_SIZE') {
          return next(new HTTPError(
            400,
            'File too large. Maximum size is 5MB per image',
            'file_too_large'
          ));
        }
        if (error.code === 'LIMIT_FILE_COUNT') {
          return next(new HTTPError(
            400,
            'Too many files. Maximum 3 images allowed',
            'too_many_files'
          ));
        }
      }
      next(error);
    }
  }
);

router.post(
  "/competitor-analysis",
  generationLimiter,
  validateBody(CompetitorAnalysisRequestSchema),
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const { product } = req.body;

      res.setHeader("Content-Type", "text/event-stream");
      res.setHeader("Cache-Control", "no-cache");
      res.setHeader("Connection", "keep-alive");
      res.flushHeaders();

      const abortController = new AbortController();
      req.on("close", () => abortController.abort());

      for await (const event of streamCompetitorAnalysis(product, abortController.signal)) {
        res.write(`data: ${JSON.stringify(event)}\n\n`);
      }

      res.end();
    } catch (error) {
      if (!res.headersSent) {
        return next(error);
      }

      const responseError = error instanceof HTTPError
        ? error.message
        : "Something went wrong. Please try again later.";

      req.log.error("Request failed", {
        statusCode: error instanceof HTTPError ? error.statusCode : 500,
        code: error instanceof HTTPError ? error.code : "stream_error",
        cause: error instanceof HTTPError ? error.cause : undefined,
        stack: error instanceof Error ? error.stack : undefined,
      });

      res.write(`data: ${JSON.stringify({ type: "error", data: responseError })}\n\n`);
      res.end();
    }
  }
);

export default router;
